/**
 * 租户相关枚举定义
 *
 * ## 主要功能
 *
 * - 租户状态枚举
 * - 租户类型枚举
 * - 订阅计划枚举
 * - 订阅状态枚举
 *
 * @module enums/tenantEnum
 * @author Art Design Pro Team
 */

/**
 * 租户状态
 */
export enum TenantStatusEnum {
  /** 启用 */
  ACTIVE = 'active',
  /** 禁用 */
  INACTIVE = 'inactive',
  /** 试用中 */
  TRIAL = 'trial',
  /** 已过期 */
  EXPIRED = 'expired',
  /** 已暂停 */
  SUSPENDED = 'suspended'
}

/**
 * 租户类型
 */
export enum TenantTypeEnum {
  /** 企业版 */
  ENTERPRISE = 'enterprise',
  /** 专业版 */
  PROFESSIONAL = 'professional',
  /** 标准版 */
  STANDARD = 'standard',
  /** 基础版 */
  BASIC = 'basic',
  /** 免费版 */
  FREE = 'free'
}

/**
 * 订阅计划
 */
export enum SubscriptionPlanEnum {
  /** 月付 */
  MONTHLY = 'monthly',
  /** 季付 */
  QUARTERLY = 'quarterly',
  /** 年付 */
  YEARLY = 'yearly',
  /** 永久 */
  LIFETIME = 'lifetime'
}

/**
 * 订阅状态
 */
export enum SubscriptionStatusEnum {
  /** 活跃 */
  ACTIVE = 'active',
  /** 试用 */
  TRIAL = 'trial',
  /** 已取消 */
  CANCELLED = 'cancelled',
  /** 已过期 */
  EXPIRED = 'expired',
  /** 暂停 */
  PAUSED = 'paused'
}
