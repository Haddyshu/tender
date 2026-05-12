import fs from 'fs';
import mammoth from 'mammoth';
import path from 'path';
import pdfParse from 'pdf-parse';

// 解析文件内容
export const parseFile = async (filePath) => {
  const ext = path.extname(filePath).toLowerCase();

  try {
    switch (ext) {
      case '.pdf':
        return await parsePDF(filePath);
      case '.doc':
      case '.docx':
        return await parseWord(filePath);
      case '.txt':
        return await parseTxt(filePath);
      default:
        throw new Error('不支持的文件格式');
    }
  } catch (error) {
    throw new Error(`文件解析失败: ${error.message}`);
  }
};

// 解析PDF
const parsePDF = async (filePath) => {
  const dataBuffer = fs.readFileSync(filePath);
  const data = await pdfParse(dataBuffer);
  return data.text;
};

// 解析Word文档
const parseWord = async (filePath) => {
  const result = await mammoth.extractRawText({ path: filePath });
  return result.value;
};

// 解析TXT
const parseTxt = async (filePath) => {
  return fs.readFileSync(filePath, 'utf-8');
};

// 生成目录
export const generateCatalog = async (content, projectName = '投标项目') => {
  // 智能分析内容，生成标书目录结构
  const catalog = [
    {
      id: 1,
      title: '第一章 项目概述',
      level: 1,
      children: [
        { id: 101, title: '1.1 项目背景', level: 2, content: extractSection(content, '背景') },
        { id: 102, title: '1.2 项目目标', level: 2, content: extractSection(content, '目标') },
        { id: 103, title: '1.3 项目范围', level: 2, content: extractSection(content, '范围') }
      ]
    },
    {
      id: 2,
      title: '第二章 技术方案',
      level: 1,
      children: [
        { id: 201, title: '2.1 技术架构', level: 2, content: '' },
        { id: 202, title: '2.2 实施方案', level: 2, content: extractSection(content, '实施|方案') },
        { id: 203, title: '2.3 技术优势', level: 2, content: extractSection(content, '优势|技术') }
      ]
    },
    {
      id: 3,
      title: '第三章 项目实施',
      level: 1,
      children: [
        { id: 301, title: '3.1 实施计划', level: 2, content: extractSection(content, '计划|进度') },
        { id: 302, title: '3.2 人员安排', level: 2, content: '' },
        { id: 303, title: '3.3 质量保证', level: 2, content: '' }
      ]
    },
    {
      id: 4,
      title: '第四章 服务承诺',
      level: 1,
      children: [
        { id: 401, title: '4.1 售后服务', level: 2, content: extractSection(content, '服务|售后') },
        { id: 402, title: '4.2 培训计划', level: 2, content: extractSection(content, '培训') },
        { id: 403, title: '4.3 质保期限', level: 2, content: '' }
      ]
    },
    {
      id: 5,
      title: '第五章 报价说明',
      level: 1,
      children: [
        { id: 501, title: '5.1 报价清单', level: 2, content: '' },
        { id: 502, title: '5.2 付款方式', level: 2, content: '' }
      ]
    },
    {
      id: 6,
      title: '第六章 资质证明',
      level: 1,
      children: [
        { id: 601, title: '6.1 公司资质', level: 2, content: '' },
        { id: 602, title: '6.2 相关证书', level: 2, content: '' },
        { id: 603, title: '6.3 成功案例', level: 2, content: '' }
      ]
    }
  ];

  return catalog;
};

// 提取相关章节内容（简单的关键词匹配）
const extractSection = (content, keywords) => {
  if (!content) return '';
  
  const lines = content.split('\n');
  const keywordArray = keywords.split('|');
  const relevantLines = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (keywordArray.some(kw => line.includes(kw))) {
      // 提取相关段落（当前行及后续3行）
      relevantLines.push(...lines.slice(i, Math.min(i + 4, lines.length)));
      i += 3; // 跳过已处理的行
    }
  }
  
  return relevantLines.join('\n').substring(0, 500); // 限制长度
};
