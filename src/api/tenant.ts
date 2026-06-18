/**
 * 企业管理 API
 *
 * 后端文档模块名为“企业管理”。前端暂沿用 tenant 目录承载页面，
 * 这里统一对接 /api/v1/enterprise 系列接口。
 */

import request from '@/utils/http'
import type {
  EnterpriseAuditParams,
  EnterpriseForm,
  EnterpriseInfo,
  EnterpriseListParams,
  EnterprisePage
} from '@/types/tenant'

/** 获取企业列表 */
export const fetchTenantList = (params: EnterpriseListParams = {}) => {
  return request.get<EnterprisePage>({
    url: '/api/v1/enterprise/list',
    params
  })
}

/** 获取企业详情 */
export const fetchTenantDetail = (enterpriseId: number | string) => {
  return request.get<EnterpriseInfo>({
    url: `/api/v1/enterprise/${enterpriseId}`
  })
}

/** 创建企业 */
export const createTenant = (data: EnterpriseForm) => {
  return request.post<EnterpriseInfo>({
    url: '/api/v1/enterprise',
    data,
    showSuccessMessage: true
  })
}

/** 更新企业信息 */
export const updateTenant = (enterpriseId: number | string, data: EnterpriseForm) => {
  return request.put<EnterpriseInfo>({
    url: `/api/v1/enterprise/${enterpriseId}`,
    data,
    showSuccessMessage: true
  })
}

/** 更新企业 Logo */
export const updateEnterpriseLogo = (enterpriseId: number | string, logo: string) => {
  return request.put<void>({
    url: `/api/v1/enterprise/${enterpriseId}/logo`,
    data: { logo },
    showSuccessMessage: true
  })
}

/** 删除企业 */
export const deleteTenant = (enterpriseId: number | string) => {
  return request.del<void>({
    url: `/api/v1/enterprise/${enterpriseId}`,
    showSuccessMessage: true
  })
}

/** 企业审核 */
export const auditTenant = (enterpriseId: number | string, data: EnterpriseAuditParams) => {
  return request.post<void>({
    url: `/api/v1/enterprise/${enterpriseId}/audit`,
    data,
    showSuccessMessage: true
  })
}

/** 添加员工到企业 */
export const addEnterpriseUser = (enterpriseId: number | string, userId: number | string) => {
  return request.post<void>({
    url: `/api/v1/enterprise/${enterpriseId}/user/${userId}`,
    showSuccessMessage: true
  })
}

/** 从企业移除员工 */
export const removeEnterpriseUser = (enterpriseId: number | string, userId: number | string) => {
  return request.del<void>({
    url: `/api/v1/enterprise/${enterpriseId}/user/${userId}`,
    showSuccessMessage: true
  })
}

export const fetchEnterpriseList = fetchTenantList
export const fetchEnterpriseDetail = fetchTenantDetail
export const createEnterprise = createTenant
export const updateEnterprise = updateTenant
export const deleteEnterprise = deleteTenant
export const auditEnterprise = auditTenant
