<template>
  <div class="file-upload">
    <el-upload
      ref="uploadRef"
      class="upload-demo"
      drag
      :auto-upload="false"
      :on-change="handleFileChange"
      :limit="1"
      accept=".pdf,.doc,.docx,.txt"
    >
      <el-icon class="el-icon--upload"><upload-filled /></el-icon>
      <div class="el-upload__text">
        将招标文件拖到此处，或<em>点击上传</em>
      </div>
      <template #tip>
        <div class="el-upload__tip">
          支持 PDF、DOC、DOCX、TXT 格式，文件大小不超过 50MB
        </div>
      </template>
    </el-upload>

    <div v-if="fileInfo" class="file-info">
      <el-alert
        :title="`已选择文件: ${fileInfo.name}`"
        type="success"
        :closable="false"
        show-icon
      >
        <template #default>
          <div>大小: {{ formatFileSize(fileInfo.size) }}</div>
        </template>
      </el-alert>
    </div>

    <div class="action-buttons">
      <el-button
        type="primary"
        :loading="loading"
        :disabled="!fileInfo"
        @click="handleUpload"
        size="large"
      >
        <el-icon><Upload /></el-icon>
        {{ loading ? '处理中...' : '上传并解析文件' }}
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { Upload, UploadFilled } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { ref } from 'vue'
import { generateCatalog, parseFile, uploadFile } from '../api/tender'

const emit = defineEmits(['uploaded', 'parsed'])

const uploadRef = ref()
const fileInfo = ref(null)
const loading = ref(false)

const handleFileChange = (file) => {
  fileInfo.value = file.raw
}

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}

const handleUpload = async () => {
  if (!fileInfo.value) {
    ElMessage.warning('请先选择文件')
    return
  }

  loading.value = true

  try {
    // 1. 上传文件
    ElMessage.info('正在上传文件...')
    const uploadRes = await uploadFile(fileInfo.value)
    emit('uploaded', uploadRes.data)

    // 2. 解析文件
    ElMessage.info('正在解析文件内容...')
    const parseRes = await parseFile(uploadRes.data.filename)

    // 3. 生成目录
    ElMessage.info('正在生成标书目录...')
    const catalogRes = await generateCatalog(parseRes.data.content)

    ElMessage.success('文件处理完成！')
    emit('parsed', parseRes.data.content, catalogRes.data.catalog)

  } catch (error) {
    console.error('处理失败:', error)
    ElMessage.error(error.message || '文件处理失败，请重试')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.file-upload {
  padding: 20px;
}

.upload-demo {
  width: 100%;
}

:deep(.el-upload) {
  width: 100%;
}

:deep(.el-upload-dragger) {
  width: 100%;
  height: 300px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.el-icon--upload {
  font-size: 67px;
  color: #409eff;
  margin-bottom: 16px;
}

.file-info {
  margin-top: 20px;
}

.action-buttons {
  margin-top: 30px;
  text-align: center;
}

:deep(.el-button) {
  min-width: 200px;
}
</style>
