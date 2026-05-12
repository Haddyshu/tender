<template>
  <div class="generate-document">
    <div v-if="!generated" class="generate-section">
      <el-result
        icon="info"
        title="准备生成标书"
        sub-title="点击下方按钮，系统将根据您编辑的目录和项目信息生成完整的标书文档"
      >
        <template #extra>
          <el-button
            type="primary"
            size="large"
            :loading="loading"
            @click="handleGenerate"
          >
            <el-icon><Document /></el-icon>
            {{ loading ? '生成中...' : '一键生成标书' }}
          </el-button>
        </template>
      </el-result>

      <div class="info-preview">
        <el-descriptions title="标书信息预览" :column="2" border>
          <el-descriptions-item label="项目名称">
            {{ projectInfo.projectName }}
          </el-descriptions-item>
          <el-descriptions-item label="投标单位">
            {{ projectInfo.companyName }}
          </el-descriptions-item>
          <el-descriptions-item label="日期">
            {{ projectInfo.date }}
          </el-descriptions-item>
          <el-descriptions-item label="章节数量">
            {{ catalog.length }} 章
          </el-descriptions-item>
        </el-descriptions>
      </div>
    </div>

    <div v-else class="success-section">
      <el-result
        icon="success"
        title="标书生成成功！"
        sub-title="您的标书已经生成完成，可以下载查看"
      >
        <template #extra>
          <el-space>
            <el-button
              type="primary"
              size="large"
              @click="handleDownload"
            >
              <el-icon><Download /></el-icon>
              下载标书文档
            </el-button>
            <el-button
              size="large"
              @click="emit('restart')"
            >
              <el-icon><Refresh /></el-icon>
              重新开始
            </el-button>
          </el-space>
        </template>
      </el-result>

      <div class="success-info">
        <el-alert
          title="生成成功"
          type="success"
          :closable="false"
          show-icon
        >
          <template #default>
            <p>文件名: {{ generatedFilename }}</p>
            <p>生成时间: {{ new Date().toLocaleString('zh-CN') }}</p>
          </template>
        </el-alert>
      </div>
    </div>

    <div class="action-buttons">
      <el-button @click="emit('back')" size="large" :disabled="loading">
        <el-icon><Back /></el-icon>
        上一步
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { Back, Document, Download, Refresh } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { computed, ref } from 'vue'
import { downloadFile, generateDocument } from '../api/tender'
import { useTenderStore } from '../stores/useTenderStore'

const emit = defineEmits(['generated', 'back', 'restart'])

const tenderStore = useTenderStore()
const loading = ref(false)
const generated = ref(false)
const generatedFilename = ref('')

const catalog = computed(() => tenderStore.catalog)
const projectInfo = computed(() => tenderStore.projectInfo)

const handleGenerate = async () => {
  loading.value = true

  try {
    ElMessage.info('正在生成标书文档，请稍候...')
    
    const res = await generateDocument(catalog.value, projectInfo.value)
    
    generatedFilename.value = res.data.filename
    generated.value = true
    
    ElMessage.success('标书生成成功！')
    emit('generated', res.data.filename)

  } catch (error) {
    console.error('生成失败:', error)
    ElMessage.error(error.message || '标书生成失败，请重试')
  } finally {
    loading.value = false
  }
}

const handleDownload = () => {
  const url = downloadFile(generatedFilename.value)
  window.open(url, '_blank')
  ElMessage.success('开始下载...')
}
</script>

<style scoped>
.generate-document {
  padding: 40px 20px;
  min-height: 500px;
}

.generate-section,
.success-section {
  max-width: 800px;
  margin: 0 auto;
}

.info-preview {
  margin-top: 40px;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
}

.success-info {
  margin-top: 40px;
}

.action-buttons {
  max-width: 800px;
  margin: 40px auto 0;
  padding-top: 30px;
  border-top: 1px solid #ebeef5;
}

:deep(.el-result) {
  padding: 40px 20px;
}

:deep(.el-result__title) {
  font-size: 24px;
}
</style>
