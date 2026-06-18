import request from '@/utils/http'

export interface UploadedFile {
  fileId: string
  fileName: string
  originalName: string
  fileUrl: string
  directoryId?: number
  fileSize: number
  fileType: string
  mimeType: string
  extension: string
  createTime: string
}

export interface FileListParams {
  fileType?: string
  directoryId?: number
  page?: number
  size?: number
}

export interface FilePage {
  total: number
  list: UploadedFile[]
  pageNum: number
  pageSize: number
  pages: number
}

export interface DirectoryForm {
  dirName: string
  parentId?: number
}

export interface FileDirectory {
  dirId: number
  dirName: string
  parentId: number
  dirPath?: string
  sortOrder?: number
  createTime?: string
  children?: FileDirectory[]
}

export interface RenameFileForm {
  fileName: string
}

export interface MoveFileForm {
  directoryId: number
}

/** 上传单个文件 */
export const uploadFile = (file: File, directoryId?: number) => {
  const data = new FormData()
  data.append('file', file)

  return request.post<UploadedFile>({
    url: '/api/v1/file/upload',
    data,
    params: {
      directoryId
    }
  })
}

/** 批量上传文件 */
export const uploadFiles = (files: File[], directoryId?: number) => {
  const data = new FormData()
  files.forEach((file) => data.append('files', file))

  return request.post<UploadedFile[]>({
    url: '/api/v1/file/upload/batch',
    data,
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    params: {
      directoryId
    }
  })
}

/** 获取文件列表 */
export const fetchFileList = (params: FileListParams = {}) => {
  return request.get<FilePage>({
    url: '/api/v1/file/list',
    params
  })
}

/** 删除文件 */
export const deleteFile = (fileId: string) => {
  return request.del<void>({
    url: `/api/v1/file/${fileId}`,
    showSuccessMessage: true
  })
}

/** 重命名文件 */
export const renameFile = (fileId: string, data: RenameFileForm) => {
  return request.put<void>({
    url: `/api/v1/file/${fileId}/rename`,
    data,
    showSuccessMessage: true
  })
}

/** 移动文件到其他目录 */
export const moveFile = (fileId: string, directoryId: number) => {
  const data = {
    directoryId,
    targetDirectoryId: directoryId,
    dirId: directoryId,
    parentId: directoryId
  }

  return request.put<void>({
    url: `/api/v1/file/${fileId}/move`,
    data,
    showSuccessMessage: true
  })
}

/** 新建目录 */
export const createDirectory = (data: DirectoryForm) => {
  return request.post<number>({
    url: '/api/v1/file/directory',
    data,
    showSuccessMessage: true
  })
}

/** 删除目录 */
export const deleteDirectory = (id: number | string) => {
  return request.del<void>({
    url: `/api/v1/file/directory/${id}`,
    showSuccessMessage: true
  })
}

/** 重命名目录 */
export const renameDirectory = (id: number | string, data: DirectoryForm) => {
  return request.put<void>({
    url: `/api/v1/file/directory/${id}/rename`,
    data,
    showSuccessMessage: true
  })
}

/** 获取目录树 */
export const fetchDirectoryTree = () => {
  return request.get<FileDirectory[]>({
    url: '/api/v1/file/directory/tree'
  })
}
