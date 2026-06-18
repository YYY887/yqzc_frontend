<template>
  <ElDialog
    v-model="visible"
    :title="dialogType === 'add' ? '新增角色' : '编辑角色'"
    width="720px"
    align-center
    @close="handleClose"
  >
    <ElForm ref="formRef" :model="form" :rules="rules" label-width="100px">
      <ElFormItem label="角色名称" prop="roleName">
        <ElInput v-model="form.roleName" placeholder="请输入角色名称" />
      </ElFormItem>
      <ElFormItem label="角色编码" prop="roleCode">
        <ElInput v-model="form.roleCode" placeholder="请输入角色编码" />
      </ElFormItem>
      <ElFormItem label="排序" prop="sortOrder">
        <ElInputNumber v-model="form.sortOrder" :min="0" class="w-full" />
      </ElFormItem>
      <ElFormItem label="描述" prop="description">
        <ElInput v-model="form.description" type="textarea" :rows="3" placeholder="请输入角色描述" />
      </ElFormItem>
      <ElFormItem label="权限配置" prop="permissionIds">
        <div class="permission-tree-box" v-loading="treeLoading">
          <ElTree
            ref="treeRef"
            :data="permissionTree"
            show-checkbox
            node-key="permissionId"
            default-expand-all
            :props="treeProps"
            @check="syncCheckedPermissions"
          />
          <ElEmpty
            v-if="!treeLoading && permissionTree.length === 0"
            description="暂无权限数据"
            :image-size="72"
          />
        </div>
      </ElFormItem>
    </ElForm>
    <template #footer>
      <ElButton @click="handleClose">取消</ElButton>
      <ElButton type="primary" :loading="loading" @click="handleSubmit">提交</ElButton>
    </template>
  </ElDialog>
</template>

<script setup lang="ts">
  import type { FormInstance, FormRules } from 'element-plus'
  import {
    fetchCreateRole,
    fetchGetRoleDetail,
    fetchPermissionTree,
    fetchUpdateRole
  } from '@/api/system-manage'

  type RoleListItem = Api.SystemManage.RoleListItem
  type RoleForm = Api.SystemManage.RoleForm
  type PermissionTreeItem = Api.SystemManage.PermissionTreeItem

  interface Props {
    modelValue: boolean
    dialogType: 'add' | 'edit'
    roleData?: RoleListItem
  }

  interface Emits {
    (e: 'update:modelValue', value: boolean): void
    (e: 'success'): void
  }

  const props = withDefaults(defineProps<Props>(), {
    modelValue: false,
    dialogType: 'add',
    roleData: undefined
  })

  const emit = defineEmits<Emits>()
  const formRef = ref<FormInstance>()
  const treeRef = ref()
  const loading = ref(false)
  const treeLoading = ref(false)
  const permissionTree = ref<PermissionTreeItem[]>([])

  const visible = computed({
    get: () => props.modelValue,
    set: (value) => emit('update:modelValue', value)
  })

  const rules = reactive<FormRules>({
    roleName: [
      { required: true, message: '请输入角色名称', trigger: 'blur' },
      { min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur' }
    ],
    roleCode: [
      { required: true, message: '请输入角色编码', trigger: 'blur' },
      { min: 2, max: 50, message: '长度在 2 到 50 个字符', trigger: 'blur' }
    ]
  })

  const form = reactive<RoleForm>({
    roleName: '',
    roleCode: '',
    description: '',
    sortOrder: 0,
    permissionIds: []
  })

  const treeProps = {
    children: 'children',
    label: 'permissionName'
  }

  watch(
    () => props.modelValue,
    (opened) => {
      if (opened) initForm()
    }
  )

  const initForm = async () => {
    const role = props.roleData
    const detail =
      props.dialogType === 'edit' && role ? await fetchGetRoleDetail(role.roleId) : undefined

    Object.assign(form, {
      roleName: detail?.roleName || role?.roleName || '',
      roleCode: detail?.roleCode || role?.roleCode || '',
      description: detail?.description || role?.description || '',
      sortOrder: detail?.sortOrder || role?.sortOrder || 0,
      permissionIds: detail?.permissionIds || role?.permissionIds || []
    })

    await initPermissionTree()
  }

  const handleClose = () => {
    visible.value = false
    formRef.value?.clearValidate()
    treeRef.value?.setCheckedKeys([])
  }

  const initPermissionTree = async () => {
    treeLoading.value = true
    try {
      permissionTree.value = await fetchPermissionTree()
      await nextTick()
      treeRef.value?.setCheckedKeys(form.permissionIds || [])
    } finally {
      treeLoading.value = false
    }
  }

  const syncCheckedPermissions = () => {
    const checkedKeys = treeRef.value?.getCheckedKeys(false) || []
    const halfCheckedKeys = treeRef.value?.getHalfCheckedKeys() || []
    form.permissionIds = [...checkedKeys, ...halfCheckedKeys].map(Number)
  }

  const handleSubmit = async () => {
    if (!formRef.value) return

    try {
      await formRef.value.validate()
      loading.value = true
      syncCheckedPermissions()

      if (props.dialogType === 'edit' && props.roleData) {
        await fetchUpdateRole(props.roleData.roleId, form)
      } else {
        await fetchCreateRole(form)
      }

      ElMessage.success(props.dialogType === 'add' ? '新增成功' : '修改成功')
      emit('success')
      handleClose()
    } finally {
      loading.value = false
    }
  }
</script>

<style lang="scss" scoped>
  .permission-tree-box {
    width: 100%;
    min-height: 220px;
    max-height: 360px;
    overflow: auto;
    padding: 12px 14px;
    border: 1px solid rgb(17 24 39 / 8%);
    border-radius: 10px;
    background: rgb(255 255 255 / 68%);
    backdrop-filter: blur(16px);
  }

  :deep(.el-tree) {
    background: transparent;
  }

  :deep(.el-tree-node__content) {
    height: 34px;
    border-radius: 7px;
  }

  :deep(.el-tree-node__content:hover) {
    background: rgb(17 24 39 / 5%);
  }

  :global(html.dark) {
    .permission-tree-box {
      border-color: rgb(255 255 255 / 12%);
      background: rgb(255 255 255 / 5%);
    }

    :deep(.el-tree-node__content:hover) {
      background: rgb(255 255 255 / 7%);
    }
  }
</style>
