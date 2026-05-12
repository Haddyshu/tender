<template>
  <div class="project-info">
    <el-form
      ref="formRef"
      :model="localInfo"
      :rules="rules"
      label-width="120px"
      label-position="left"
      size="large"
    >
      <el-form-item label="项目名称" prop="projectName">
        <el-input
          v-model="localInfo.projectName"
          placeholder="请输入项目名称"
          clearable
        >
          <template #prefix>
            <el-icon><Document /></el-icon>
          </template>
        </el-input>
      </el-form-item>

      <el-form-item label="投标单位" prop="companyName">
        <el-input
          v-model="localInfo.companyName"
          placeholder="请输入投标单位名称"
          clearable
        >
          <template #prefix>
            <el-icon><OfficeBuilding /></el-icon>
          </template>
        </el-input>
      </el-form-item>

      <el-form-item label="日期" prop="date">
        <el-date-picker
          v-model="localInfo.date"
          type="date"
          placeholder="选择日期"
          format="YYYY年MM月DD日"
          value-format="YYYY-MM-DD"
          style="width: 100%"
        />
      </el-form-item>

      <el-form-item label="联系人" prop="contact">
        <el-input
          v-model="localInfo.contact"
          placeholder="请输入联系人姓名（可选）"
          clearable
        >
          <template #prefix>
            <el-icon><User /></el-icon>
          </template>
        </el-input>
      </el-form-item>

      <el-form-item label="联系电话" prop="phone">
        <el-input
          v-model="localInfo.phone"
          placeholder="请输入联系电话（可选）"
          clearable
        >
          <template #prefix>
            <el-icon><Phone /></el-icon>
          </template>
        </el-input>
      </el-form-item>

      <el-form-item label="备注说明" prop="remarks">
        <el-input
          v-model="localInfo.remarks"
          type="textarea"
          :rows="4"
          placeholder="其他需要说明的内容（可选）"
        />
      </el-form-item>
    </el-form>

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
import { Back, Document, OfficeBuilding, Phone, Right, User } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { ref, watch } from 'vue'

const props = defineProps({
  info: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update', 'next', 'back'])

const formRef = ref()
const localInfo = ref({ ...props.info })

const rules = {
  projectName: [
    { required: true, message: '请输入项目名称', trigger: 'blur' }
  ],
  companyName: [
    { required: true, message: '请输入投标单位名称', trigger: 'blur' }
  ],
  date: [
    { required: true, message: '请选择日期', trigger: 'change' }
  ]
}

watch(localInfo, (newVal) => {
  emit('update', newVal)
}, { deep: true })

const handleNext = async () => {
  try {
    await formRef.value.validate()
    ElMessage.success('项目信息已保存')
    emit('next')
  } catch (error) {
    ElMessage.warning('请填写必填项')
  }
}
</script>

<style scoped>
.project-info {
  padding: 40px 20px;
  max-width: 800px;
  margin: 0 auto;
}

.el-form {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
}

.action-buttons {
  display: flex;
  justify-content: space-between;
  padding-top: 30px;
  margin-top: 20px;
  border-top: 1px solid #ebeef5;
}
</style>
