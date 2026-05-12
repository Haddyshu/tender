import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import tenderRoutes from './src/routes/tender.js';

// 加载环境变量
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// 确保必要的目录存在
const dirs = ['uploads', 'generated'];
dirs.forEach(dir => {
  const dirPath = join(__dirname, dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
});

// 静态文件服务
app.use('/uploads', express.static(join(__dirname, 'uploads')));
app.use('/generated', express.static(join(__dirname, 'generated')));

// 路由
app.use('/api/tender', tenderRoutes);

// 健康检查
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: '标书生成系统运行正常' });
});

// 错误处理
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: err.message || '服务器内部错误' 
  });
});

app.listen(PORT, () => {
  console.log(`✅ 服务器启动成功！`);
  console.log(`🚀 后端服务运行在: http://localhost:${PORT}`);
  console.log(`📝 API地址: http://localhost:${PORT}/api/tender`);
});
