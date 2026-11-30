const fs = require("fs");
const path = require("path");
const multer = require("multer");

const UPLOAD_ROOT = path.join(__dirname, "../../uploads");
const ACHIEVEMENT_DIR = path.join(UPLOAD_ROOT, "achievements");

function ensureUploadDirs() {
  fs.mkdirSync(ACHIEVEMENT_DIR, { recursive: true });
}

const achievementStorage = multer.diskStorage({
  destination(_req, _file, cb) {
    ensureUploadDirs();
    cb(null, ACHIEVEMENT_DIR);
  },
  filename(_req, file, cb) {
    const ext = path.extname(file.originalname || "").toLowerCase() || ".png";
    const safe = String(file.originalname || "image")
      .replace(ext, "")
      .replace(/[^a-zA-Z0-9-_]/g, "-")
      .slice(0, 40);
    cb(null, `${Date.now()}-${safe || "image"}${ext}`);
  },
});

const achievementUpload = multer({
  storage: achievementStorage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter(_req, file, cb) {
    if (!file.mimetype?.startsWith("image/")) {
      return cb(new Error("Only image uploads are allowed"));
    }
    cb(null, true);
  },
});

function publicUploadPath(filename) {
  return `/uploads/achievements/${filename}`;
}

function absoluteFromPublicPath(publicPath) {
  if (!publicPath?.startsWith("/uploads/")) return null;
  return path.join(UPLOAD_ROOT, publicPath.replace(/^\/uploads\//, ""));
}

function removeUploadFile(publicPath) {
  const absolute = absoluteFromPublicPath(publicPath);
  if (!absolute) return;
  if (fs.existsSync(absolute)) {
    fs.unlinkSync(absolute);
  }
}

function copySeedAsset(filename) {
  ensureUploadDirs();
  const source = path.join(__dirname, "../seed-assets", filename);
  const dest = path.join(ACHIEVEMENT_DIR, filename);
  if (fs.existsSync(source) && !fs.existsSync(dest)) {
    fs.copyFileSync(source, dest);
  }
  return publicUploadPath(filename);
}

module.exports = {
  UPLOAD_ROOT,
  ACHIEVEMENT_DIR,
  ensureUploadDirs,
  achievementUpload,
  publicUploadPath,
  removeUploadFile,
  copySeedAsset,
};
