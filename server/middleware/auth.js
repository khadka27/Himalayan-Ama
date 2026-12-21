const jwt = require("jsonwebtoken");
const User = require("../model/Users");

const ROLES = ["admin", "super"];

/** Resolves the signed-in user from "Authorization: Bearer <jwt>", or null. Never throws. */
async function resolveUser(req) {
    let token = req.headers["authorization"] || req.headers["auth"];
    if (typeof token !== "string" || !token) return null;
    if (token.startsWith("Bearer ")) token = token.slice(7);
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
        if (!decoded || typeof decoded.id !== "string") return null;
        const user = await User.findById(decoded.id);
        if (!user || !user.isActive || !ROLES.includes(user.role)) return null;
        return user;
    } catch {
        return null;
    }
}

/** Factory: require a signed-in, active staff user (optionally a specific role). */
function requireRole(role) {
    return async (req, res, next) => {
        const user = await resolveUser(req);
        if (!user) return res.status(401).json({ success: false, message: "Please sign in again" });
        if (role === "super" && user.role !== "super") {
            return res.status(403).json({ success: false, message: "Only the owner account can do this" });
        }
        req.user = user;
        next();
    };
}

/** Sets req.user when a valid token is present; continues either way. */
async function optionalAuth(req, res, next) {
    req.user = await resolveUser(req);
    next();
}

module.exports = { requireRole, optionalAuth, resolveUser };
