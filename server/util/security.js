/**
 * Small, dependency-free security helpers used across the API.
 */

/* ------------------------------------------------------------------ */
/* Rate limiting (in-memory, per IP). Fine for a single server process. */
/* Behind a load balancer with several instances, move this to Redis.   */
/* ------------------------------------------------------------------ */
function rateLimit({ windowMs, max, message = "Too many requests. Please try again later." }) {
    const hits = new Map();
    setInterval(() => {
        const now = Date.now();
        for (const [k, v] of hits) if (v.reset <= now) hits.delete(k);
    }, Math.min(windowMs, 60_000)).unref();

    return (req, res, next) => {
        const key = req.ip || req.socket.remoteAddress || "unknown";
        const now = Date.now();
        let entry = hits.get(key);
        if (!entry || entry.reset <= now) {
            entry = { count: 0, reset: now + windowMs };
            hits.set(key, entry);
        }
        entry.count += 1;
        res.setHeader("RateLimit-Limit", String(max));
        res.setHeader("RateLimit-Remaining", String(Math.max(0, max - entry.count)));
        if (entry.count > max) {
            res.setHeader("Retry-After", String(Math.ceil((entry.reset - now) / 1000)));
            return res.status(429).json({ success: false, message });
        }
        next();
    };
}

/* ------------------------------------------------------------------ */
/* Security headers (a minimal subset of what helmet sets).            */
/* ------------------------------------------------------------------ */
function securityHeaders(req, res, next) {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Cross-Origin-Resource-Policy", "cross-origin"); // images are embedded by the website
    res.setHeader("Content-Security-Policy", "default-src 'none'; img-src 'self'; frame-ancestors 'none'");
    if (process.env.NODE_ENV === "production") {
        res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
    }
    next();
}

/* ------------------------------------------------------------------ */
/* NoSQL operator injection guard                                      */
/* Removes keys starting with "$" or containing "." from request bodies,*/
/* so {"email": {"$ne": null}} can never reach a Mongo query.           */
/* ------------------------------------------------------------------ */
function stripOperators(value, depth = 0) {
    if (depth > 20 || value === null || typeof value !== "object") return value;
    if (Array.isArray(value)) return value.map((v) => stripOperators(v, depth + 1));
    for (const key of Object.keys(value)) {
        if (key.startsWith("$") || key.includes(".")) delete value[key];
        else value[key] = stripOperators(value[key], depth + 1);
    }
    return value;
}

function sanitizeBody(req, res, next) {
    if (req.body && typeof req.body === "object") stripOperators(req.body);
    next();
}

/* ------------------------------------------------------------------ */
/* Input helpers                                                        */
/* ------------------------------------------------------------------ */
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;
const OBJECT_ID_RE = /^[a-f0-9]{24}$/i;

/** Returns a trimmed string capped at `max`, or "" for anything that is not a string. */
function str(value, max = 500) {
    return typeof value === "string" ? value.trim().slice(0, max) : "";
}

const isEmail = (v) => typeof v === "string" && v.length <= 254 && EMAIL_RE.test(v);
const isObjectId = (v) => typeof v === "string" && OBJECT_ID_RE.test(v);

/** Escapes text for safe interpolation into HTML (emails). */
function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

/** Generic 500 that never leaks internals to the client. */
function serverError(res, err, context = "Request failed") {
    console.error(`[${context}]`, err && err.stack ? err.stack : err);
    return res.status(500).json({ success: false, message: "Something went wrong. Please try again." });
}

module.exports = { rateLimit, securityHeaders, sanitizeBody, stripOperators, str, isEmail, isObjectId, escapeHtml, serverError };
