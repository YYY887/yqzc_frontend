<!-- 用户管理页面 -->
<!-- art-full-height 自动计算出页面剩余高度 -->
<!-- art-table-card 一个符合系统样式的 class，同时自动撑满剩余高度 -->
<!-- 更多 useTable 使用示例请移步至 功能示例 下面的高级表格示例或者查看官方文档 -->
<!-- useTable 文档：https://www.artd.pro/docs/zh/guide/hooks/use-table.html -->
<template>
  <div class="user-page art-full-height">
    <!-- 搜索栏 -->
    <UserSearch v-model="searchForm" @search="handleSearch" @reset="resetSearchParams"></UserSearch>

    <ElCard class="art-table-card">
      <!-- 表格头部 -->
      <ArtTableHeader v-model:columns="columnChecks" :loading="loading" @refresh="refreshData">
        <template #left>
          <ElSpace wrap>
            <ElButton @click="showDialog('add')" v-ripple>新增用户</ElButton>
          </ElSpace>
        </template>
      </ArtTableHeader>

      <!-- 表格 -->
      <ArtTable
        :loading="loading"
        :data="data"
        :columns="columns"
        :pagination="pagination"
        @selection-change="handleSelectionChange"
        @pagination:size-change="handleSizeChange"
        @pagination:current-change="handleCurrentChange"
      >
      </ArtTable>

      <!-- 用户弹窗 -->
      <UserDialog
        v-model:visible="dialogVisible"
        :type="dialogType"
        :user-data="currentUserData"
        @submit="handleDialogSubmit"
      />
    </ElCard>
  </div>
</template>

<script setup lang="ts">
  import ArtButtonTable from '@/components/core/forms/art-button-table/index.vue'
  import { useTable } from '@/hooks/core/useTable'
  import { fetchGetUserList, fetchUserRoles } from '@/api/system-manage'
  import UserSearch from './modules/user-search.vue'
  import UserDialog from './modules/user-dialog.vue'
  import { ElTag, ElMessageBox, ElImage } from 'element-plus'
  import { DialogType } from '@/types'
  import { resolveFileUrl } from '@/utils/file/url'

  defineOptions({ name: 'User' })

  type UserListItem = Api.SystemManage.UserListItem

  // 弹窗相关
  const dialogType = ref<DialogType>('add')
  const dialogVisible = ref(false)
  const currentUserData = ref<Partial<UserListItem>>({})

  // 选中行
  const selectedRows = ref<UserListItem[]>([])

  // 搜索表单
  const searchForm = ref({
    keyword: '',
    status: '' as number | ''
  })

  // 用户状态配置
  const USER_STATUS_CONFIG = {
    1: { type: 'success' as const, text: '正常' },
    0: { type: 'info' as const, text: '禁用' }
  } as const

  /**
   * 获取用户状态配置
   */
  const getUserStatusConfig = (status: number) => {
    return (
      USER_STATUS_CONFIG[status as keyof typeof USER_STATUS_CONFIG] || {
        type: 'info' as const,
        text: '未知'
      }
    )
  }

  const {
    columns,
    columnChecks,
    data,
    loading,
    pagination,
    getData,
    replaceSearchParams,
    resetSearchParams,
    handleSizeChange,
    handleCurrentChange,
    refreshData
  } = useTable({
    // 核心配置
    core: {
      apiFn: fetchGetUserList,
      apiParams: {
        current: 1,
        size: 20,
        ...searchForm.value
      },
      // 自定义分页字段映射，未设置时将使用全局配置 tableConfig.ts 中的 paginationKey
      // paginationKey: {
      //   current: 'pageNum',
      //   size: 'pageSize'
      // },
      columnsFactory: () => [
        { type: 'selection' }, // 勾选列
        { type: 'index', width: 60, label: '序号' }, // 序号
        {
          prop: 'userInfo',
          label: '用户名',
          width: 280,
          // visible: false, // 默认是否显示列
          formatter: (row) => {
            return h('div', { class: 'user flex-c' }, [
              row.avatar
                ? h(ElImage, {
                    class: 'size-9.5 rounded-md',
                    src: resolveFileUrl(row.avatar),
                    previewSrcList: [resolveFileUrl(row.avatar)],
                    // 图片预览是否插入至 body 元素上，用于解决表格内部图片预览样式异常
                    previewTeleported: true
                  })
                : h(
                    'div',
                    {
                      class:
                        'size-9.5 rounded-md flex-cc bg-gray-100 text-xs text-g-500 dark:bg-white/8'
                    },
                    '无'
                  ),
              h('div', { class: 'ml-2' }, [
                h('p', { class: 'user-name' }, row.realName || row.userName || row.username),
                h('p', { class: 'email' }, row.userEmail || row.email || '-')
              ])
            ])
          }
        },
        {
          prop: 'realName',
          label: '真实姓名',
          minWidth: 130,
          formatter: (row) => row.realName || row.nickName || '-'
        },
        {
          prop: 'roleNames',
          label: '身份',
          minWidth: 180,
          formatter: (row) => {
            const roleNames = getRoleNames(row)
            if (!roleNames.length) return '-'

            return h(
              'div',
              { class: 'role-tags' },
              roleNames.map((role) => h(ElTag, { size: 'small', type: 'info' }, () => role))
            )
          }
        },
        {
          prop: 'userGender',
          label: '性别',
          sortable: true,
          formatter: (row) => ({ 0: '未知', 1: '男', 2: '女' }[Number(row.gender)] || row.userGender || '-')
        },
        { prop: 'phone', label: '手机号', formatter: (row) => row.phone || row.userPhone || '-' },
        {
          prop: 'status',
          label: '状态',
          formatter: (row) => {
            const statusConfig = getUserStatusConfig(row.status)
            return h(ElTag, { type: statusConfig.type }, () => statusConfig.text)
          }
        },
        {
          prop: 'createTime',
          label: '创建日期',
          sortable: true
        },
        {
          prop: 'operation',
          label: '操作',
          width: 120,
          fixed: 'right', // 固定列
          formatter: (row) =>
            h('div', [
              h(ArtButtonTable, {
                type: 'edit',
                onClick: () => showDialog('edit', row)
              }),
              h(ArtButtonTable, {
                type: 'delete',
                onClick: () => deleteUser(row)
              })
            ])
        }
      ]
    },
    transform: {
      responseAdapter: (response) => ({
        records: response.list || [],
        total: response.total || 0,
        current: response.pageNum,
        size: response.pageSize
      }),
      dataTransformer: (records) =>
        records.map((item) => ({
          ...item,
          id: item.userId || item.id,
          userName: item.username || item.userName || item.realName || '',
          userEmail: item.email || item.userEmail || '',
          userPhone: item.phone || item.userPhone || '',
          roleNames: normalizeRoleNames(item),
          userGender: ({ 0: '未知', 1: '男', 2: '女' }[Number(item.gender)] || item.userGender || '-') as string
        }))
    },
    hooks: {
      onSuccess: (records) => {
        enrichUserRoles(records as UserListItem[])
      }
    }

  })

  const normalizeRoleNames = (row: UserListItem) => {
    const roles = (row as any).roleNames || row.userRoles || (row as any).roles || []
    if (Array.isArray(roles)) {
      return roles
        .map((role) => (typeof role === 'string' ? role : role?.roleName || role?.name || role?.roleCode))
        .filter(Boolean)
    }

    return roles ? [String(roles)] : []
  }

  const getRoleNames = (row: UserListItem) => normalizeRoleNames(row)

  const enrichUserRoles = async (records: UserListItem[]) => {
    await Promise.all(
      records.map(async (row) => {
        const userId = Number(row.userId || row.id || 0)
        if (!userId || getRoleNames(row).length) return

        try {
          const roles = await fetchUserRoles(userId)
          ;(row as any).roleNames = roles.map((role) => role.roleName || role.roleCode).filter(Boolean)
        } catch {
          ;(row as any).roleNames = []
        }
      })
    )
  }

  /**
   * 搜索处理
   * @param params 参数
   */
  const handleSearch = (params: Api.SystemManage.UserSearchParams) => {
    replaceSearchParams(params)
    getData()
  }

  /**
   * 显示用户弹窗
   */
  const showDialog = (type: DialogType, row?: UserListItem): void => {
    console.log('打开弹窗:', { type, row })
    dialogType.value = type
    currentUserData.value = row || {}
    nextTick(() => {
      dialogVisible.value = true
    })
  }

  /**
   * 删除用户
   */
  const deleteUser = (row: UserListItem): void => {
    console.log('删除用户:', row)
    ElMessageBox.confirm(`确定要注销该用户吗？`, '注销用户', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'error'
    }).then(() => {
      ElMessage.success('注销成功')
    })
  }

  /**
   * 处理弹窗提交事件
   */
  const handleDialogSubmit = async () => {
    try {
      dialogVisible.value = false
      currentUserData.value = {}
      await getData()
    } catch (error) {
      console.error('提交失败:', error)
    }
  }

  /**
   * 处理表格行选择变化
   */
  const handleSelectionChange = (selection: UserListItem[]): void => {
    selectedRows.value = selection
    console.log('选中行数据:', selectedRows.value)
  }
</script>

<style lang="scss" scoped>
  :deep(.role-tags) {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    align-items: center;
  }
</style>
