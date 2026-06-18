<!-- 企业编辑弹窗 -->
<template>
  <ElDialog
    v-model="dialogVisible"
    :title="isEdit ? '编辑企业' : '新增企业'"
    width="720px"
    :close-on-click-modal="false"
    @close="handleClose"
  >
    <ElForm ref="formRef" :model="formData" :rules="rules" label-width="120px">
      <ElFormItem label="企业Logo" prop="logo">
        <AttachmentImagePicker v-model="formData.logo" />
      </ElFormItem>

      <ElFormItem label="企业名称" prop="enterpriseName">
        <ElInput v-model="formData.enterpriseName" placeholder="请输入企业名称" />
      </ElFormItem>

      <ElFormItem label="统一信用代码" prop="creditCode">
        <ElInput v-model="formData.creditCode" placeholder="请输入统一社会信用代码" />
      </ElFormItem>

      <ElFormItem label="法人代表" prop="legalPerson">
        <ElInput v-model="formData.legalPerson" placeholder="请输入法人代表" />
      </ElFormItem>

      <ElFormItem label="联系电话" prop="contactPhone">
        <ElInput v-model="formData.contactPhone" placeholder="请输入联系电话" />
      </ElFormItem>

      <ElFormItem label="企业邮箱" prop="email">
        <ElInput v-model="formData.email" placeholder="请输入企业邮箱" />
      </ElFormItem>

      <ElFormItem label="所属行业" prop="industry">
        <ElSelect
          v-model="formData.industry"
          placeholder="请选择或输入所属行业"
          class="w-full"
          filterable
          allow-create
          clearable
        >
          <ElOption label="互联网" value="互联网" />
          <ElOption label="电子商务" value="电子商务" />
          <ElOption label="金融科技" value="金融科技" />
          <ElOption label="教育培训" value="教育培训" />
          <ElOption label="医疗健康" value="医疗健康" />
          <ElOption label="智能制造" value="智能制造" />
          <ElOption label="零售服务" value="零售服务" />
          <ElOption label="物流运输" value="物流运输" />
        </ElSelect>
      </ElFormItem>

      <ElFormItem label="企业规模" prop="scale">
        <ElSelect
          v-model="formData.scale"
          placeholder="请选择企业规模"
          class="w-full"
          clearable
        >
          <ElOption label="1-20人" value="1-20人" />
          <ElOption label="21-100人" value="21-100人" />
          <ElOption label="101-500人" value="101-500人" />
          <ElOption label="501-1000人" value="501-1000人" />
          <ElOption label="1000人以上" value="1000人以上" />
        </ElSelect>
      </ElFormItem>

      <ElFormItem label="所在地区">
        <div class="grid grid-cols-3 gap-2 w-full">
          <ElInput v-model="formData.province" placeholder="省份" />
          <ElInput v-model="formData.city" placeholder="城市" />
          <ElInput v-model="formData.district" placeholder="区县" />
        </div>
      </ElFormItem>

      <ElFormItem label="详细地址" prop="address">
        <ElInput v-model="formData.address" placeholder="请输入企业地址" />
      </ElFormItem>
    </ElForm>

    <template #footer>
      <div class="dialog-footer">
        <ElButton @click="handleClose">取消</ElButton>
        <ElButton type="primary" :loading="loading" @click="handleSubmit">确定</ElButton>
      </div>
    </template>
  </ElDialog>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import AttachmentImagePicker from '@/components/business/attachment-image-picker/index.vue'
import { createTenant, updateEnterpriseLogo, updateTenant } from '@/api/tenant'
import type { EnterpriseForm, EnterpriseInfo } from '@/types/tenant'

defineOptions({ name: 'TenantDialog' })

const emit = defineEmits<{
  success: []
}>()

const dialogVisible = ref(false)
const formRef = ref<FormInstance>()
const loading = ref(false)
const isEdit = ref(false)
const currentEnterpriseId = ref<number | string>('')
const currentLogo = ref('')

const formData = reactive<EnterpriseForm>({
  enterpriseName: '',
  creditCode: '',
  legalPerson: '',
  contactPhone: '',
  email: '',
  address: '',
  province: '',
  city: '',
  district: '',
  industry: '',
  scale: '',
  logo: ''
})

const rules: FormRules = {
  enterpriseName: [{ required: true, message: '请输入企业名称', trigger: 'blur' }],
  email: [{ type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }]
}

const fillForm = (enterprise?: EnterpriseInfo) => {
  Object.assign(formData, {
    enterpriseName: enterprise?.enterpriseName || '',
    creditCode: enterprise?.creditCode || '',
    legalPerson: enterprise?.legalPerson || '',
    contactPhone: enterprise?.contactPhone || '',
    email: enterprise?.email || '',
    address: enterprise?.address || '',
    province: enterprise?.province || '',
    city: enterprise?.city || '',
    district: enterprise?.district || '',
    industry: enterprise?.industry || '',
    scale: enterprise?.scale || '',
    logo: enterprise?.logo || ''
  })
}

const open = () => {
  isEdit.value = false
  currentEnterpriseId.value = ''
  currentLogo.value = ''
  fillForm()
  dialogVisible.value = true
}

const openEdit = (enterprise: EnterpriseInfo) => {
  isEdit.value = true
  currentEnterpriseId.value = enterprise.enterpriseId
  currentLogo.value = enterprise.logo || ''
  fillForm(enterprise)
  dialogVisible.value = true
}

const handleClose = () => {
  dialogVisible.value = false
  formRef.value?.clearValidate()
  fillForm()
}

const handleSubmit = async () => {
  if (!formRef.value) return

  try {
    await formRef.value.validate()
    loading.value = true

    if (isEdit.value) {
      await updateTenant(currentEnterpriseId.value, formData)
      if (formData.logo !== currentLogo.value) {
        await updateEnterpriseLogo(currentEnterpriseId.value, formData.logo || '')
      }
    } else {
      await createTenant(formData)
    }

    ElMessage.success(isEdit.value ? '编辑成功' : '新增成功')
    emit('success')
    handleClose()
  } catch (error) {
    if (error) console.error('[EnterpriseDialog] submit failed:', error)
  } finally {
    loading.value = false
  }
}

defineExpose({
  open,
  openEdit
})
</script>

<style lang="scss" scoped>
.logo-uploader {
  :deep(.el-upload) {
    width: 88px;
    height: 88px;
    overflow: hidden;
    border: 1px dashed var(--el-border-color);
    border-radius: 10px;
    background: rgb(255 255 255 / 58%);
    transition:
      border-color 0.18s ease,
      background-color 0.18s ease;

    &:hover {
      border-color: var(--el-color-primary);
      background: rgb(255 255 255 / 82%);
    }
  }
}

.logo-preview,
.logo-placeholder {
  width: 88px;
  height: 88px;
}

.logo-preview img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.logo-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--el-text-color-secondary);
  font-size: 13px;
}

:global(html.dark) {
  .logo-uploader :deep(.el-upload) {
    border-color: rgb(255 255 255 / 16%);
    background: rgb(255 255 255 / 6%);

    &:hover {
      border-color: rgb(255 255 255 / 34%);
      background: rgb(255 255 255 / 10%);
    }
  }
}
</style>
