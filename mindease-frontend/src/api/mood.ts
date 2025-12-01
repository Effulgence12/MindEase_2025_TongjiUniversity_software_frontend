// 情绪日记相关 API
import request from "./request";
import type { ApiResponse } from "./request";
import { mockMoodData } from "@/mock/mood";

// 读取Mock开关（从环境变量）
const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

// ==================== 类型定义 ====================

// 情绪类型
export type MoodType =
  | "Happy"
  | "Sad"
  | "Anxious"
  | "Calm"
  | "Angry"
  | "Tired"
  | "Excited";

// 情绪日记项
export interface MoodLogItem {
  id: number;
  logDate: string;
  moodType: MoodType;
  moodScore: number;
  content: string;
  emoji?: string;
  tags?: string[];
  aiAnalysis?: string;
  images?: string[];
  weather?: string;
  location?: string;
}

// 情绪日记列表响应
export interface MoodLogsResponse {
  total: number;
  logs: MoodLogItem[];
}

// 创建情绪日记参数
export interface CreateMoodLogParams {
  moodType: MoodType;
  moodScore: number;
  content: string;
  tags?: string[];
  logDate: string;
}

// 提交响应
export interface CreateMoodResponse {
  logId: number;
  aiAnalysis: string;
}

// 情绪趋势数据项
export interface MoodTrendItem {
  date: string;
  score: number;
  moodType: MoodType;
}

// 情绪趋势响应
export interface MoodTrendResponse {
  days: number;
  trend: MoodTrendItem[];
  average: number;
  positiveRate: number;
  mostFrequentMood: MoodType;
}

// 情绪统计响应
export interface MoodStatsResponse {
  totalLogs: number;
  continuousDays: number;
  averageScore: number;
  moodDistribution: Record<string, number>;
  topTags: Array<{ tag: string; count: number }>;
}

// ==================== API函数 ====================

/**
 * 提交情绪日记
 * POST /mood/log
 */
export function createMoodLog(data: CreateMoodLogParams) {
  // Mock数据
  if (USE_MOCK) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ data: mockMoodData.createMoodLog });
      }, 500);
    });
  }

  // 真实请求
  return request.post<ApiResponse<CreateMoodResponse>>("/mood/log", data);
}

/**
 * 获取情绪日记列表
 * GET /mood/logs?limit=10&offset=0
 */
export function getMoodLogs(limit = 10, offset = 0) {
  // Mock数据
  if (USE_MOCK) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ data: mockMoodData.getMoodLogs });
      }, 300);
    });
  }

  // 真实请求
  return request.get<ApiResponse<MoodLogsResponse>>("/mood/logs", {
    params: { limit, offset },
  });
}

/**
 * 获取单条日记详情
 * GET /mood/log/{id}
 */
export function getMoodLogDetail(id: number) {
  // Mock数据
  if (USE_MOCK) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ data: mockMoodData.getMoodLogDetail });
      }, 300);
    });
  }

  // 真实请求
  return request.get<ApiResponse<MoodLogItem>>(`/mood/log/${id}`);
}

/**
 * 更新情绪日记
 * PUT /mood/log/{id}
 */
export function updateMoodLog(id: number, data: CreateMoodLogParams) {
  // Mock数据
  if (USE_MOCK) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ data: mockMoodData.updateMoodLog });
      }, 400);
    });
  }

  // 真实请求
  return request.put<ApiResponse<any>>(`/mood/log/${id}`, data);
}

/**
 * 删除情绪日记
 * DELETE /mood/log/{id}
 */
export function deleteMoodLog(id: number) {
  // Mock数据
  if (USE_MOCK) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ data: mockMoodData.deleteMoodLog });
      }, 300);
    });
  }

  // 真实请求
  return request.delete<ApiResponse<null>>(`/mood/log/${id}`);
}

/**
 * 获取情绪趋势（用于图表）
 * GET /mood/trend?days=7
 */
export function getMoodTrend(days = 7) {
  // Mock数据
  if (USE_MOCK) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ data: mockMoodData.getMoodTrend });
      }, 300);
    });
  }

  // 真实请求
  return request.get<ApiResponse<MoodTrendResponse>>("/mood/trend", {
    params: { days },
  });
}

/**
 * 获取情绪统计
 * GET /mood/stats
 */
export function getMoodStats() {
  // Mock数据
  if (USE_MOCK) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ data: mockMoodData.getMoodStats });
      }, 300);
    });
  }

  // 真实请求
  return request.get<ApiResponse<MoodStatsResponse>>("/mood/stats");
}
