import multer from 'multer';
import { ApiError } from '../models/ApiError';

export const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
  },
  fileFilter: (_req, file, cb) => {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)) {
      cb(new ApiError(400, 'INVALID_FILE_TYPE', 'Upload a JPEG, PNG, or WebP image.'));
      return;
    }
    cb(null, true);
  },
});
