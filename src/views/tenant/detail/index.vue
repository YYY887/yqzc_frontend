<!-- 企业详情页面 -->
<template>
  <div class="h-full p-5">
    <div class="page-content">
      <div class="mb-4">
        <ElButton @click="goBack">返回</ElButton>
      </div>

      <ElCard shadow="never" v-loading="loading">
        <template #header>
          <div class="flex items-center justify-between">
            <span class="font-semibold">企业详情</span>
            <ElTag v-if="enterpriseInfo" :type="getStatusTag(enterpriseInfo.status)">
              {{ getStatusLabel(enterpriseInfo.status) }}
            </ElTag>
          </div>
        </template>

        <ElEmpty v-if="!enterpriseInfo && !loading" description="暂无企业信息" />

        <template v-else-if="enterpriseInfo">
          <div class="enterprise-head">
            <ElAvatar :size="80" :src="resolveFileUrl(enterpriseInfo.logo)">
              {{ getNameInitial(enterpriseInfo.enterpriseName) }}
            </ElAvatar>
            <div>
              <h2 class="enterprise-name">{{ enterpriseInfo.enterpriseName }}</h2>
              <p class="enterprise-code">{{ enterpriseInfo.creditCode || '暂无统一社会信用代码' }}</p>
              <ElButton class="mt-2" size="small" @click="openLogoDialog">更新Logo</ElButton>
            </div>
          </div>

          <ElDescriptions :column="2" border>
            <ElDescriptionsItem label="企业名称">{{ enterpriseInfo.enterpriseName }}</ElDescriptionsItem>
            <ElDescriptionsItem label="统一社会信用代码">
              {{ enterpriseInfo.creditCode || '-' }}
            </ElDescriptionsItem>
            <ElDescriptionsItem label="法人代表">
              {{ enterpriseInfo.legalPerson || '-' }}
            </ElDescriptionsItem>
            <ElDescriptionsItem label="联系电话">
              {{ enterpriseInfo.contactPhone || '-' }}
            </ElDescriptionsItem>
            <ElDescriptionsItem label="企业邮箱">
              {{ enterpriseInfo.email || '-' }}
            </ElDescriptionsItem>
            <ElDescriptionsItem label="所属行业">
              {{ enterpriseInfo.industry || '-' }}
            </ElDescriptionsItem>
            <ElDescriptionsItem label="企业规模">
              {{ enterpriseInfo.scale || '-' }}
            </ElDescriptionsItem>
            <ElDescriptionsItem label="认证状态">
              <ElTag :type="getStatusTag(enterpriseInfo.status)">
                {{ getStatusLabel(enterpriseInfo.status) }}
              </ElTag>
            </ElDescriptionsItem>
            <ElDescriptionsItem label="创建时间">
              {{ enterpriseInfo.createTime || '-' }}
            </ElDescriptionsItem>
            <ElDescriptionsItem label="所在地区" :span="2">
              {{ formatRegion(enterpriseInfo) }}
            </ElDescriptionsItem>
            <ElDescriptionsItem label="详细地址" :span="2">
              {{ enterpriseInfo.address || '-' }}
            </ElDescriptionsItem>
            <ElDescriptionsItem label="审核时间">
              {{ enterpriseInfo.auditTime || '-' }}
            </ElDescriptionsItem>
            <ElDescriptionsItem label="审核备注">
              {{ enterpriseInfo.auditRemark || '-' }}
            </ElDescriptionsItem>
          </ElDescriptions>

          <div class="employee-section">
            <div class="section-head">
              <div>
                <h3>企业员工</h3>
                <p>共 {{ enterpriseInfo.employeeCount || employeeList.length }} 人</p>
              </div>
              <ElButton type="primary" @click="handleAddEmployee" v-ripple>添加员工</ElButton>
            </div>

            <ElTable :data="employeeList" row-key="userId" stripe>
              <ElTableColumn prop="userId" label="用户ID" width="110">
                <template #default="{ row }">{{ getEmployeeId(row) || '-' }}</template>
              </ElTableColumn>
              <ElTableColumn label="姓名" min-width="140" show-overflow-tooltip>
                <template #default="{ row }">
                  {{ row.realName || row.username || row.userName || '-' }}
                </template>
              </ElTableColumn>
              <ElTableColumn label="邮箱" min-width="180" show-overflow-tooltip>
                <template #default="{ row }">{{ row.email || '-' }}</template>
              </ElTableColumn>
              <ElTableColumn label="手机号" min-width="140">
                <template #default="{ row }">{{ row.phone || '-' }}</template>
              </ElTableColumn>
              <ElTableColumn label="角色" min-width="120">
                <template #default="{ row }">{{ row.role || '-' }}</template>
              </ElTableColumn>
              <ElTableColumn label="操作" width="100" fixed="right">
                <template #default="{ row }">
                  <ElButton link type="danger" @click="handleRemoveEmployee(row)">移除</ElButton>
                </template>
              </ElTableColumn>
            </ElTable>
          </div>
        </template>
      </ElCard>

      <ElDialog v-model="employeeDialogVisible" title="添加员工" width="520px" align-center>
        <ElForm label-width="88px">
          <ElFormItem label="选择用户" required>
            <ElSelect
              v-model="selectedUserId"
              class="w-full"
              filterable
              remote
              clearable
              reserve-keyword
              :remote-method="searchUsers"
              :loading="userLoading"
              placeholder="输入用户名、姓名、邮箱或手机号搜索"
            >
              <ElOption
                v-for="user in selectableUsers"
                :key="getUserOptionId(user)"
                :label="getUserOptionLabel(user)"
                :value="getUserOptionId(user)"
                :disabled="isExistingEmployee(getUserOptionId(user))"
              >
                <div class="user-option">
                  <span>{{ user.realName || user.username || user.userName || '-' }}</span>
                  <small>{{ user.email || user.userEmail || user.phone || user.userPhone || '-' }}</small>
                </div>
              </ElOption>
            </ElSelect>
          </ElFormItem>
        </ElForm>
        <template #footer>
          <ElButton @click="employeeDialogVisible = false">取消</ElButton>
          <ElButton type="primary" :loading="employeeSaving" @click="submitAddEmployee">
            确定
          </ElButton>
        </template>
      </ElDialog>

      <ElDialog v-model="logoDialogVisible" title="更新企业Logo" width="520px" align-center>
        <AttachmentImagePicker v-model="logoForm.logo" />
        <template #footer>
          <ElButton @click="logoDialogVisible = false">取消</ElButton>
          <ElButton type="primary" :loading="logoSaving" @click="submitLogo">保存</ElButton>
        </template>
      </ElDialog>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { fetchGetUserList } from '@/api/system-manage'
import {
  addEnterpriseUser,
  fetchTenantDetail,
  removeEnterpriseUser,
  updateEnterpriseLogo
} from '@/api/tenant'
import AttachmentImagePicker from '@/components/business/attachment-image-picker/index.vue'
import { resolveFileUrl } from '@/utils/file/url'
import type { EnterpriseEmployee, EnterpriseInfo, EnterpriseStatus } from '@/types/tenant'

defineOptions({ name: 'TenantDetail' })

const route = useRoute()
const router = useRouter()

const loading = ref(false)
const enterpriseInfo = ref<EnterpriseInfo | null>(null)
const employeeDialogVisible = ref(false)
const employeeSaving = ref(false)
const logoDialogVisible = ref(false)
const logoSaving = ref(false)
const userLoading = ref(false)
const selectedUserId = ref<number>()
const userOptions = ref<Api.SystemManage.UserListItem[]>([])
const logoForm = reactive({ logo: '' })
const employeeList = computed(() => enterpriseInfo.value?.employees || [])

type TagType = 'primary' | 'success' | 'warning' | 'danger' | 'info'

const statusMap: Record<EnterpriseStatus, { label: string; type: TagType }> = {
  0: { label: '待审核', type: 'warning' },
  1: { label: '已认证', type: 'success' },
  2: { label: '审核失败', type: 'danger' },
  3: { label: '已禁用', type: 'info' }
}

const getStatusTag = (status: EnterpriseStatus) => statusMap[status]?.type || 'primary'
const getStatusLabel = (status: EnterpriseStatus) => statusMap[status]?.label || String(status)
const getNameInitial = (name?: string) => name?.trim().charAt(0) || '企'

const formatRegion = (enterprise: EnterpriseInfo) => {
  const region = [enterprise.province, enterprise.city, enterprise.district].filter(Boolean)
  return region.length ? region.join(' / ') : '-'
}

const getEmployeeId = (employee: EnterpriseEmployee) => {
  return Number(employee.userId || employee.id || 0)
}

const getUserOptionId = (user: Api.SystemManage.UserListItem) => {
  return Number(user.userId || user.id || 0)
}

const getUserOptionLabel = (user: Api.SystemManage.UserListItem) => {
  const name = user.realName || user.username || user.userName || '未命名用户'
  const account = user.username || user.userName || user.email || user.userEmail || ''
  return account && account !== name ? `${name}（${account}）` : name
}

const existingEmployeeIds = computed(() => new Set(employeeList.value.map(getEmployeeId).filter(Boolean)))
const selectableUsers = computed(() => userOptions.value.filter((user) => getUserOptionId(user)))
const isExistingEmployee = (userId: number) => existingEmployeeIds.value.has(userId)

const searchUsers = async (keyword = '') => {
  userLoading.value = true
  try {
    const data = await fetchGetUserList({
      keyword,
      current: 1,
      size: 20,
      status: 1
    })
    userOptions.value = data.list || []
  } finally {
    userLoading.value = false
  }
}

const loadData = async () => {
  loading.value = true
  try {
    enterpriseInfo.value = await fetchTenantDetail(route.params.id as string)
  } catch {
    ElMessage.error('企业详情加载失败')
  } finally {
    loading.value = false
  }
}

const goBack = () => {
  router.back()
}

const handleAddEmployee = async () => {
  if (!enterpriseInfo.value) return
  selectedUserId.value = undefined
  employeeDialogVisible.value = true
  await searchUsers()
}

const openLogoDialog = () => {
  logoForm.logo = enterpriseInfo.value?.logo || ''
  logoDialogVisible.value = true
}

const submitLogo = async () => {
  if (!enterpriseInfo.value) return

  logoSaving.value = true
  try {
    await updateEnterpriseLogo(enterpriseInfo.value.enterpriseId, logoForm.logo)
    logoDialogVisible.value = false
    await loadData()
  } finally {
    logoSaving.value = false
  }
}

const submitAddEmployee = async () => {
  if (!enterpriseInfo.value) return
  if (!selectedUserId.value) {
    ElMessage.warning('请选择用户')
    return
  }
  if (isExistingEmployee(selectedUserId.value)) {
    ElMessage.warning('该用户已在企业员工列表中')
    return
  }

  employeeSaving.value = true
  try {
    await addEnterpriseUser(enterpriseInfo.value.enterpriseId, selectedUserId.value)
    employeeDialogVisible.value = false
    await loadData()
  } finally {
    employeeSaving.value = false
  }
}

const handleRemoveEmployee = async (employee: EnterpriseEmployee) => {
  if (!enterpriseInfo.value) return
  const userId = getEmployeeId(employee)
  if (!userId) {
    ElMessage.warning('员工数据缺少用户ID，无法移除')
    return
  }

  await ElMessageBox.confirm('确定从企业移除该员工吗？', '移除确认', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })

  await removeEnterpriseUser(enterpriseInfo.value.enterpriseId, userId)
  await loadData()
}

onMounted(() => {
  loadData()
})
</script>

<style lang="scss" scoped>
.page-content {
  width: 100%;
}

.enterprise-head {
  display: flex;
  gap: 16px;
  align-items: center;
  padding-bottom: 24px;
  margin-bottom: 24px;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.enterprise-name {
  margin: 0 0 6px;
  font-size: 24px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.enterprise-code {
  margin: 0;
  color: var(--el-text-color-secondary);
}

.employee-section {
  margin-top: 24px;
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;

  h3 {
    margin: 0;
    color: var(--el-text-color-primary);
    font-size: 16px;
    font-weight: 600;
  }

  p {
    margin: 4px 0 0;
    color: var(--el-text-color-secondary);
    font-size: 13px;
  }
}

.user-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-width: 0;
  gap: 12px;

  span,
  small {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  small {
    flex: none;
    max-width: 220px;
    color: var(--el-text-color-secondary);
  }
}
</style>
