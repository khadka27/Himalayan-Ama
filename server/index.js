const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const cors = require("cors");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const reviewRouter = require("./route/v1/reviewRoute.js");
const blogRouter = require("./route/v1/blogRoute.js");
const authRouter = require("./route/v1/authRoute.js");
const userRoute = require("./route/v1/userRoute.js");
const statsRoute = require("./route/v1/statsRoute.js");
const flatsRouter = require("./route/v1/flatsRoute.js");
const servicesRouter = require("./route/v1/servicesRoute.js");
const bookingRouter = require("./route/v1/bookingRoute.js");
const bannerRouter = require("./route/v1/bannerRoute.js");
const offerRouter = require("./route/v1/offerRoute.js");
const inquiryRouter = require("./route/v1/inquiryRoute.js");
const hostRouter = require("./route/v1/hostRoute.js");
const path = require("path");
const fs = require("fs");
const { securityHeaders, sanitizeBody } = require("./util/security");


const PORT = process.env.PORT || 4000;
const MONGODB_URL = process.env.MONGODB_URL;

const frontend =
  process.env.NODE_ENV === "production"
    ? process.env.FRONT_END_HOSTED
    : process.env.FRONT_END_LOCAL;

const app = express();
app.disable("x-powered-by");
// "simple" query parsing never produces nested objects, so ?slug[$ne]=x stays a plain string key.
app.set("query parser", "simple");
app.set("trust proxy", 1);

// Fail closed: if no frontend origin is configured, allow no cross-origin browser requests.
const allowedOrigins = [frontend].filter(Boolean);
if (allowedOrigins.length === 0) console.warn("[cors] No FRONT_END_* origin configured; cross-origin requests will be blocked.");

app.use(securityHeaders);
app.use(
  cors({
    origin: allowedOrigins.length ? allowedOrigins : false,
    credentials: true,
  })
);
app.use(express.json({ limit: "200kb" }));
app.use(express.urlencoded({ extended: false, limit: "200kb" }));
app.use(cookieParser());
// Strip Mongo operators ($ne, $gt, ...) from every request body before it reaches a controller.
app.use(sanitizeBody);

const IMAGES_DIR = path.join(__dirname, "images");
fs.mkdirSync(IMAGES_DIR, { recursive: true });
app.use(
  "/images",
  express.static(IMAGES_DIR, {
    dotfiles: "deny",
    index: false,
    setHeaders: (res) => res.setHeader("Cache-Control", "public, max-age=604800"),
  })
);

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/review", reviewRouter);
app.use("/api/v1/blog", blogRouter);
app.use("/api/v1/user", userRoute);
app.use("/api/v1/stats", statsRoute);
app.use("/api/v1/flats", flatsRouter);
app.use("/api/v1/services", servicesRouter);
app.use("/api/v1/bookings", bookingRouter);
app.use("/api/v1/banner", bannerRouter);
app.use("/api/v1/offer", offerRouter);
app.use("/api/v1/inquiry", inquiryRouter);
app.use("/api/v1/host", hostRouter);


app.get("/", (req, res) => {
  res.json({ ok: true });
});

// Unknown routes and unhandled errors: never leak stack traces.
app.use((req, res) => res.status(404).json({ success: false, message: "Not found" }));
app.use((err, req, res, next) => {
  if (err && err.type === "entity.too.large") return res.status(413).json({ success: false, message: "Request too large" });
  if (err && err.type === "entity.parse.failed") return res.status(400).json({ success: false, message: "Invalid JSON" });
  console.error("[unhandled]", err);
  res.status(500).json({ success: false, message: "Something went wrong" });
});

mongoose.connect(MONGODB_URL)
  .then(() => {
    console.log("Connected to database successfully");
    app.listen(PORT, () => {
      console.log(`Listening to port http://localhost:${PORT} and serving to ${frontend}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });
