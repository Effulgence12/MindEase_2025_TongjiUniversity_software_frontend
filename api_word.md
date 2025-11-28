  # MindEase API接口文档 - 初步估计的前端需求

## !!初步能想到的 不完善!!

  ## 基础约定
  - Base URL: `/api`
  - 响应格式: `{code: 200, message: "success", data: {}}`
  - 认证方式: JWT Token (Header: `Authorization: Bearer <token>`)
  - 日期格式: `YYYY-MM-DD HH:mm:ss`

  ---

  ## 1 用户认证模块 (4个)

  ### POST /auth/register
  **功能说明：** 用户注册，创建新账号
  **Request:** `{username, password, nickname}`
  **Response:** `{userId, token}`

  ### POST /auth/login
  **功能说明：** 用户登录，验证身份并返回Token
  **Request:** `{username, password}`
  **Response:** `{userId, username, nickname, avatar, role, token}`

  ### GET /auth/profile
  **功能说明：** 获取当前登录用户的个人信息
  **Response:** `{userId, username, nickname, avatar, role, createTime}`(以及其他什么必要提供的信息)

  ### PUT /auth/profile
  **功能说明：** 更新用户个人信息（昵称、头像）
  **Request:** `{nickname, avatar}`
  **Response:** `{success: true}`

  ---

  ## 2️ 情绪日记模块 (6个)

  ### POST /mood/log
  **功能说明：** 提交情绪日记，AI自动分析情绪状态
  **Request:** `{moodType, moodScore, content, tags[], logDate}`
  (未定)
  **Response:** `{logId, aiAnalysis}`

  ### GET /mood/logs?limit=10&offset=0
  **功能说明：** 获取情绪日记列表，支持分页
  **Response:** `{total, logs: [{id, logDate, moodType, moodScore, content, emoji}]}`

  ### GET /mood/log/{id}
  **功能说明：** 获取单条情绪日记详情
  **Response:** `{id, userId, moodType, moodScore, content, tags, aiAnalysis, logDate, createTime}`

  ### DELETE /mood/log/{id}
  **功能说明：** 删除指定的情绪日记
  **Response:** `{success: true}`

  ### GET /mood/trend?days=7
  **功能说明：** 获取近N天的情绪趋势数据，用于图表展示
  **Response:** `{dates[], scores[], avgScore, positiveRate, continuousDays}`

  ### GET /mood/statistics
  **功能说明：** 获取情绪统计数据（情绪分布、总记录数等）
  **Response:** `{distribution: {happy: 35%, calm: 30%, ...}, totalLogs, avgScore}`

  ---

  ## 3️ 心理测评模块 (5个)

  ### GET /assessment/scales
  **功能说明：** 获取所有可用的心理测评量表列表
  **Response:** `{scales: [{scaleKey, title, description, status}]}`

  ### GET /assessment/scale/{scaleKey}
  **功能说明：** 获取指定量表的完整题目和选项
  **Response:** `{scaleKey, title, description, questions: [{id, text, options: [{label, score}]}]}`(量表怎么存暂时未知)

  ### POST /assessment/submit
  **功能说明：** 提交测评答案，系统自动计算得分并生成结果
  **Request:** `{scaleKey, answers: [{questionId, score}]}`
  **Response:** `{recordId, totalScore, resultLevel, resultDesc}`

  ### GET /assessment/records?limit=10
  **功能说明：** 获取用户的历史测评记录列表
  **Response:** `{records: [{id, scaleKey, totalScore, resultLevel, createTime}]}`

  ### GET /assessment/record/{id}
  **功能说明：** 获取单次测评的详细结果（包含答题详情）
  **Response:** `{id, scaleKey, totalScore, resultLevel, resultDesc, answersDetail, createTime}`

  ---

  ## 4️ AI咨询模块 (5个)

  ### POST /chat/session
  **功能说明：** 创建新的AI对话会话
  **Request:** `{title?}`
  **Response:** `{sessionId, title, createTime}`

  ### GET /chat/sessions?limit=20
  **功能说明：** 获取用户的所有AI对话会话列表
  **Response:** `{sessions: [{sessionId, title, lastMessage, createTime}]}`

  ### POST /chat/message
  **功能说明：** 发送消息给AI，尽量支持流式返回？？（一个字一个字实时输出）
  **Request:** `{sessionId, content}`
  **Response (Stream):** `{messageId, sender: "AI", content, timestamp}`

  ### GET /chat/history/{sessionId}?limit=50
  **功能说明：** 获取指定会话的历史聊天记录
  **Response:** `{sessionId, messages: [{sender, content, timestamp}]}`

  ### DELETE /chat/session/{sessionId}
  **功能说明：** 删除指定的AI对话会话
  **Response:** `{success: true}`

  ---

  ## 5️ 咨询师推荐模块 (4个)

  ### GET /counselor/recommend?specialty=&location=&sortBy=rating&availability=
  **功能说明：** 根据用户情绪数据和筛选条件，AI智能推荐匹配的咨询师
  **Response:** `{aiRecommendReason, counselors: [{id, userId, realName, avatar, title, experience, specialty[], rating,
   availability, pricePerHour}]}`(推荐原因+咨询师列表)

  ### GET /counselor/{id}
  **功能说明：** 获取咨询师的详细信息（资质、简介、评分等）
  **Response:** `{id, realName, avatar, title, specialty[], bio, qualificationUrl, rating, reviewCount, pricePerHour,
  location}`

  ### GET /counselor/reviews/{counselorId}?limit=10
  **功能说明：** 获取咨询师的用户评价列表
  **Response:** `{reviews: [{userId, username, rating, content, createTime}]}`

  ### POST /counselor/review
  **功能说明：** 用户对咨询师进行评价（需完成预约后）
  **Request:** `{counselorId, appointmentId, rating, content}`
  **Response:** `{reviewId}`

  ---

  ## 6️ 预约管理模块 (6个)

  ### GET /appointment/available-slots?counselorId=&date=YYYY-MM-DD
  **功能说明：** 查询指定咨询师在某日期的可预约时间段
  **Response:** `{date, slots: [{startTime, endTime, available}]}`

  ### POST /appointment/create
  **功能说明：** 创建咨询预约，状态为待确认
  **Request:** `{counselorId, startTime, endTime, userNote}`
  **Response:** `{appointmentId, status: "PENDING"}`

  ### GET /appointment/my-appointments?status=&limit=10
  **功能说明：** 获取用户的预约列表，可按状态筛选
  **Response:** `{appointments: [{id, counselorId, counselorName, counselorAvatar, startTime, endTime, status, userNote,
   createTime}]}`

  ### GET /appointment/{id}
  **功能说明：** 获取单个预约的详细信息
  **Response:** `{id, counselorId, counselorName, startTime, endTime, status, userNote, cancelReason}`

  ### PUT /appointment/{id}/cancel
  **功能说明：** 取消预约，需填写取消原因
  **Request:** `{cancelReason}`
  **Response:** `{success: true}`

  ### PUT /appointment/{id}/confirm
  **功能说明：** 咨询师确认预约（咨询师端使用）
  **Response:** `{success: true}`

  ---

  ## 7️ 情绪报告模块 (2个)

  ### GET /report/emotion?startDate=&endDate=
  **功能说明：** 生成指定时间段的情绪健康报告（趋势、分布、AI建议）
  **Response:** `{period, avgScore, positiveRate, continuousDays, trendData: {dates[], scores[]}, distribution: {happy:
  35%, ...}, recentLogs: [{date, moodType, score, content}], aiSuggestions: []}`

  ### GET /report/export?format=pdf
  **功能说明：** 导出情绪报告为PDF文件
  **Response:** PDF文件流

  ---

  ## 8️ 用户个人中心 (3个)

  ### GET /user/dashboard
  **功能说明：** 获取用户首页Dashboard数据（情绪摘要、即将到来的预约、未读通知数）
  **Response:** `{moodSummary: {avgScore, continuousDays}, upcomingAppointments: [], unreadNotifications: 3}`

  ### GET /user/notifications?limit=20
  **功能说明：** 获取用户的系统通知列表
  **Response:** `{notifications: [{id, type, title, content, isRead, createTime}]}`

  ### PUT /user/notification/{id}/read
  **功能说明：** 标记通知为已读
  **Response:** `{success: true}`

  ---
  ## 总计: 38个核心接口(初步，格式和数量都需要后端谨慎考虑)

  ## WebSocket接口
  **连接:** `ws://domain/ws/chat?token=<jwt>`
  **消息格式:** `{type: "message", sessionId, content}`
  **响应:** `{type: "ai_response", content, isComplete}`

  ---