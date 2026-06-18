<!-- 企业列表页面 -->
<template>
  <div class="h-full p-5">
    <div class="page-content">
      <ElCard shadow="never" class="mb-4">
        <ElForm :inline="true" :model="searchForm" class="search-form">
          <ElFormItem label="关键词">
            <ElInput
              v-model="searchForm.keyword"
              placeholder="企业名称 / 信用代码"
              clearable
              style="width: 220px"
              @keyup.enter="handleSearch"
            />
          </ElFormItem>
          <ElFormItem label="所属行业">
            <ElInput
              v-model="searchForm.industry"
              placeholder="请输入行业"
              clearable
              style="width: 180px"
              @keyup.enter="handleSearch"
            />
          </ElFormItem>
          <ElFormItem label="认证状态">
            <ElSelect
              v-model="searchForm.status"
              placeholder="请选择状态"
              clearable
              style="width: 150px"
            >
              <ElOption label="待审核" :value="0" />
              <ElOption label="已认证" :value="1" />
              <ElOption label="审核失败" :value="2" />
              <ElOption label="已禁用" :value="3" />
            </ElSelect>
          </ElFormItem>
          <ElFormItem>
            <ElButton type="primary" @click="handleSearch">搜索</ElButton>
            <ElButton @click="handleReset">重置</ElButton>
          </ElFormItem>
        </ElForm>
      </ElCard>

      <ElCard shadow="never">
        <template #header>
          <div class="flex justify-between items-center">
            <span class="font-semibold">企业列表</span>
            <ElButton type="primary" @click="handleAdd">新增企业</ElButton>
          </div>
        </template>

        <ElTable :data="tableData" stripe v-loading="loading" row-key="enterpriseId">
          <ElTableColumn label="Logo" width="80">
            <template #default="{ row }">
              <ElAvatar :size="40" :src="resolveFileUrl(row.logo)">
                {{ getNameInitial(row.enterpriseName) }}
              </ElAvatar>
            </template>
          </ElTableColumn>
          <ElTableColumn prop="enterpriseName" label="企业名称" min-width="170" show-overflow-tooltip />
          <ElTableColumn prop="creditCode" label="统一社会信用代码" min-width="180" show-overflow-tooltip>
            <template #default="{ row }">{{ row.creditCode || '-' }}</template>
          </ElTableColumn>
          <ElTableColumn prop="legalPerson" label="法人代表" width="120">
            <template #default="{ row }">{{ row.legalPerson || '-' }}</template>
          </ElTableColumn>
          <ElTableColumn prop="industry" label="所属行业" min-width="120">
            <template #default="{ row }">{{ row.industry || '-' }}</template>
          </ElTableColumn>
          <ElTableColumn prop="contactPhone" label="联系电话" width="130">
            <template #default="{ row }">{{ row.contactPhone || '-' }}</template>
          </ElTableColumn>
          <ElTableColumn prop="email" label="企业邮箱" min-width="170" show-overflow-tooltip>
            <template #default="{ row }">{{ row.email || '-' }}</template>
          </ElTableColumn>
          <ElTableColumn label="认证状态" width="110">
            <template #default="{ row }">
              <ElTag :type="getStatusTag(row.status)">
                {{ getStatusLabel(row.status) }}
              </ElTag>
            </template>
          </ElTableColumn>
          <ElTableColumn prop="createTime" label="创建时间" width="170">
            <template #default="{ row }">{{ formatDateTime(row.createTime) }}</template>
          </ElTableColumn>
          <ElTableColumn label="操作" width="200" fixed="right">
            <template #default="{ row }">
              <ElButton link type="primary" @click="handleView(row as EnterpriseInfo)">查看</ElButton>
              <ElButton link type="primary" @click="handleEdit(row as EnterpriseInfo)">编辑</ElButton>
              <ElButton
                v-if="row.status === 0"
                link
                type="warning"
                @click="handleAudit(row as EnterpriseInfo)"
              >
                审核
              </ElButton>
              <ElButton link type="danger" @click="handleDelete(row as EnterpriseInfo)">删除</ElButton>
            </template>
          </ElTableColumn>
        </ElTable>

        <div class="mt-4 flex justify-end">
          <ElPagination
            v-model:current-page="pagination.page"
            v-model:page-size="pagination.size"
            :total="pagination.total"
            :page-sizes="[10, 20, 50, 100]"
            layout="total, sizes, prev, pager, next, jumper"
            @size-change="handleSizeChange"
            @current-change="handlePageChange"
          />
        </div>
      </ElCard>
    </div>

    <TenantDialog ref="tenantDialogRef" @success="loadData" />

    <ElDialog v-model="auditVisible" title="企业审核" width="520px" align-center>
      <ElForm :model="auditForm" label-width="90px">
        <ElFormItem label="企业名称">
          <ElInput :model-value="currentAuditRow?.enterpriseName || ''" disabled />
        </ElFormItem>
        <ElFormItem label="审核结果" required>
          <ElRadioGroup v-model="auditForm.status">
            <ElRadio :value="1">通过认证</ElRadio>
            <ElRadio :value="2">审核失败</ElRadio>
          </ElRadioGroup>
        </ElFormItem>
        <ElFormItem label="审核备注">
          <ElInput
            v-model="auditForm.auditRemark"
            type="textarea"
            :rows="4"
            placeholder="请输入审核备注"
          />
        </ElFormItem>
      </ElForm>
      <template #footer>
        <ElButton @click="auditVisible = false">取消</ElButton>
        <ElButton type="primary" :loading="auditLoading" @click="submitAudit">提交</ElButton>
      </template>
    </ElDialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useRouter } from 'vue-router'
import { auditTenant, deleteTenant, fetchTenantList } from '@/api/tenant'
import { resolveFileUrl } from '@/utils/file/url'
import type { EnterpriseInfo, EnterpriseListParams, EnterpriseStatus } from '@/types/tenant'
import TenantDialog from './modules/tenant-dialog.vue'

defineOptions({ name: 'TenantList' })

const router = useRouter()
const tenantDialogRef = ref<InstanceType<typeof TenantDialog>>()

const searchForm = ref<EnterpriseListParams>({
  keyword: '',
  industry: '',
  status: ''
})

const tableData = ref<EnterpriseInfo[]>([])
const loading = ref(false)
const auditVisible = ref(false)
const auditLoading = ref(false)
const currentAuditRow = ref<EnterpriseInfo>()
const auditForm = ref({
  status: 1 as 1 | 2,
  auditRemark: ''
})

const pagination = ref({
  page: 1,
  size: 10,
  total: 0
})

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
const formatDateTime = (time?: string) => time || '-'

const buildParams = (): EnterpriseListParams => ({
  keyword: searchForm.value.keyword || undefined,
  industry: searchForm.value.industry || undefined,
  status: searchForm.value.status === '' ? undefined : searchForm.value.status,
  page: pagination.value.page,
  size: pagination.value.size
})

const loadData = async () => {
  loading.value = true
  try {
    const data = await fetchTenantList(buildParams())
    tableData.value = data.list || []
    pagination.value.total = data.total || 0
  } catch {
    ElMessage.error('企业列表加载失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  pagination.value.page = 1
  loadData()
}

const handleReset = () => {
  searchForm.value = {
    keyword: '',
    industry: '',
    status: ''
  }
  handleSearch()
}

const handleAdd = () => {
  tenantDialogRef.value?.open()
}

const handleView = (row: EnterpriseInfo) => {
  router.push(`/management/tenant/detail/${row.enterpriseId}`)
}

const handleEdit = (row: EnterpriseInfo) => {
  tenantDialogRef.value?.openEdit(row)
}

const handleDelete = async (row: EnterpriseInfo) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除企业“${row.enterpriseName}”吗？此操作不可恢复。`,
      '删除确认',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )

    await deleteTenant(row.enterpriseId)
    ElMessage.success('删除成功')
    loadData()
  } catch {}
}

const handleAudit = (row: EnterpriseInfo) => {
  currentAuditRow.value = row
  auditForm.value = {
    status: 1,
    auditRemark: ''
  }
  auditVisible.value = true
}

const submitAudit = async () => {
  if (!currentAuditRow.value) return

  auditLoading.value = true
  try {
    await auditTenant(currentAuditRow.value.enterpriseId, auditForm.value)
    auditVisible.value = false
    await loadData()
  } finally {
    auditLoading.value = false
  }
}

const handleSizeChange = () => {
  pagination.value.page = 1
  loadData()
}

const handlePageChange = () => {
  loadData()
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.page-content {
  width: 100%;
}

.search-form {
  margin-bottom: -18px;
}
</style>
