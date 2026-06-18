<!-- 权限管理页面 -->
<template>
  <div class="permission-page art-full-height">
    <ArtSearchBar
      v-model="searchForm"
      :items="searchItems"
      :show-expand="false"
      @reset="resetSearch"
      @search="loadRoles"
    />

    <ElCard class="art-table-card" v-loading="loading">
      <ArtTableHeader :loading="loading" @refresh="loadRoles">
        <template #left>
          <ElButton type="primary" @click="showDialog('add')" v-ripple>新增角色</ElButton>
        </template>
      </ArtTableHeader>

      <ElTable :data="filteredRoles" row-key="roleId" stripe>
        <ElTableColumn prop="roleId" label="角色ID" width="100" />
        <ElTableColumn prop="roleName" label="角色名称" min-width="140" />
        <ElTableColumn prop="roleCode" label="角色编码" min-width="140" />
        <ElTableColumn prop="description" label="角色描述" min-width="180" show-overflow-tooltip>
          <template #default="{ row }">{{ row.description || '-' }}</template>
        </ElTableColumn>
        <ElTableColumn prop="sortOrder" label="排序" width="90" />
        <ElTableColumn label="状态" width="100">
          <template #default="{ row }">
            <ElTag :type="row.status === 1 ? 'success' : 'info'">
              {{ row.status === 1 ? '正常' : '禁用' }}
            </ElTag>
          </template>
        </ElTableColumn>
        <ElTableColumn prop="createTime" label="创建时间" width="170">
          <template #default="{ row }">{{ row.createTime || '-' }}</template>
        </ElTableColumn>
        <ElTableColumn label="操作" width="170" fixed="right">
          <template #default="{ row }">
            <ElButton link type="primary" @click="showDialog('edit', row as RoleListItem)">
              编辑
            </ElButton>
            <ElButton link type="danger" @click="deleteRole(row as RoleListItem)">删除</ElButton>
          </template>
        </ElTableColumn>
      </ElTable>
    </ElCard>

    <RoleEditDialog
      v-model="dialogVisible"
      :dialog-type="dialogType"
      :role-data="currentRole"
      @success="loadRoles"
    />
  </div>
</template>

<script setup lang="ts">
  import { ElMessage, ElMessageBox } from 'element-plus'
  import { fetchDeleteRole, fetchGetRoleList } from '@/api/system-manage'
  import RoleEditDialog from './modules/role-edit-dialog.vue'

  defineOptions({ name: 'Role' })

  type RoleListItem = Api.SystemManage.RoleListItem

  const loading = ref(false)
  const roles = ref<RoleListItem[]>([])
  const dialogVisible = ref(false)
  const dialogType = ref<'add' | 'edit'>('add')
  const currentRole = ref<RoleListItem | undefined>()

  const searchForm = reactive({
    roleName: '',
    roleCode: '',
    status: undefined as number | undefined
  })

  const searchItems = computed(() => [
    {
      label: '角色名称',
      key: 'roleName',
      type: 'input',
      props: {
        clearable: true,
        placeholder: '请输入角色名称'
      }
    },
    {
      label: '角色编码',
      key: 'roleCode',
      type: 'input',
      props: {
        clearable: true,
        placeholder: '请输入角色编码'
      }
    },
    {
      label: '状态',
      key: 'status',
      type: 'select',
      props: {
        clearable: true,
        placeholder: '请选择状态',
        options: [
          { label: '正常', value: 1 },
          { label: '禁用', value: 0 }
        ]
      }
    }
  ])

  const filteredRoles = computed(() => {
    return roles.value.filter((role) => {
      const matchName = !searchForm.roleName || role.roleName.includes(searchForm.roleName)
      const matchCode = !searchForm.roleCode || role.roleCode.includes(searchForm.roleCode)
      const matchStatus = searchForm.status === undefined || role.status === searchForm.status
      return matchName && matchCode && matchStatus
    })
  })

  const loadRoles = async () => {
    loading.value = true
    try {
      roles.value = await fetchGetRoleList()
    } finally {
      loading.value = false
    }
  }

  const resetSearch = () => {
    Object.assign(searchForm, {
      roleName: '',
      roleCode: '',
      status: undefined
    })
    loadRoles()
  }

  const showDialog = (type: 'add' | 'edit', row?: RoleListItem) => {
    dialogType.value = type
    currentRole.value = row
    dialogVisible.value = true
  }

  const deleteRole = async (row: RoleListItem) => {
    await ElMessageBox.confirm(`确定删除角色“${row.roleName}”吗？此操作不可恢复。`, '删除确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })

    await fetchDeleteRole(row.roleId)
    ElMessage.success('删除成功')
    await loadRoles()
  }

  onMounted(loadRoles)
</script>

<style lang="scss" scoped>
  .permission-page {
    min-height: 100%;
  }
</style>
