<template>
  <div class="tender-generator">
    <el-card class="steps-card">
      <el-steps :active="currentStep" align-center finish-status="success">
        <el-step title="上传招标文件" icon="Upload" />
        <el-step title="生成和编辑目录" icon="Edit" />
        <el-step title="完善项目信息" icon="Document" />
        <el-step title="生成标书" icon="Check" />
      </el-steps>
    </el-card>

    <div class="content-area">
      <!-- 步骤1: 文件上传 -->
      <el-card v-if="currentStep === 0" class="step-card" shadow="hover">
        <template #header>
          <div class="card-header">
            <el-icon><Upload /></el-icon>
            <span>上传招标文件</span>
          </div>
        </template>
        <FileUpload @uploaded="handleFileUploaded" @parsed="handleFileParsed" />
      </el-card>

      <!-- 步骤2: 目录编辑 -->
      <el-card v-if="currentStep === 1" class="step-card" shadow="hover">
        <template #header>
          <div class="card-header">
            <el-icon><Edit /></el-icon>
            <span>编辑标书目录</span>
          </div>
        </template>
        <CatalogEditor 
          :catalog="tenderStore.catalog" 
          @update="handleCatalogUpdate"
          @next="handleCatalogNext"
          @back="currentStep--"
        />
      </el-card>

      <!-- 步骤3: 项目信息 -->
      <el-card v-if="currentStep === 2" class="step-card" shadow="hover">
        <template #header>
          <div class="card-header">
            <el-icon><Document /></el-icon>
            <span>完善项目信息</span>
          </div>
        </template>
        <ProjectInfo 
          :info="tenderStore.projectInfo"
          @update="handleProjectInfoUpdate"
          @next="handleProjectInfoNext"
          @back="currentStep--"
        />
      </el-card>

      <!-- 步骤4: 生成标书 -->
      <el-card v-if="currentStep === 3" class="step-card" shadow="hover">
        <template #header>
          <div class="card-header">
            <el-icon><Check /></el-icon>
            <span>生成标书文档</span>
          </div>
        </template>
        <GenerateDocument 
          @generated="handleDocumentGenerated"
          @back="currentStep--"
          @restart="handleRestart"
        />
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { Check, Document, Edit, Upload } from '@element-plus/icons-vue'
import { ref } from 'vue'
import CatalogEditor from '../components/CatalogEditor.vue'
import FileUpload from '../components/FileUpload.vue'
import GenerateDocument from '../components/GenerateDocument.vue'
import ProjectInfo from '../components/ProjectInfo.vue'
import { useTenderStore } from '../stores/useTenderStore'

const tenderStore = useTenderStore()
const currentStep = ref(tenderStore.currentStep)

const handleFileUploaded = (fileInfo) => {
  tenderStore.setUploadedFile(fileInfo)
}

const handleFileParsed = (content, catalog) => {
  tenderStore.setFileContent(content)
  tenderStore.setCatalog(catalog)
  currentStep.value = 1
  tenderStore.setStep(1)
}

const handleCatalogUpdate = (updatedCatalog) => {
  tenderStore.setCatalog(updatedCatalog)
}

const handleCatalogNext = () => {
  currentStep.value = 2
  tenderStore.setStep(2)
}

const handleProjectInfoUpdate = (info) => {
  tenderStore.setProjectInfo(info)
}

const handleProjectInfoNext = () => {
  currentStep.value = 3
  tenderStore.setStep(3)
}

const handleDocumentGenerated = (filename) => {
  tenderStore.setGeneratedFile(filename)
}

const handleRestart = () => {
  currentStep.value = 0
  tenderStore.reset()
}
</script>

<style scoped>
.tender-generator {
  max-width: 1200px;
  margin: 0 auto;
}

.steps-card {
  margin-bottom: 30px;
}

.content-area {
  min-height: 500px;
}

.step-card {
  animation: fadeIn 0.3s ease-in;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 500;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

:deep(.el-step__title) {
  font-size: 14px;
}
</style>
