import request from '../utils/request'

// 上传文件
export const uploadFile = (file) => {
  const formData = new FormData()
  formData.append('file', file)
  return request({
    url: '/tender/upload',
    method: 'post',
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

// 解析文件
export const parseFile = (filename) => {
  return request({
    url: '/tender/parse',
    method: 'post',
    data: { filename }
  })
}

// 生成目录
export const generateCatalog = (content, projectName) => {
  return request({
    url: '/tender/generate-catalog',
    method: 'post',
    data: { content, projectName }
  })
}

// 生成标书文档
export const generateDocument = (catalog, projectInfo) => {
  return request({
    url: '/tender/generate-document',
    method: 'post',
    data: { catalog, projectInfo }
  })
}

// 下载文件
export const downloadFile = (filename) => {
  return `/api/tender/download/${filename}`
}
