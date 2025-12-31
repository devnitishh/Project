import multer from "multer";
export const upload = multer({
  dest: "uploads",
  limits: { fileSize: 100 * 1024 * 1024 },
  fileFilter(req, file, cb) {
    if (!file.originalname.endsWith(".m3u8")) {
      return cb(new Error("Only .m3u8 files allowed"));
    }
    cb(null, true);
  }
});
