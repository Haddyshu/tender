import path, { dirname } from 'path';
import { fileURLToPath } from 'url';
import * as aiService from '../services/aiService.js';
import * as docService from '../services/documentService.js';
import * as tenderService from '../services/tenderService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// 上传文件
export const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: '请上传文件' });
    }

    res.json({
      success: true,
      message: '文件上传成功',
      data: {
        filename: req.file.filename,
        originalName: req.file.originalname,
        path: req.file.path,
        size: req.file.size
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 解析文件
export const parseFile = async (req, res) => {
  try {
    const { filename } = req.body;
    if (!filename) {
      return res.status(400).json({ success: false, message: '缺少文件名' });
    }

    const filePath = path.join(__dirname, '../../uploads', filename);
    const content = await tenderService.parseFile(filePath);

    res.json({
      success: true,
      message: '文件解析成功',
      data: { content }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 生成目录
export const generateCatalog = async (req, res) => {
  try {
    const { content, projectName } = req.body;
    if (!content) {
      return res.status(400).json({ success: false, message: '缺少文件内容' });
    }

    const catalog = await tenderService.generateCatalog(content, projectName);

    res.json({
      success: true,
      message: '目录生成成功',
      data: { catalog }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 生成标书文档
export const generateDocument = async (req, res) => {
  try {
    const { catalog, projectInfo } = req.body;
    if (!catalog || !Array.isArray(catalog)) {
      return res.status(400).json({ success: false, message: '目录数据格式错误' });
    }

    const filename = await docService.generateTenderDocument(catalog, projectInfo);

    res.json({
      success: true,
      message: '标书生成成功',
      data: { filename }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 下载文件
export const downloadFile = async (req, res) => {
  try {
    const { filename } = req.params;
    const filePath = path.join(__dirname, '../../generated', filename);

    res.download(filePath, filename, (err) => {
      if (err) {
        res.status(404).json({ success: false, message: '文件不存在' });
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// AI生成章节内容
export const aiGenerateSection = async (req, res) => {
  try {
    const { sectionTitle, context, projectName } = req.body;
    if (!sectionTitle) {
      return res.status(400).json({ success: false, message: '缺少章节标题' });
    }

    const content = await aiService.generateSectionContent(
      sectionTitle,
      context || '',
      projectName || ''
    );

    res.json({
      success: true,
      message: 'AI生成内容成功',
      data: { content }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// AI批量生成目录内容
export const aiGenerateCatalog = async (req, res) => {
  try {
    const { catalog, context, projectName } = req.body;
    if (!catalog || !Array.isArray(catalog)) {
      return res.status(400).json({ success: false, message: '目录格式错误' });
    }

    const updatedCatalog = await aiService.generateCatalogContent(
      catalog,
      context || '',
      projectName || ''
    );

    res.json({
      success: true,
      message: 'AI批量生成成功',
      data: { catalog: updatedCatalog }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// AI润色内容
export const aiPolishContent = async (req, res) => {
  try {
    const { content } = req.body;
    if (!content) {
      return res.status(400).json({ success: false, message: '缺少内容' });
    }

    const polishedContent = await aiService.polishContent(content);

    res.json({
      success: true,
      message: 'AI润色成功',
      data: { content: polishedContent }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// AI分析招标文件
export const aiAnalyzeRequirements = async (req, res) => {
  try {
    const { content } = req.body;
    if (!content) {
      return res.status(400).json({ success: false, message: '缺少文件内容' });
    }

    const analysis = await aiService.analyzeRequirements(content);

    res.json({
      success: true,
      message: 'AI分析成功',
      data: { analysis }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 检查AI服务状态
export const checkAIStatus = async (req, res) => {
  try {
    const status = await aiService.checkAIAvailability();
    res.json({
      success: true,
      data: status
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

