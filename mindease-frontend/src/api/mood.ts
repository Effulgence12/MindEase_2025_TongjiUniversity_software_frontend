// 情绪日记相关 API
import request from './request'
import type { ApiResponse } from './request'

// 情绪日记
export interface MoodLog {
  id?: number
  userId?: number
  moodType: string
  moodScore: number
  content: string
  tags?: string[]
  aiAnalysis?: string
  logDate: string
  createTime?: string
}

// 提交情绪日记
export const createMoodLog = (data: MoodLog) => {
  return request.post<ApiResponse<{ logId: number; aiAnalysis: string }>>('/mood/log', data)
}

// 获取情绪日记列表
export const getMoodLogs = (params: { limit?: number; offset?: number }) => {
  return request.get<ApiResponse<{ total: number; logs: MoodLog[] }>>('/mood/logs', { params })
}

// 获取单条日记详情
export const getMoodLogDetail = (id: number) => {
  return request.get<ApiResponse<MoodLog>>(`/mood/log/${id}`)
}

// 删除情绪日记
export const deleteMoodLog = (id: number) => {
  return request.delete<ApiResponse<{ success: boolean }>>(`/mood/log/${id}`)
}

// 获取情绪趋势
export const getMoodTrend = (days: number = 7) => {
  return request.get<ApiResponse<{
    dates: string[]
    scores: number[]
    avgScore: number
    positiveRate: number
    continuousDays: number
  }>>('/mood/trend', { params: { days } })
}

// 获取情绪统计
export const getMoodStatistics = () => {
  return request.get<ApiResponse<{
    distribution: Record<string, number>
    totalLogs: number
    avgScore: number
  }>>('/mood/statistics')
}
