/** 企业管理类型定义 */

/** 企业状态：0-待审核，1-已认证，2-审核失败，3-已禁用 */
export type EnterpriseStatus = 0 | 1 | 2 | 3

/** 企业信息，字段来自 backdocs/-v3-api-docs.md 的 EnterpriseVO */
export interface EnterpriseInfo {
  /** 企业ID */
  enterpriseId: number
  /** 企业名称 */
  enterpriseName: string
  /** 统一社会信用代码 */
  creditCode?: string
  /** 法人代表 */
  legalPerson?: string
  /** 联系电话 */
  contactPhone?: string
  /** 企业邮箱 */
  email?: string
  /** 企业地址 */
  address?: string
  /** 省份 */
  province?: string
  /** 城市 */
  city?: string
  /** 区县 */
  district?: string
  /** 所属行业 */
  industry?: string
  /** 企业规模 */
  scale?: string
  /** 员工数量 */
  employeeCount?: number
  /** 员工列表 */
  employees?: EnterpriseEmployee[]
  /** 企业logo */
  logo?: string
  /** 企业简介 */
  description?: string
  /** 企业官网 */
  website?: string
  /** 状态 */
  status: EnterpriseStatus
  /** 审核备注 */
  auditRemark?: string
  /** 审核时间 */
  auditTime?: string
  /** 创建时间 */
  createTime?: string
}

export interface EnterpriseEmployee {
  userId?: number
  id?: number
  username?: string
  userName?: string
  realName?: string
  email?: string
  phone?: string
  role?: string
  [key: string]: unknown
}

/** 企业新增/编辑表单 */
export type EnterpriseForm = Pick<EnterpriseInfo, 'enterpriseName'> &
  Partial<
    Pick<
      EnterpriseInfo,
      | 'creditCode'
      | 'legalPerson'
      | 'contactPhone'
      | 'email'
      | 'address'
      | 'province'
      | 'city'
      | 'district'
      | 'industry'
      | 'scale'
      | 'logo'
    >
  >

/** 企业列表查询参数 */
export interface EnterpriseListParams {
  keyword?: string
  industry?: string
  status?: EnterpriseStatus | ''
  page?: number
  size?: number
}

/** 企业列表分页响应 */
export interface EnterprisePage {
  total: number
  list: EnterpriseInfo[]
  pageNum: number
  pageSize: number
  pages: number
}

/** 企业审核参数 */
export interface EnterpriseAuditParams {
  /** 审核状态：1-已认证，2-审核失败 */
  status: 1 | 2
  /** 审核备注 */
  auditRemark?: string
}

export type TenantInfo = EnterpriseInfo
export type TenantListItem = EnterpriseInfo
