// 咨询师相关API
import request from "./request";
import type { ApiResponse } from "./request";

// ============ 类型定义 ============

/**
 * 提交审核资料
 */
export interface AuditSubmitParams {
  realName: string;
  qualificationUrl: string;
  idCardUrl?: string;
}

export interface AuditSubmitResponse {
  auditId: number;
}

/**
 * 审核状态
 */
export interface AuditStatus {
  realName?: string;
  latestStatus: "PENDING" | "APPROVED" | "REJECTED";
  auditRemark?: string;
  submitTime: string;
}

// ============ API函数 ============

/**
 * 提交资质审核
 */
export const submitAudit = (data: AuditSubmitParams) => {
  return request.post<ApiResponse<AuditSubmitResponse>>(
    "/counselor/audit/submit",
    data
  );
};

/**
 * 获取审核状态
 */
export const getAuditStatus = () => {
  return request.get<ApiResponse<AuditStatus>>("/counselor/audit/status");
};
