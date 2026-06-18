<!-- 个人中心页面 -->
<template>
  <div class="profile-page art-full-height">
    <ElCard class="art-table-card" v-loading="loading">
      <ArtTableHeader :loading="loading" @refresh="loadUserInfo">
        <template #left>
          <span class="page-title">个人中心</span>
        </template>
        <template #right>
          <ElButton type="primary" :loading="saving" @click="saveProfile" v-ripple>
            保存信息
          </ElButton>
        </template>
      </ArtTableHeader>

      <div class="profile-layout">
        <div class="profile-summary">
          <ElAvatar :size="84" :src="resolveFileUrl(form.avatar)">{{ nameInitial }}</ElAvatar>
          <div>
            <h2>{{ displayName }}</h2>
            <p>{{ userInfo.username || userInfo.userName || '-' }}</p>
          </div>
        </div>

        <ElForm :model="form" label-width="96px" class="profile-form">
          <ElFormItem label="头像">
            <AttachmentImagePicker v-model="form.avatar" />
          </ElFormItem>
          <ElFormItem label="真实姓名">
            <ElInput v-model="form.realName" placeholder="请输入真实姓名" />
          </ElFormItem>
          <ElFormItem label="性别">
            <ElSelect v-model="form.gender" class="w-full" placeholder="请选择性别">
              <ElOption label="未知" :value="0" />
              <ElOption label="男" :value="1" />
              <ElOption label="女" :value="2" />
            </ElSelect>
          </ElFormItem>
          <ElFormItem label="邮箱">
            <ElInput v-model="form.email" placeholder="请输入邮箱" />
          </ElFormItem>
          <ElFormItem label="手机号">
            <ElInput v-model="form.phone" placeholder="请输入手机号" />
          </ElFormItem>
          <ElFormItem label="生日">
            <ElDatePicker
              v-model="form.birthday"
              class="w-full"
              type="date"
              value-format="YYYY-MM-DD"
              placeholder="请选择生日"
            />
          </ElFormItem>
        </ElForm>

        <ElDescriptions :column="2" border>
          <ElDescriptionsItem label="用户ID">{{ userInfo.userId || '-' }}</ElDescriptionsItem>
          <ElDescriptionsItem label="用户名">
            {{ userInfo.username || userInfo.userName || '-' }}
          </ElDescriptionsItem>
          <ElDescriptionsItem label="状态">
            <ElTag :type="userInfo.status === 1 ? 'success' : 'info'">
              {{ userInfo.status === 1 ? '正常' : '禁用' }}
            </ElTag>
          </ElDescriptionsItem>
          <ElDescriptionsItem label="角色">{{ rolesText }}</ElDescriptionsItem>
          <ElDescriptionsItem label="创建时间" :span="2">
            {{ userInfo.createTime || '-' }}
          </ElDescriptionsItem>
        </ElDescriptions>
      </div>
    </ElCard>
  </div>
</template>

<script setup lang="ts">
  import { ElMessage } from 'element-plus'
  import { fetchGetUserInfo, fetchUpdateUserInfo } from '@/api/auth'
  import AttachmentImagePicker from '@/components/business/attachment-image-picker/index.vue'
  import { useUserStore } from '@/store/modules/user'
  import { resolveFileUrl } from '@/utils/file/url'

  defineOptions({ name: 'UserCenter' })

  const userStore = useUserStore()
  const loading = ref(false)
  const saving = ref(false)
  const userInfo = computed(() => userStore.getUserInfo)

  const form = reactive({
    realName: '',
    gender: 0,
    avatar: '',
    email: '',
    phone: '',
    birthday: ''
  })

  const displayName = computed(() => form.realName || userInfo.value.userName || userInfo.value.username || '当前用户')
  const nameInitial = computed(() => displayName.value.trim().charAt(0) || '用')
  const rolesText = computed(() => userInfo.value.roles?.join(' / ') || '-')

  const normalizeBirthday = (birthday?: string) => {
    if (!birthday) return ''
    return String(birthday).slice(0, 10)
  }

  const syncForm = () => {
    Object.assign(form, {
      realName: userInfo.value.realName || '',
      gender: Number(userInfo.value.gender || 0),
      avatar: userInfo.value.avatar || '',
      email: userInfo.value.email || '',
      phone: userInfo.value.phone || '',
      birthday: normalizeBirthday(userInfo.value.birthday)
    })
  }

  const loadUserInfo = async () => {
    loading.value = true
    try {
      const data = await fetchGetUserInfo()
      userStore.setUserInfo(data)
      syncForm()
    } finally {
      loading.value = false
    }
  }

  const saveProfile = async () => {
    saving.value = true
    try {
      const data = await fetchUpdateUserInfo({
        realName: form.realName,
        gender: form.gender,
        avatar: form.avatar,
        email: form.email,
        phone: form.phone,
        birthday: form.birthday
      })

      userStore.setUserInfo(data)
      syncForm()
      ElMessage.success('个人信息已更新')
    } finally {
      saving.value = false
    }
  }

  onMounted(() => {
    syncForm()
    loadUserInfo()
  })
</script>

<style lang="scss" scoped>
  .profile-page {
    min-height: 100%;
  }

  .page-title {
    color: var(--el-text-color-primary);
    font-weight: 600;
  }

  .profile-layout {
    max-width: 980px;
  }

  .profile-summary {
    display: flex;
    align-items: center;
    gap: 18px;
    margin-bottom: 24px;

    h2 {
      margin: 0 0 6px;
      color: var(--el-text-color-primary);
      font-size: 22px;
      font-weight: 600;
    }

    p {
      margin: 0;
      color: var(--el-text-color-secondary);
    }
  }

  .profile-form {
    margin-bottom: 24px;
  }
</style>
