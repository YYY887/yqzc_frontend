<template>
  <ElDialog
    v-model="dialogVisible"
    :title="dialogType === 'add' ? '添加用户' : '编辑用户'"
    width="640px"
    align-center
  >
    <ElForm ref="formRef" :model="formData" :rules="rules" label-width="88px" class="user-form">
      <template v-if="dialogType === 'add'">
        <ElFormItem label="用户名" prop="username">
          <ElInput v-model="formData.username" placeholder="请输入用户名" />
        </ElFormItem>
        <ElFormItem label="密码" prop="password">
          <ElInput v-model="formData.password" type="password" show-password placeholder="请输入密码" />
        </ElFormItem>
        <ElFormItem label="邮箱" prop="email">
          <ElInput v-model="formData.email" placeholder="请输入邮箱" />
        </ElFormItem>
        <ElFormItem label="手机号" prop="phone">
          <ElInput v-model="formData.phone" placeholder="请输入手机号" />
        </ElFormItem>
      </template>

      <template v-else>
        <div class="section-title">用户资料</div>

        <ElFormItem label="头像">
          <AttachmentImagePicker v-model="formData.avatar" />
        </ElFormItem>
        <ElFormItem label="用户名">
          <ElInput v-model="formData.username" disabled />
        </ElFormItem>
        <ElFormItem label="真实姓名">
          <ElInput v-model="formData.realName" placeholder="请输入真实姓名" />
        </ElFormItem>
        <ElFormItem label="邮箱">
          <ElInput v-model="formData.email" placeholder="请输入邮箱" />
        </ElFormItem>
        <ElFormItem label="手机号">
          <ElInput v-model="formData.phone" placeholder="请输入手机号" />
        </ElFormItem>
        <ElFormItem label="性别">
          <ElSelect v-model="formData.gender" class="w-full" placeholder="请选择性别">
            <ElOption label="未知" :value="0" />
            <ElOption label="男" :value="1" />
            <ElOption label="女" :value="2" />
          </ElSelect>
        </ElFormItem>
        <ElFormItem label="生日">
          <ElDatePicker
            v-model="formData.birthday"
            class="w-full"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="请选择生日"
          />
        </ElFormItem>
        <ElFormItem label="状态">
          <ElTag :type="formData.status === 1 ? 'success' : 'info'">
            {{ formData.status === 1 ? '正常' : '禁用' }}
          </ElTag>
        </ElFormItem>
      </template>

      <div v-if="dialogType === 'edit'" class="section-title role-title">角色配置</div>
      <ElFormItem v-if="dialogType === 'edit'" label="身份角色" prop="roleIds">
        <ElSelect v-model="formData.roleIds" multiple class="w-full" placeholder="请选择身份角色" v-loading="roleLoading">
          <ElOption v-for="role in roleList" :key="role.roleId" :value="role.roleId" :label="role.roleName" />
        </ElSelect>
      </ElFormItem>
    </ElForm>
    <template #footer><ElButton @click="dialogVisible = false">取消</ElButton><ElButton type="primary" :loading="saving" @click="handleSubmit">提交</ElButton></template>
  </ElDialog>
</template>

<script setup lang="ts">
  import type { FormInstance, FormRules } from 'element-plus'
  import { fetchRegister, fetchUpdateUserInfo } from '@/api/auth'
  import { fetchAssignUserRoles, fetchGetRoleList, fetchGetUserDetail, fetchUserRoles } from '@/api/system-manage'
  import { useUserStore } from '@/store/modules/user'
  import AttachmentImagePicker from '@/components/business/attachment-image-picker/index.vue'

  interface Props { visible: boolean; type: string; userData?: Partial<Api.SystemManage.UserListItem> }
  interface Emits { (e: 'update:visible', value: boolean): void; (e: 'submit'): void }

  const props = defineProps<Props>()
  const emit = defineEmits<Emits>()
  const userStore = useUserStore()
  const { getUserInfo } = storeToRefs(userStore)
  type RoleListItem = Api.SystemManage.RoleListItem

  const roleList = ref<RoleListItem[]>([])
  const roleLoading = ref(false)
  const saving = ref(false)
  const formRef = ref<FormInstance>()
  const getUserId = () => Number(props.userData?.id || (props.userData as any)?.userId || 0)

  const dialogVisible = computed({ get: () => props.visible, set: (value) => emit('update:visible', value) })
  const dialogType = computed(() => props.type)
  const normalizeName = (name?: string) => String(name || '').trim().toLowerCase()
  const isCurrentUser = computed(() => {
    const currentId = Number(getUserInfo.value.userId || 0)
    const currentName = normalizeName(getUserInfo.value.username || getUserInfo.value.userName)
    const editingName = normalizeName(formData.username)

    return Boolean((currentId && getUserId() === currentId) || (currentName && editingName === currentName))
  })
  const formData = reactive({
    username: '',
    password: '',
    realName: '',
    email: '',
    phone: '',
    gender: 0,
    avatar: '',
    birthday: '',
    status: 1,
    roleIds: [] as number[]
  })

  const rules: FormRules = {
    username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
    password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
    email: [{ required: true, message: '请输入邮箱', trigger: 'blur' }],
    roleIds: [{ required: true, message: '请选择身份角色', trigger: 'change' }]
  }

  const loadRoles = async () => { roleLoading.value = true; try { roleList.value = await fetchGetRoleList() } finally { roleLoading.value = false } }

  const initFormData = async () => {
    const row = props.userData
    Object.assign(formData, {
      username: row?.username || row?.userName || '',
      password: '',
      realName: row?.realName || '',
      email: row?.email || row?.userEmail || '',
      phone: row?.phone || row?.userPhone || '',
      gender: Number(row?.gender || 0),
      avatar: row?.avatar || '',
      birthday: row?.birthday ? String(row.birthday).slice(0, 10) : '',
      status: row?.status ?? 1,
      roleIds: []
    })
    const userId = getUserId()
    if (props.type === 'edit' && userId) {
      const [detail] = await Promise.all([fetchGetUserDetail(userId), loadRoles()])
      Object.assign(formData, {
        username: detail.username || detail.userName || formData.username,
        realName: detail.realName || '',
        email: detail.email || detail.userEmail || '',
        phone: detail.phone || detail.userPhone || '',
        gender: Number(detail.gender || 0),
        avatar: detail.avatar || '',
        birthday: detail.birthday ? String(detail.birthday).slice(0, 10) : '',
        status: detail.status ?? 1
      })
      const roles = await fetchUserRoles(userId)
      formData.roleIds = roles.map((role) => role.roleId)
    }
  }

  watch(() => [props.visible, props.type, props.userData], async ([visible]) => { if (visible) { await initFormData(); nextTick(() => formRef.value?.clearValidate()) } }, { immediate: true })

  const handleSubmit = async () => {
    if (!formRef.value) return
    await formRef.value.validate()
    saving.value = true
    try {
      const userId = getUserId()
      if (props.type === 'add') {
        await fetchRegister({
          username: formData.username,
          password: formData.password,
          email: formData.email,
          phone: formData.phone
        } as Api.Auth.RegisterParams)
      }
      if (props.type === 'edit' && userId) {
        if (isCurrentUser.value) {
          const updated = await fetchUpdateUserInfo({
            realName: formData.realName,
            gender: formData.gender,
            avatar: formData.avatar,
            email: formData.email,
            phone: formData.phone,
            birthday: formData.birthday
          })
          userStore.setUserInfo(updated)
        }
        await fetchAssignUserRoles(userId, formData.roleIds)
        if (!isCurrentUser.value) {
          ElMessage.warning('后端未提供管理员更新用户资料接口，本次仅保存角色配置')
        }
      }
      ElMessage.success(dialogType.value === 'add' ? '添加成功' : '更新成功')
      dialogVisible.value = false
      emit('submit')
    } finally { saving.value = false }
  }
</script>

<style scoped lang="scss">
  .user-avatar {
    width: 56px;
    height: 56px;
    overflow: hidden;
    border-radius: 8px;
  }

  .user-form {
    max-height: min(68vh, 720px);
    padding-right: 8px;
    overflow-y: auto;
  }

  .section-title {
    margin: 0 0 16px;
    color: var(--el-text-color-primary);
    font-size: 15px;
    font-weight: 600;
  }

  .role-title {
    padding-top: 18px;
    margin-top: 18px;
    border-top: 1px solid var(--el-border-color-lighter);
  }

  .avatar-box {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 56px;
    height: 56px;
    overflow: hidden;
    color: var(--el-text-color-secondary);
    background: var(--el-bg-color);
    border: 1px solid var(--el-border-color-lighter);
    border-radius: 8px;
  }
</style>
