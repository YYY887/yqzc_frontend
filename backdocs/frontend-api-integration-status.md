# 前端接口对接状态

更新时间：2026-06-18
接口来源：`http://frp.loveu.click:9999/doc.html` / `http://frp.loveu.click:9999/v3/api-docs`
接口基地址：`http://frp.loveu.click:9999`

## 已完成

### 登录与用户信息

- 登录接口：`POST /api/v1/auth/login`
- 当前用户信息：`GET /api/v1/user/info`
- 用户列表：`GET /api/v1/user/list`
- 用户头像等上传资源已统一通过 `resolveFileUrl` 拼接完整地址。
- 用户管理已放入 `管理中心 / 用户管理`。
- 用户编辑弹窗中接入角色选择，用户角色通过 `POST /api/v1/permission/user/{userId}/roles` 保存。

### 管理中心

- 管理中心二级菜单已调整为：
  - 用户管理
  - 权限管理
  - 租户管理
- 权限管理已接入：
  - `GET /api/v1/permission/role/list`
  - `POST /api/v1/permission/role`
  - `PUT /api/v1/permission/role/{id}`
  - `DELETE /api/v1/permission/role/{id}`
  - `GET /api/v1/permission/tree`
- 角色权限分配已移动到角色编辑表单内，不再单独放底部卡片。
- 租户管理已接入企业相关接口，支持创建、编辑、删除、审核等页面能力。

### 文章管理

- 文章列表已改为卡片式布局，并接入真实文章列表接口：`GET /api/v1/content/article/list`。
- 文章封面统一使用 `resolveFileUrl` 拼接完整资源地址。
- 文章新增/编辑/删除已接入：
  - `POST /api/v1/content/article`
  - `PUT /api/v1/content/article/{id}`
  - `DELETE /api/v1/content/article/{id}`
  - `GET /api/v1/content/article/{id}`
- 文章富文本图片上传已改为真实文件接口 `POST /api/v1/file/upload`，支持工具栏上传与粘贴图片上传。
- 文章正文已增加“从附件库插入图片”，图片地址统一通过 `resolveFileUrl` 拼接完整地址。
- 分类管理已接入：
  - `GET /api/v1/content/category/tree`
  - `POST /api/v1/content/category`
  - `PUT /api/v1/content/category/{id}`
  - `DELETE /api/v1/content/category/{id}`
- 标签管理已从导航和页面文件中移除。

### 文件管理

- 文件列表已使用项目现有 `ArtSearchBar`、`art-table-card`、`ArtTableHeader`、`ArtMenuRight` 等组件适配。
- 文件列表支持列表/块状两种模式。
- 文件类型筛选支持：全部、图片、视频、音频、文档、压缩包、其他。
- 图片点击可预览放大，所有文件地址统一通过 `resolveFileUrl` 拼接。
- 文件上传/删除/列表已接入：
  - `POST /api/v1/file/upload`
  - `POST /api/v1/file/upload/batch`
  - `GET /api/v1/file/list`
  - `DELETE /api/v1/file/{fileId}`
- 文件重命名已接入：`PUT /api/v1/file/{fileId}/rename`。
- 目录创建已接入：`POST /api/v1/file/directory`。
- 目录重命名已接入：`PUT /api/v1/file/directory/{id}/rename`。
- 目录删除已接入：`DELETE /api/v1/file/directory/{id}`。
- 目录树已接入：`GET /api/v1/file/directory/tree`。
- 文件列表已按目录筛选接入 `directoryId`。
- 文件批量上传已按目录参数接入 `POST /api/v1/file/upload/batch?directoryId=...`。
- 文件右键菜单使用项目现有 `ArtMenuRight`，支持放大展示、重命名、复制链接、删除。
- 文件移动目前以后端现有接口组合实现：重新上传到目标目录后删除原文件；文档暂未提供独立移动接口。

### 待办管理

- 已新增侧边栏菜单 `待办管理 / 待办列表`。
- 待办管理页面使用月历视图，支持新增、编辑、删除。
- 已完成待办在列表和工作台摘要中使用绿色状态样式。
- 工作台仅保留待办摘要条，点击进入待办管理。
- 已接入：
  - `GET /api/v1/todo/my`
  - `GET /api/v1/todo/{id}`
  - `POST /api/v1/todo`
  - `PUT /api/v1/todo/{id}`
  - `DELETE /api/v1/todo/{id}`

### 企业员工

- 企业详情页已增加员工列表区域。
- 企业详情页添加员工已改为通过 `GET /api/v1/user/list` 搜索选择用户，不再手动输入用户 ID。
- 已接入：
  - `POST /api/v1/enterprise/{id}/user/{userId}`
  - `DELETE /api/v1/enterprise/{id}/user/{userId}`

### 用户资料

- 用户管理编辑弹窗会按 `GET /api/v1/user/{userId}` 拉取真实字段。
- 当前登录用户可在弹窗内上传头像并通过 `PUT /api/v1/user/info` 保存。
- 非当前用户只允许分配角色，因为文档未提供管理员更新任意用户资料接口。
- `PUT /api/v1/user/info` 响应中的 `enterpriseIds` 已补充到前端类型定义。

### 附件选择

- 新增附件图片选择组件：`src/components/business/attachment-image-picker/index.vue`。
- 支持上传图片和从附件库选择图片。
- 文章封面、租户 Logo 等图片场景可复用该组件。

### AI 客服

- AI 客服已拆成二级菜单：
  - AI 配置
  - 知识库配置
  - AI 对话测试
- 已接入：
  - `GET /api/v1/ai/config`
  - `PUT /api/v1/ai/config`
  - `GET /api/v1/ai/knowledge/list`
  - `POST /api/v1/ai/knowledge`
  - `PUT /api/v1/ai/knowledge/{id}`
  - `DELETE /api/v1/ai/knowledge/{id}`
  - `POST /api/v1/ai/chat`

### 系统配置

- 系统配置页面已接入：
  - `GET /api/v1/system/config`
  - `GET /api/v1/system/config/{key}`
  - `PUT /api/v1/system/config/{key}`

### 导航清理

- 已移除结果页面、异常页面在动态导航中的入口。
- 用户管理、权限管理、租户管理已合并到 `管理中心`。
- AI 配置、知识库配置、AI 对话测试已合并到 `AI客服`。

## 暂未完成 / 后端接口暂缺

### 文件目录完整管理

当前已按新文档接入目录树、目录创建、目录重命名、目录删除、文件重命名、按目录筛选和批量上传。文档中仍未看到文件移动到目录接口，因此暂未做文件移动。

### 标签管理

用户已要求删除标签管理；当前导航和页面文件已移除。

### AI 流式对话

文档中存在 `POST /api/v1/ai/chat/stream`，当前对话测试先接入普通对话 `POST /api/v1/ai/chat`。若要做流式输出，需要确认后端 SSE/流式响应格式后再接入。

## 构建验证

已执行：

```bash
npm run build
```

结果：通过。
