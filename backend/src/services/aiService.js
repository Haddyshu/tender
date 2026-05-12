import OpenAI from 'openai';

// AI配置 - 支持多种大模型提供商
const AI_CONFIG = {
  // 使用环境变量配置，支持OpenAI、Azure OpenAI、本地大模型等
  apiKey: process.env.AI_API_KEY || 'your-api-key',
  baseURL: process.env.AI_BASE_URL || 'https://api.openai.com/v1',
  model: process.env.AI_MODEL || 'gpt-3.5-turbo',
  maxTokens: parseInt(process.env.AI_MAX_TOKENS) || 2000,
  temperature: parseFloat(process.env.AI_TEMPERATURE) || 0.7
};

// 创建AI客户端
const client = new OpenAI({
  apiKey: AI_CONFIG.apiKey,
  baseURL: AI_CONFIG.baseURL
});

/**
 * 使用AI生成标书章节内容
 * @param {string} sectionTitle - 章节标题
 * @param {string} context - 招标文件内容上下文
 * @param {string} projectName - 项目名称
 * @returns {Promise<string>} 生成的内容
 */
export const generateSectionContent = async (sectionTitle, context, projectName = '') => {
  try {
    const prompt = buildPrompt(sectionTitle, context, projectName);
    
    const response = await client.chat.completions.create({
      model: AI_CONFIG.model,
      messages: [
        {
          role: 'system',
          content: '你是一位专业的标书撰写专家，擅长根据招标要求撰写高质量的投标文件。请用专业、规范的语言生成标书内容。'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: AI_CONFIG.maxTokens,
      temperature: AI_CONFIG.temperature
    });

    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error('AI生成内容失败:', error.message);
    throw new Error(`AI生成失败: ${error.message}`);
  }
};

/**
 * 批量生成整个目录的内容
 * @param {Array} catalog - 目录结构
 * @param {string} context - 招标文件内容
 * @param {string} projectName - 项目名称
 * @returns {Promise<Array>} 包含生成内容的目录
 */
export const generateCatalogContent = async (catalog, context, projectName = '') => {
  const updatedCatalog = JSON.parse(JSON.stringify(catalog));

  for (const chapter of updatedCatalog) {
    // 如果章节没有内容，生成内容
    if (!chapter.content || chapter.content.trim() === '') {
      try {
        chapter.content = await generateSectionContent(
          chapter.title,
          context,
          projectName
        );
      } catch (error) {
        console.error(`生成章节 ${chapter.title} 内容失败:`, error.message);
        chapter.content = '（AI生成失败，请手动填写）';
      }
    }

    // 处理子章节
    if (chapter.children && Array.isArray(chapter.children)) {
      for (const section of chapter.children) {
        if (!section.content || section.content.trim() === '') {
          try {
            section.content = await generateSectionContent(
              section.title,
              context,
              projectName
            );
            // 添加延迟，避免API限流
            await new Promise(resolve => setTimeout(resolve, 500));
          } catch (error) {
            console.error(`生成小节 ${section.title} 内容失败:`, error.message);
            section.content = '（AI生成失败，请手动填写）';
          }
        }
      }
    }
  }

  return updatedCatalog;
};

/**
 * 优化和润色标书内容
 * @param {string} content - 原始内容
 * @returns {Promise<string>} 优化后的内容
 */
export const polishContent = async (content) => {
  try {
    const response = await client.chat.completions.create({
      model: AI_CONFIG.model,
      messages: [
        {
          role: 'system',
          content: '你是一位专业的文字编辑，擅长优化和润色商务文档。请保持原意，使语言更加专业、流畅、规范。'
        },
        {
          role: 'user',
          content: `请优化以下标书内容，使其更加专业和规范：\n\n${content}`
        }
      ],
      max_tokens: AI_CONFIG.maxTokens,
      temperature: 0.5
    });

    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error('AI润色内容失败:', error.message);
    throw new Error(`AI润色失败: ${error.message}`);
  }
};

/**
 * 智能分析招标文件，提取关键信息
 * @param {string} content - 招标文件内容
 * @returns {Promise<Object>} 提取的关键信息
 */
export const analyzeRequirements = async (content) => {
  try {
    const prompt = `请分析以下招标文件内容，提取关键信息并以JSON格式返回：

招标文件内容：
${content.substring(0, 4000)}

请提取以下信息（JSON格式）：
{
  "projectName": "项目名称",
  "budget": "预算范围",
  "duration": "项目周期",
  "requirements": ["关键需求1", "关键需求2"],
  "technicalRequirements": ["技术要求1", "技术要求2"],
  "deliverables": ["交付物1", "交付物2"]
}`;

    const response = await client.chat.completions.create({
      model: AI_CONFIG.model,
      messages: [
        {
          role: 'system',
          content: '你是招标文件分析专家。请仔细分析招标文件，提取关键信息。只返回JSON格式的数据，不要添加其他说明。'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 1000,
      temperature: 0.3
    });

    const resultText = response.choices[0].message.content.trim();
    // 尝试解析JSON
    try {
      return JSON.parse(resultText);
    } catch {
      // 如果返回的不是纯JSON，尝试提取JSON部分
      const jsonMatch = resultText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      return null;
    }
  } catch (error) {
    console.error('AI分析招标文件失败:', error.message);
    return null;
  }
};

/**
 * 构建生成内容的提示词
 */
const buildPrompt = (sectionTitle, context, projectName) => {
  const contextPreview = context ? context.substring(0, 2000) : '';
  
  return `项目名称：${projectName || '投标项目'}

招标文件关键内容：
${contextPreview}

请为标书中的"${sectionTitle}"章节撰写专业内容。要求：
1. 内容专业、规范，符合标书撰写标准
2. 紧扣招标要求，突出我方优势
3. 语言简洁明了，逻辑清晰
4. 字数在300-800字之间
5. 如果招标文件中有相关信息，请充分利用

请直接输出章节内容，不需要标题：`;
};

/**
 * 检查AI服务是否可用
 */
export const checkAIAvailability = async () => {
  try {
    await client.chat.completions.create({
      model: AI_CONFIG.model,
      messages: [{ role: 'user', content: 'test' }],
      max_tokens: 5
    });
    return { available: true, message: 'AI服务正常' };
  } catch (error) {
    return { 
      available: false, 
      message: `AI服务不可用: ${error.message}` 
    };
  }
};

export default {
  generateSectionContent,
  generateCatalogContent,
  polishContent,
  analyzeRequirements,
  checkAIAvailability
};
