import request from '../utils/request'

// AI生成单个章节内容
export const aiGenerateSection = (sectionTitle, context, projectName) => {
  return request({
    url: '/tender/ai/generate-section',
    method: 'post',
    data: { sectionTitle, context, projectName }
  })
}

// AI批量生成整个目录内容
export const aiGenerateCatalog = (catalog, context, projectName) => {
  return request({
    url: '/tender/ai/generate-catalog',
    method: 'post',
    data: { catalog, context, projectName },
    timeout: 120000 // 2分钟超时，因为批量生成需要较长时间
  })
}

// AI润色内容
export const aiPolishContent = (content) => {
  return request({
    url: '/tender/ai/polish-content',
    method: 'post',
    data: { content }
  })
}

// AI分析招标文件
export const aiAnalyzeRequirements = (content) => {
  return request({
    url: '/tender/ai/analyze-requirements',
    method: 'post',
    data: { content }
  })
}

// 检查AI服务状态
export const checkAIStatus = () => {
  return request({
    url: '/tender/ai/status',
    method: 'get'
  })
}
