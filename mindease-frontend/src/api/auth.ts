// 用户认证相关 API
import request from './request'
import type { ApiResponse } from './request'

// 登录请求参数
export interface LoginParams {
  username: string
  password: string
}

// 注册请求参数
export interface RegisterParams {
  username: string
  password: string
  nickname: string
}

// 用户信息
export interface UserInfo {
  userId: number
  username: string
  nickname: string
  avatar: string
  role: string
  createTime?: string
}

// 登录响应
export interface LoginResponse {
  userId: number
  username: string
  nickname: string
  avatar: string
  role: string
  token: string
}

// 用户登录
export const login = (data: LoginParams) => {
  return request.post<ApiResponse<LoginResponse>>('/auth/login', data)
}

// 用户注册
export const register = (data: RegisterParams) => {
  return request.post<ApiResponse<{ userId: number; token: string }>>('/auth/register', data)
}

// 获取用户信息
export const getUserProfile = () => {
  return request.get<ApiResponse<UserInfo>>('/auth/profile')
}

// 更新用户信息
export const updateUserProfile = (data: { nickname?: string; avatar?: string }) => {
  return request.put<ApiResponse<{ success: boolean }>>('/auth/profile', data)
}
