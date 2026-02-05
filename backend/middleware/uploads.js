import multer from "multer";

// Use memory storage so we can upload file buffer to Cloudinary
const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB max
});

export default upload;

