import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useTenderStore = defineStore('tender', () => {
  // 状态
  const currentStep = ref(0)
  const uploadedFile = ref(null)
  const fileContent = ref('')
  const catalog = ref([])
  const projectInfo = ref({
    projectName: '',
    companyName: '',
    date: new Date().toLocaleDateString('zh-CN')
  })
  const generatedFile = ref(null)

  // 方法
  const setStep = (step) => {
    currentStep.value = step
  }

  const setUploadedFile = (file) => {
    uploadedFile.value = file
  }

  const setFileContent = (content) => {
    fileContent.value = content
  }

  const setCatalog = (data) => {
    catalog.value = data
  }

  const updateCatalogItem = (id, updates) => {
    const updateItem = (items) => {
      for (let item of items) {
        if (item.id === id) {
          Object.assign(item, updates)
          return true
        }
        if (item.children && updateItem(item.children)) {
          return true
        }
      }
      return false
    }
    updateItem(catalog.value)
  }

  const setProjectInfo = (info) => {
    projectInfo.value = { ...projectInfo.value, ...info }
  }

  const setGeneratedFile = (file) => {
    generatedFile.value = file
  }

  const reset = () => {
    currentStep.value = 0
    uploadedFile.value = null
    fileContent.value = ''
    catalog.value = []
    projectInfo.value = {
      projectName: '',
      companyName: '',
      date: new Date().toLocaleDateString('zh-CN')
    }
    generatedFile.value = null
  }

  return {
    currentStep,
    uploadedFile,
    fileContent,
    catalog,
    projectInfo,
    generatedFile,
    setStep,
    setUploadedFile,
    setFileContent,
    setCatalog,
    updateCatalogItem,
    setProjectInfo,
    setGeneratedFile,
    reset
  }
})
