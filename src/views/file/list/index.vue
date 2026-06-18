<!-- 文件管理页面 -->
<template>
  <div class="file-page art-full-height">
    <ArtSearchBar
      v-model="searchForm"
      :items="searchItems"
      :show-expand="false"
      @reset="handleReset"
      @search="handleSearch"
    />

    <ElCard class="art-table-card" v-loading="loading">
      <ArtTableHeader :loading="loading" @refresh="loadData">
        <template #left>
          <ElSpace wrap>
            <ElUpload
              :auto-upload="false"
              :show-file-list="false"
              multiple
              @change="handleUploadChange"
            >
              <ElButton v-ripple>上传文件</ElButton>
            </ElUpload>
            <ElButton @click="createFolder" v-ripple>创建文件夹</ElButton>
          </ElSpace>
        </template>
        <template #right>
          <ElRadioGroup v-model="viewMode">
            <ElRadioButton value="table">列表</ElRadioButton>
            <ElRadioButton value="grid">块状</ElRadioButton>
          </ElRadioGroup>
        </template>
      </ArtTableHeader>

      <div class="folder-bar">
        <ElBreadcrumb separator="/">
          <ElBreadcrumbItem>
            <span class="breadcrumb-link" @click="openFolder(0)">全部文件</span>
          </ElBreadcrumbItem>
          <ElBreadcrumbItem v-for="folder in breadcrumbs" :key="folder.id">
            <span class="breadcrumb-link" @click="openFolder(folder.id)">{{ folder.name }}</span>
          </ElBreadcrumbItem>
        </ElBreadcrumb>
      </div>

      <div v-if="folders.length && viewMode === 'table'" class="folder-list">
        <button
          v-for="folder in folders"
          :key="folder.id"
          class="folder-row"
          type="button"
          @click="openFolder(folder.id)"
          @dragover.prevent
          @drop.prevent.stop="handleDropToFolder(folder, $event)"
          @contextmenu.prevent="openFolderMenu(folder, $event)"
        >
          <ArtSvgIcon icon="solar:folder-bold-duotone" />
          <span>{{ folder.name }}</span>
        </button>
      </div>

      <ElTable v-if="viewMode === 'table'" :data="tableData" row-key="fileId" stripe>
        <ElTableColumn label="预览" width="92">
          <template #default="{ row }">
            <ElImage
              v-if="isImage(row as UploadedFile)"
              :src="resolveFileUrl(row.fileUrl as string)"
              :preview-src-list="[resolveFileUrl(row.fileUrl as string)]"
              preview-teleported
              fit="cover"
              class="file-cover"
              @error="markImageError(row.fileId as string)"
            />
            <div v-else class="file-cover file-type">{{ row.extension || 'FILE' }}</div>
          </template>
        </ElTableColumn>
        <ElTableColumn prop="originalName" label="原始名称" min-width="220" show-overflow-tooltip />
        <ElTableColumn prop="fileName" label="文件名" min-width="200" show-overflow-tooltip />
        <ElTableColumn prop="fileType" label="类型" width="110">
          <template #default="{ row }">{{ row.fileType || '-' }}</template>
        </ElTableColumn>
        <ElTableColumn prop="fileSize" label="大小" width="110">
          <template #default="{ row }">{{ formatSize(row.fileSize) }}</template>
        </ElTableColumn>
        <ElTableColumn prop="createTime" label="上传时间" width="180">
          <template #default="{ row }">{{ row.createTime || '-' }}</template>
        </ElTableColumn>
        <ElTableColumn label="操作" width="300" fixed="right">
          <template #default="{ row }">
            <div class="table-actions">
              <ElButton link type="primary" @click="previewFile(row as UploadedFile)">预览</ElButton>
              <ElButton link type="primary" @click="renameFile(row as UploadedFile)">重命名</ElButton>
              <ElButton link type="primary" @click="openMoveDialog(row as UploadedFile)">移动</ElButton>
              <ElButton link type="primary" @click="copyUrl(row.fileUrl)">复制链接</ElButton>
              <ElButton link type="danger" @click="handleDelete(row.fileId)">删除</ElButton>
            </div>
          </template>
        </ElTableColumn>
      </ElTable>

      <div v-else class="file-grid">
        <div
          v-for="folder in folders"
          :key="folder.id"
          class="asset-card"
          @click="openFolder(folder.id)"
          @dragover.prevent
          @drop.prevent.stop="handleDropToFolder(folder, $event)"
          @contextmenu.prevent="openFolderMenu(folder, $event)"
        >
          <div class="asset-thumb folder-thumb">
            <ArtSvgIcon icon="solar:folder-bold-duotone" class="folder-icon" />
          </div>
          <div class="asset-name" :title="folder.name">{{ folder.name }}</div>
          <div class="asset-sub">目录</div>
        </div>

        <div
          v-for="file in tableData"
          :key="file.fileId"
          class="asset-card"
          :class="{ dragging: draggingFile?.fileId === file.fileId }"
          draggable="true"
          @dragstart="handleFileDragStart(file, $event)"
          @dragend="handleFileDragEnd"
          @dblclick="previewFile(file)"
          @contextmenu.prevent="openFileMenu(file, $event)"
        >
          <div class="asset-thumb">
            <ElImage
              v-if="isImage(file)"
              :src="resolveFileUrl(file.fileUrl)"
              :preview-src-list="[resolveFileUrl(file.fileUrl)]"
              preview-teleported
              fit="cover"
              @error="markImageError(file.fileId)"
            />
            <span v-else>{{ file.extension || 'FILE' }}</span>
          </div>
          <div class="asset-name" :title="file.originalName || file.fileName">
            {{ file.originalName || file.fileName }}
          </div>
          <div class="asset-sub">{{ formatSize(file.fileSize) }} · {{ file.createTime || '-' }}</div>
        </div>
      </div>

      <ElEmpty v-if="!loading && !tableData.length && !folders.length && viewMode === 'grid'" description="暂无文件" />

      <ArtMenuRight
        ref="menuRef"
        :menu-items="contextMenuItems"
        :menu-width="180"
        @select="handleContextSelect"
      />

      <ElDialog
        v-model="previewVisible"
        :title="previewTitle"
        width="82vw"
        top="5vh"
        class="file-preview-dialog"
      >
        <div class="preview-body" v-loading="previewLoading">
          <ElImage
            v-if="previewMode === 'image'"
            :src="previewUrl"
            :preview-src-list="[previewUrl]"
            preview-teleported
            fit="contain"
            class="preview-image"
          />
          <iframe
            v-else-if="previewMode === 'pdf' || previewMode === 'office'"
            :src="previewFrameUrl"
            class="preview-frame"
          />
          <pre v-else-if="previewMode === 'text'" class="preview-text">{{ previewText }}</pre>
          <ElEmpty v-else description="该文件类型暂不支持在线预览">
            <ElButton type="primary" @click="copyUrl(previewFileUrl)">复制链接</ElButton>
          </ElEmpty>
        </div>
      </ElDialog>

      <ElDialog v-model="moveVisible" title="移动到文件夹" width="420px" align-center>
        <ElForm label-width="88px">
          <ElFormItem label="文件">
            <ElInput :model-value="movingFile?.originalName || movingFile?.fileName || ''" disabled />
          </ElFormItem>
          <ElFormItem label="目标目录">
            <ElSelect v-model="moveTargetId" class="w-full" filterable placeholder="请选择目标目录">
              <ElOption label="全部文件" :value="0" />
              <ElOption
                v-for="folder in folderOptions"
                :key="folder.id"
                :label="folder.label"
                :value="folder.id"
              />
            </ElSelect>
          </ElFormItem>
        </ElForm>
        <template #footer>
          <ElButton @click="moveVisible = false">取消</ElButton>
          <ElButton type="primary" :loading="moveLoading" @click="submitMoveFile">确定</ElButton>
        </template>
      </ElDialog>

      <div class="pagination">
        <ElPagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.size"
          :total="pagination.total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="loadData"
          @current-change="loadData"
        />
      </div>
    </ElCard>
  </div>
</template>

<script setup lang="ts">
  import { ElMessage, ElMessageBox } from 'element-plus'
  import type { UploadFile } from 'element-plus'
  import {
    createDirectory,
    deleteDirectory,
    deleteFile,
    fetchDirectoryTree,
    fetchFileList,
    moveFile,
    renameFile as updateFileName,
    renameDirectory,
    uploadFiles,
    type FileDirectory,
    type UploadedFile
  } from '@/api/file'
  import ArtMenuRight, {
    type MenuItemType
  } from '@/components/core/others/art-menu-right/index.vue'
  import { resolveFileUrl } from '@/utils/file/url'

  defineOptions({ name: 'FileList' })

  interface FolderItem {
    id: number
    name: string
    parentId: number
    path?: string
    children?: FolderItem[]
  }

  type ContextTarget = { type: 'file'; file: UploadedFile } | { type: 'folder'; folder: FolderItem }
  type PreviewMode = 'image' | 'pdf' | 'office' | 'text' | 'unknown'

  const FILE_VIEW_MODE_KEY = 'yunqi:file-view-mode'
  const loading = ref(false)
  const savedViewMode = localStorage.getItem(FILE_VIEW_MODE_KEY)
  const viewMode = ref<'table' | 'grid'>(savedViewMode === 'grid' ? 'grid' : 'table')
  const tableData = ref<UploadedFile[]>([])
  const directoryTree = ref<FolderItem[]>([])
  const allFolders = ref<FolderItem[]>([])
  const currentFolderId = ref(0)
  const menuRef = ref<InstanceType<typeof ArtMenuRight>>()
  const contextTarget = ref<ContextTarget>()
  const brokenImages = ref<Set<string>>(new Set())
  const uploadTimer = ref<ReturnType<typeof setTimeout>>()
  const uploadQueue = ref<File[]>([])
  const draggingFile = ref<UploadedFile>()
  const movedFileIdsByDirectory = ref<Record<number, string[]>>({})
  const movingFile = ref<UploadedFile>()
  const moveVisible = ref(false)
  const moveLoading = ref(false)
  const moveTargetId = ref(0)
  const previewVisible = ref(false)
  const previewLoading = ref(false)
  const previewMode = ref<PreviewMode>('unknown')
  const previewTitle = ref('')
  const previewUrl = ref('')
  const previewText = ref('')

  const searchForm = reactive({
    fileType: ''
  })

  const pagination = reactive({
    page: 1,
    size: 10,
    total: 0
  })

  const searchItems = computed(() => [
    {
      label: '文件类型',
      key: 'fileType',
      type: 'select',
      props: {
        clearable: true,
        options: [
          { label: '全部', value: '' },
          { label: '图片', value: 'image' },
          { label: '视频', value: 'video' },
          { label: '音频', value: 'audio' },
          { label: '文档', value: 'document' },
          { label: '压缩包', value: 'archive' },
          { label: '其他', value: 'other' }
        ]
      }
    }
  ])

  const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp']
  const pdfExtensions = ['pdf']
  const textExtensions = ['txt', 'md', 'json', 'csv', 'log', 'xml', 'yaml', 'yml']
  const officeExtensions = ['doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx']

  const isImage = (file: UploadedFile) => {
    if (brokenImages.value.has(file.fileId)) return false

    const mimeMatched = String(file.mimeType || '').startsWith('image/')
    const extMatched = imageExtensions.includes(String(file.extension || '').toLowerCase())

    return mimeMatched || extMatched
  }

  const markImageError = (fileId: string) => {
    brokenImages.value = new Set([...brokenImages.value, fileId])
  }

  const getExtension = (file: UploadedFile) => {
    const fromField = String(file.extension || '').toLowerCase().replace(/^\./, '')
    if (fromField) return fromField

    const name = file.originalName || file.fileName || ''
    return name.includes('.') ? name.split('.').pop()?.toLowerCase() || '' : ''
  }

  const getPreviewMode = (file: UploadedFile): PreviewMode => {
    const extension = getExtension(file)
    if (isImage(file)) return 'image'
    if (pdfExtensions.includes(extension)) return 'pdf'
    if (textExtensions.includes(extension)) return 'text'
    if (officeExtensions.includes(extension)) return 'office'
    return 'unknown'
  }

  const previewFileUrl = computed(() => previewUrl.value)
  const previewFrameUrl = computed(() => {
    if (previewMode.value === 'office') {
      return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(previewUrl.value)}`
    }

    return previewUrl.value
  })

  const formatSize = (size = 0) => {
    if (size < 1024) return `${size} B`
    if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`
    return `${(size / 1024 / 1024).toFixed(1)} MB`
  }

  const splitFileName = (name = '') => {
    const dotIndex = name.lastIndexOf('.')
    if (dotIndex <= 0) return { basename: name, extension: '' }

    return {
      basename: name.slice(0, dotIndex),
      extension: name.slice(dotIndex)
    }
  }

  const contextMenuItems = computed<MenuItemType[]>(() => {
    const target = contextTarget.value
    const fileTarget = target?.type === 'file' ? target.file : undefined

    return [
      {
        key: 'preview',
        label: '在线预览',
        icon: 'ri:eye-line',
        disabled: !fileTarget
      },
      { key: 'rename', label: '重命名', icon: 'ri:edit-2-line' },
      {
        key: 'move',
        label: '移动到文件夹',
        icon: 'ri:folder-transfer-line',
        disabled: target?.type !== 'file'
      },
      {
        key: 'copy',
        label: '复制链接',
        icon: 'ri:file-copy-line',
        disabled: target?.type !== 'file'
      },
      {
        key: 'delete',
        label: '删除',
        icon: 'ri:delete-bin-line',
        showLine: true,
        danger: true
      }
    ]
  })

  const folders = computed(() => {
    if (!currentFolderId.value) return directoryTree.value
    const current = allFolders.value.find((folder) => folder.id === currentFolderId.value)
    return current?.children || []
  })

  const breadcrumbs = computed(() => {
    const folderMap = new Map(allFolders.value.map((folder) => [folder.id, folder]))
    const chain: FolderItem[] = []
    let current = folderMap.get(currentFolderId.value)

    while (current) {
      chain.unshift(current)
      current = folderMap.get(current.parentId)
    }

    return chain
  })

  const folderOptions = computed(() => {
    const folderMap = new Map(allFolders.value.map((folder) => [folder.id, folder]))

    return allFolders.value.map((folder) => {
      const names = [folder.name]
      let parent = folderMap.get(folder.parentId)

      while (parent) {
        names.unshift(parent.name)
        parent = folderMap.get(parent.parentId)
      }

      return {
        id: folder.id,
        label: names.join(' / ')
      }
    })
  })

  const normalizeDirectories = (list: FileDirectory[], parentId = 0): FolderItem[] => {
    return (list || []).map((directory) => {
      const folder: FolderItem = {
        id: directory.dirId,
        name: directory.dirName,
        parentId: directory.parentId ?? parentId,
        path: directory.dirPath,
        children: []
      }

      folder.children = normalizeDirectories(directory.children || [], folder.id)
      return folder
    })
  }

  const hasNestedDirectories = (list: FileDirectory[]) => {
    return list.some((directory) => (directory.children || []).length > 0)
  }

  const buildDirectoryTree = (list: FileDirectory[]) => {
    if (hasNestedDirectories(list)) return normalizeDirectories(list)

    const folderMap = new Map<number, FolderItem>()

    list.forEach((directory) => {
      folderMap.set(directory.dirId, {
        id: directory.dirId,
        name: directory.dirName,
        parentId: directory.parentId || 0,
        path: directory.dirPath,
        children: []
      })
    })

    const roots: FolderItem[] = []

    folderMap.forEach((folder) => {
      const parent = folderMap.get(folder.parentId)
      if (parent) {
        parent.children?.push(folder)
      } else {
        roots.push(folder)
      }
    })

    return roots
  }

  const flattenFolderItems = (list: FolderItem[]): FolderItem[] => {
    return list.flatMap((folder) => [folder, ...flattenFolderItems(folder.children || [])])
  }

  const loadDirectories = async () => {
    const directories = await fetchDirectoryTree()
    directoryTree.value = buildDirectoryTree(directories || [])
    allFolders.value = flattenFolderItems(directoryTree.value)
  }

  const loadData = async () => {
    loading.value = true
    try {
      const [data] = await Promise.all([
        fetchFileList({
          fileType: searchForm.fileType || undefined,
          directoryId: currentFolderId.value || undefined,
          page: pagination.page,
          size: pagination.size
        }),
        loadDirectories()
      ])

      const hiddenIds = new Set(movedFileIdsByDirectory.value[currentFolderId.value] || [])
      tableData.value = (data.list || []).filter((file) => !hiddenIds.has(file.fileId))
      pagination.total = data.total || 0
    } finally {
      loading.value = false
    }
  }

  const handleSearch = () => {
    pagination.page = 1
    loadData()
  }

  const handleReset = () => {
    searchForm.fileType = ''
    handleSearch()
  }

  const handleUploadChange = (_file: UploadFile, fileList: UploadFile[]) => {
    uploadQueue.value = fileList.map((item) => item.raw).filter(Boolean) as File[]
    if (uploadTimer.value) clearTimeout(uploadTimer.value)
    uploadTimer.value = setTimeout(handleBatchUpload, 120)
  }

  const handleBatchUpload = async () => {
    const files = uploadQueue.value
    if (!files.length) return

    loading.value = true
    try {
      await uploadFiles(files, currentFolderId.value || undefined)
      ElMessage.success('上传成功')
      uploadQueue.value = []
      await loadData()
    } finally {
      loading.value = false
    }
  }

  const uploadDroppedFiles = async (files: File[], directoryId: number) => {
    if (!files.length) return

    loading.value = true
    try {
      await uploadFiles(files, directoryId || undefined)
      ElMessage.success('上传成功')
      await loadData()
    } finally {
      loading.value = false
    }
  }

  const copyUrl = async (url: string) => {
    await navigator.clipboard.writeText(resolveFileUrl(url))
    ElMessage.success('链接已复制')
  }

  const previewFile = async (file: UploadedFile) => {
    previewTitle.value = file.originalName || file.fileName || '文件预览'
    previewUrl.value = resolveFileUrl(file.fileUrl)
    previewMode.value = getPreviewMode(file)
    previewText.value = ''
    previewLoading.value = false
    previewVisible.value = true

    if (previewMode.value !== 'text') return

    previewLoading.value = true
    try {
      const response = await fetch(previewUrl.value)
      previewText.value = await response.text()
    } catch {
      previewText.value = '文本内容加载失败'
    } finally {
      previewLoading.value = false
    }
  }

  const handleDelete = async (fileId: string) => {
    await ElMessageBox.confirm('确定删除该文件吗？此操作不可恢复。', '删除确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })

    await deleteFile(fileId)
    await loadData()
  }

  const createFolder = async () => {
    const { value } = await ElMessageBox.prompt('请输入文件夹名称', '创建文件夹', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      inputValue: '新建文件夹'
    })

    if (!value) return

    await createDirectory({ dirName: value, parentId: currentFolderId.value || 0 })
    await loadData()
  }

  const renameFolder = async (folder: FolderItem) => {
    const { value } = await ElMessageBox.prompt('请输入新的文件夹名称', '重命名文件夹', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      inputValue: folder.name
    })

    if (!value) return

    await renameDirectory(folder.id, { dirName: value, parentId: folder.parentId })
    await loadDirectories()
  }

  const deleteFolder = async (folderId: number) => {
    await ElMessageBox.confirm('确定删除该目录吗？请确认目录已清空。', '删除目录', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })

    await deleteDirectory(folderId)
    if (currentFolderId.value === folderId) currentFolderId.value = 0
    await loadData()
  }

  const renameFile = async (file: UploadedFile) => {
    const currentName = file.originalName || file.fileName
    const { basename, extension } = splitFileName(currentName)
    const { value } = await ElMessageBox.prompt('请输入新的显示名称', '重命名文件', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      inputValue: basename,
      inputValidator: (name) => Boolean(String(name || '').trim()),
      inputErrorMessage: '文件名不能为空'
    })

    if (!value) return

    await updateFileName(file.fileId, { fileName: `${value}${extension}` })
    await loadData()
  }

  const openMoveDialog = (file: UploadedFile) => {
    movingFile.value = file
    moveTargetId.value = file.directoryId || 0
    moveVisible.value = true
  }

  const moveFileToDirectory = async (file: UploadedFile, directoryId: number) => {
    moveLoading.value = true
    try {
      await moveFile(file.fileId, directoryId)
      if (directoryId !== currentFolderId.value) {
        const hiddenIds = movedFileIdsByDirectory.value[currentFolderId.value] || []
        movedFileIdsByDirectory.value[currentFolderId.value] = [...new Set([...hiddenIds, file.fileId])]
        tableData.value = tableData.value.filter((item) => item.fileId !== file.fileId)
        pagination.total = Math.max(0, pagination.total - 1)
      }
      ElMessage.success('移动成功')
      await loadData()
    } catch {
      ElMessage.error('移动失败')
    } finally {
      moveLoading.value = false
    }
  }

  const submitMoveFile = async () => {
    if (!movingFile.value) return
    await moveFileToDirectory(movingFile.value, moveTargetId.value)
    moveVisible.value = false
    movingFile.value = undefined
  }

  const openFileMenu = (file: UploadedFile, event: MouseEvent) => {
    contextTarget.value = { type: 'file', file }
    menuRef.value?.show(event)
  }

  const handleFileDragStart = (file: UploadedFile, event: DragEvent) => {
    const target = event.currentTarget as HTMLElement
    const rect = target.getBoundingClientRect()
    event.dataTransfer?.setData('text/plain', file.fileId)
    event.dataTransfer?.setDragImage(target, event.clientX - rect.left, event.clientY - rect.top)
    requestAnimationFrame(() => {
      draggingFile.value = file
    })
  }

  const handleFileDragEnd = () => {
    draggingFile.value = undefined
  }

  const handleDropToFolder = async (folder: FolderItem, event: DragEvent) => {
    const files = Array.from(event.dataTransfer?.files || [])

    if (files.length) {
      await uploadDroppedFiles(files, folder.id)
      return
    }

    if (!draggingFile.value || draggingFile.value.directoryId === folder.id) return

    await moveFileToDirectory(draggingFile.value, folder.id)
    draggingFile.value = undefined
  }

  const openFolderMenu = (folder: FolderItem, event: MouseEvent) => {
    contextTarget.value = { type: 'folder', folder }
    menuRef.value?.show(event)
  }

  const openFolder = (folderId: number) => {
    currentFolderId.value = folderId
    pagination.page = 1
    loadData()
  }

  const handleContextSelect = async (item: MenuItemType) => {
    const target = contextTarget.value
    if (!target) return

    if (item.key === 'rename') {
      target.type === 'file' ? await renameFile(target.file) : await renameFolder(target.folder)
    }

    if (item.key === 'copy' && target.type === 'file') {
      await copyUrl(target.file.fileUrl)
    }

    if (item.key === 'move' && target.type === 'file') {
      openMoveDialog(target.file)
    }

    if (item.key === 'delete') {
      target.type === 'file' ? await handleDelete(target.file.fileId) : await deleteFolder(target.folder.id)
    }

    if (item.key === 'preview' && target.type === 'file') {
      await previewFile(target.file)
    }
  }

  watch(viewMode, (mode) => {
    localStorage.setItem(FILE_VIEW_MODE_KEY, mode)
  })

  onMounted(loadData)
</script>

<style lang="scss" scoped>
  .file-page {
    min-height: 100%;
    overflow: hidden;

    :deep(.art-table-card .el-card__body) {
      overflow: auto;
    }
  }

  .file-cover {
    width: 52px;
    height: 52px;
    overflow: hidden;
    border-radius: 8px;
    background: var(--art-gray-200);
  }

  .folder-bar {
    display: flex;
    align-items: center;
    min-height: 34px;
    margin-bottom: 12px;
  }

  .folder-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: 10px;
    margin-bottom: 14px;
  }

  .folder-row {
    display: flex;
    gap: 8px;
    align-items: center;
    min-width: 0;
    padding: 10px 12px;
    color: var(--el-text-color-primary);
    text-align: left;
    cursor: pointer;
    background: var(--el-bg-color);
    border: 1px solid var(--el-border-color-lighter);
    border-radius: 8px;

    .art-svg-icon {
      flex: none;
      font-size: 22px;
      color: var(--el-text-color-secondary);
    }

    span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    &:hover {
      border-color: var(--el-border-color);
      background: var(--el-fill-color-light);
    }
  }

  .breadcrumb-link {
    cursor: pointer;

    &:hover {
      color: var(--el-color-primary);
    }
  }

  .file-type {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--el-text-color-secondary);
    font-size: 12px;
    text-transform: uppercase;
  }

  .file-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(184px, 1fr));
    gap: 14px;
  }

  .asset-card {
    min-width: 0;
    padding: 12px;
    border: 1px solid var(--el-border-color-lighter);
    border-radius: 8px;
    background: var(--el-bg-color);
    cursor: context-menu;
    transition:
      border-color 0.16s ease,
      box-shadow 0.16s ease,
      transform 0.16s ease;

    &:hover {
      border-color: var(--el-border-color);
      box-shadow: var(--el-box-shadow-light);
      transform: translateY(-1px);
    }

    &.dragging {
      opacity: 0;
    }
  }

  .table-actions {
    display: flex;
    flex-wrap: nowrap;
    gap: 12px;
    align-items: center;
    white-space: nowrap;

    :deep(.el-button) {
      margin-left: 0;
    }
  }

  .asset-thumb {
    display: flex;
    align-items: center;
    justify-content: center;
    aspect-ratio: 4 / 3;
    overflow: hidden;
    border-radius: 6px;
    background: var(--art-gray-200);
    color: var(--el-text-color-secondary);
    font-size: 13px;
    text-transform: uppercase;

    :deep(.el-image),
    :deep(img) {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .folder-icon {
    font-size: 42px;
    color: var(--el-text-color-secondary);
  }

  .asset-name {
    margin-top: 10px;
    overflow: hidden;
    color: var(--el-text-color-primary);
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .asset-sub {
    margin-top: 4px;
    overflow: hidden;
    color: var(--el-text-color-secondary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .pagination {
    display: flex;
    justify-content: flex-end;
    margin-top: 16px;
  }

  :deep(.file-preview-dialog) {
    max-width: 1180px;

    .el-dialog__body {
      padding-top: 8px;
    }
  }

  .preview-body {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 62vh;
    overflow: hidden;
    background: var(--el-fill-color-lighter);
    border: 1px solid var(--el-border-color-lighter);
    border-radius: 8px;
  }

  .preview-image {
    width: 100%;
    height: 68vh;

    :deep(img) {
      object-fit: contain;
    }
  }

  .preview-frame {
    width: 100%;
    height: 68vh;
    background: var(--el-bg-color);
    border: 0;
  }

  .preview-text {
    width: 100%;
    height: 68vh;
    padding: 18px;
    margin: 0;
    overflow: auto;
    color: var(--el-text-color-primary);
    font-size: 13px;
    line-height: 1.7;
    white-space: pre-wrap;
    word-break: break-word;
    background: var(--el-bg-color);
  }
</style>
