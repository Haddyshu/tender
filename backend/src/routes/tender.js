import express from 'express';
import multer from 'multer';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';
import * as tenderController from '../controllers/tenderController.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = express.Router();

// 配置文件上传
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../../uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}-${file.originalname}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['.pdf', '.doc', '.docx', '.txt'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('不支持的文件格式，请上传 PDF、DOC、DOCX 或 TXT 文件'));
    }
  }
});

// 路由定义
router.post('/upload', upload.single('file'), tenderController.uploadFile);
router.post('/parse', tenderController.parseFile);
router.post('/generate-catalog', tenderController.generateCatalog);
router.post('/generate-document', tenderController.generateDocument);
router.get('/download/:filename', tenderController.downloadFile);

// AI功能路由
router.post('/ai/generate-section', tenderController.aiGenerateSection);
router.post('/ai/generate-catalog', tenderController.aiGenerateCatalog);
router.post('/ai/polish-content', tenderController.aiPolishContent);
router.post('/ai/analyze-requirements', tenderController.aiAnalyzeRequirements);
router.get('/ai/status', tenderController.checkAIStatus);

export default router;
