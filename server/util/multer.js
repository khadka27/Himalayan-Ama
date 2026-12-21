const multer = require("multer");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");

const IMAGES_DIR = path.join(__dirname, "..", "images");
fs.mkdirSync(IMAGES_DIR, { recursive: true });

// Raster images only. SVG is excluded on purpose: it can carry script.
const ALLOWED = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/avif": ".avif",
  "image/gif": ".gif",
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, IMAGES_DIR),
  // The extension comes from the validated MIME type, never from the client's file name.
  filename: (req, file, cb) => cb(null, `${Date.now()}-${crypto.randomBytes(8).toString("hex")}${ALLOWED[file.mimetype]}`),
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024, files: 10, fields: 50, fieldSize: 1 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname || "").toLowerCase();
    const okExt = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"].includes(ext);
    if (ALLOWED[file.mimetype] && okExt) return cb(null, true);
    const err = new Error("Only JPG, PNG, WebP, AVIF or GIF images are allowed.");
    err.code = "INVALID_FILE_TYPE";
    cb(err);
  },
});

/** Turns multer errors into safe, user-facing messages (no file-system paths). */
upload.publicError = (err) => {
  if (!err) return null;
  if (err.code === "INVALID_FILE_TYPE") return err.message;
  if (err.code === "LIMIT_FILE_SIZE") return "Each image must be 5 MB or smaller.";
  if (err.code === "LIMIT_FILE_COUNT") return "Too many files.";
  if (err.code === "LIMIT_UNEXPECTED_FILE") return "Unexpected file field.";
  console.error("[upload]", err);
  return "Upload failed. Please try again.";
};

module.exports = upload;
