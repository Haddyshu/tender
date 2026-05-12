<template>
  <div class="catalog-editor">
    <el-alert
      title="提示"
      type="info"
      :closable="false"
      show-icon
      class="info-alert"
    >
      <template #default>
        <div>系统已自动生成标书目录，您可以编辑章节标题和内容，也可以添加或删除章节。</div>
      </template>
    </el-alert>

    <!-- AI功能区 -->
    <div class="ai-actions">
      <el-space>
        <el-button 
          type="primary" 
          :icon="MagicStick" 
          :loading="aiGeneratingAll"
          @click="handleAIGenerateAll"
          size="default"
        >
          AI一键生成全部内容
        </el-button>
        <el-button 
          :icon="aiStatus?.available ? 'SuccessFilled' : 'WarningFilled'"
          @click="checkAI"
          size="default"
        >
          {{ aiStatus?.available ? 'AI服务正常' : 'AI服务未配置' }}
        </el-button>
      </el-space>
    </div>

    <div class="catalog-list">
      <el-collapse v-model="activeChapters" accordion>
        <el-collapse-item
          v-for="chapter in localCatalog"
          :key="chapter.id"
          :name="chapter.id"
        >
          <template #title>
            <div class="chapter-title">
              <el-icon><Folder /></el-icon>
              <span>{{ chapter.title }}</span>
            </div>
          </template>

          <div class="chapter-content">
            <el-input
              v-model="chapter.title"
              placeholder="章节标题"
              class="title-input"
            >
              <template #prepend>标题</template>
            </el-input>

            <div class="content-with-ai">
              <el-input
                v-model="chapter.content"
                type="textarea"
                :rows="3"
                placeholder="章节内容（可选）"
                class="content-input"
              />
              <el-button 
                type="primary" 
                :icon="MagicStick"
                size="small"
                :loading="aiGenerating[chapter.id]"
                @click="handleAIGenerate(chapter)"
              >
                AI生成
              </el-button>
            </div>

            <div v-if="chapter.children && chapter.children.length" class="sections">
              <div
                v-for="section in chapter.children"
                :key="section.id"
                class="section-item"
              >
                <el-input
                  v-model="section.title"
                  placeholder="小节标题"
                  size="small"
                >
                  <template #prepend>{{ section.title.split(' ')[0] }}</template>
                </el-input>

                <div class="content-with-ai">
                  <el-input
                    v-model="section.content"
                    type="textarea"
                    :rows="4"
                    placeholder="请输入小节内容..."
                    class="section-content"
                  />
                  <el-button 
                    type="primary" 
                    :icon="MagicStick"
                    size="small"
                    :loading="aiGenerating[section.id]"
                    @click="handleAIGenerate(section)"
                  >
                    AI生成
                  </el-button>
                </div>
              </div>
            </div>
          </div>
        </el-collapse-item>
      </el-collapse>
    </div>

    <div class="action-buttons">
      <el-button @click="emit('back')" size="large">
        <el-icon><Back /></el-icon>
        上一步
      </el-button>
      <el-button type="primary" @click="handleNext" size="large">
        下一步
        <el-icon><Right /></el-icon>
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { Back, Folder, MagicStick, Right } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { onMounted, ref, watch } from 'vue'
import { aiGenerateCatalog, aiGenerateSection, checkAIStatus } from '../api/ai'
import { useTenderStore } from '../stores/useTenderStore'

const props = defineProps({
  catalog: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['update', 'next', 'back'])

const tenderStore = useTenderStore()
const localCatalog = ref(JSON.parse(JSON.stringify(props.catalog)))
const activeChapters = ref(null)
const aiGenerating = ref({}) // 记录每个章节的生成状态
const aiGeneratingAll = ref(false) // 批量生成状态
const aiStatus = ref(null) // AI服务状态

onMounted(async () => {
  await checkAI()
})

// 检查AI服务状态
const checkAI = async () => {
  try {
    const res = await checkAIStatus()
    aiStatus.value = res.data
    if (!res.data.available) {
      ElMessage.warning('AI服务未配置或不可用，请配置后使用AI功能')
    }
  } catch (error) {
    aiStatus.value = { available: false, message: 'AI服务检查失败' }
  }
}

// AI生成单个章节内容
const handleAIGenerate = async (item) => {
  if (!aiStatus.value?.available) {
    ElMessage.warning('AI服务未配置，请先配置AI API密钥')
    return
  }

  aiGenerating.value[item.id] = true
  
  try {
    const res = await aiGenerateSection(
      item.title,
      tenderStore.fileContent,
      tenderStore.projectInfo.projectName
    )
    
    item.content = res.data.content
    ElMessage.success('AI生成成功！')
  } catch (error) {
    ElMessage.error(error.message || 'AI生成失败')
  } finally {
    aiGenerating.value[item.id] = false
  }
}

// AI一键生成全部内容
const handleAIGenerateAll = async () => {
  if (!aiStatus.value?.available) {
    ElMessage.warning('AI服务未配置，请先配置AI API密钥')
    return
  }

  try {
    await ElMessageBox.confirm(
      'AI将为所有空白章节生成内容，这可能需要1-2分钟，是否继续？',
      '确认生成',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'info'
      }
    )

    aiGeneratingAll.value = true
    ElMessage.info('AI正在生成中，请稍候...')

    const res = await aiGenerateCatalog(
      localCatalog.value,
      tenderStore.fileContent,
      tenderStore.projectInfo.projectName
    )

    localCatalog.value = res.data.catalog
    ElMessage.success('AI批量生成完成！')
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || 'AI批量生成失败')
    }
  } finally {
    aiGeneratingAll.value = false
  }
}

watch(() => props.catalog, (newVal) => {
  localCatalog.value = JSON.parse(JSON.stringify(newVal))
}, { deep: true })

watch(localCatalog, (newVal) => {
  emit('update', newVal)
}, { deep: true })

const handleNext = () => {
  // 验证数据
  const hasEmptyTitle = localCatalog.value.some(chapter => !chapter.title.trim())
  if (hasEmptyTitle) {
    ElMessage.warning('请填写所有章节标题')
    return
  }

  ElMessage.success('目录保存成功')
  emit('next')
}
</script>

<style scoped>
.catalog-editor {
  padding: 20px;
}

.info-alert {
  margin-bottom: 20px;
}

.ai-actions {
  margin-bottom: 20px;
  padding: 15px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
}

.ai-actions :deep(.el-button) {
  background: white;
  border: none;
  color: #667eea;
}

.ai-actions :deep(.el-button:hover) {
  background: #f0f0f0;
}

.catalog-list {
  margin-bottom: 30px;
}

.chapter-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 500;
}

.chapter-content {
  padding: 15px;
  background: #f9f9f9;
  border-radius: 4px;
}

.title-input {
  margin-bottom: 15px;
}

.content-with-ai {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  margin-bottom: 20px;
}

.content-with-ai .el-textarea {
  flex: 1;
}

.content-with-ai .el-button {
  margin-top: 5px;
  min-width: 100px;
}

.content-input {
  margin-bottom: 20px;
}

.sections {
  border-top: 1px dashed #dcdfe6;
  padding-top: 15px;
}

.section-item {
  margin-bottom: 20px;
  padding: 15px;
  background: white;
  border-radius: 4px;
  border: 1px solid #ebeef5;
}

.section-content {
  margin-top: 10px;
}

.action-buttons {
  display: flex;
  justify-content: space-between;
  padding-top: 20px;
  border-top: 1px solid #ebeef5;
}

:deep(.el-collapse-item__header) {
  font-size: 16px;
  font-weight: 500;
  padding: 15px 20px;
  background: #fafafa;
}

:deep(.el-collapse-item__content) {
  padding: 0;
}
</style>

.title-input {
  margin-bottom: 15px;
}

.content-input {
  margin-bottom: 20px;
}

.sections {
  border-top: 1px dashed #dcdfe6;
  padding-top: 15px;
}

.section-item {
  margin-bottom: 20px;
  padding: 15px;
  background: white;
  border-radius: 4px;
  border: 1px solid #ebeef5;
}

.section-content {
  margin-top: 10px;
}

.action-buttons {
  display: flex;
  justify-content: space-between;
  padding-top: 20px;
  border-top: 1px solid #ebeef5;
}

:deep(.el-collapse-item__header) {
  font-size: 16px;
  font-weight: 500;
  padding: 15px 20px;
  background: #fafafa;
}

:deep(.el-collapse-item__content) {
  padding: 0;
}
</style>
