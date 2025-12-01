// 情绪日记模块的Mock数据
// 后端未完成时使用这些假数据进行开发

export const mockMoodData = {
  // 提交情绪日记的响应
  createMoodLog: {
    code: 200,
    message: "success",
    data: {
      logId: 5001,
      aiAnalysis:
        "检测到积极情绪，建议保持当前状态。可以尝试记录下让你开心的具体事情，有助于未来回顾。",
    },
  },

  // 获取情绪日记列表
  getMoodLogs: {
    code: 200,
    message: "success",
    data: {
      total: 15,
      logs: [
        {
          id: 5001,
          logDate: "2024-11-27 14:00:00",
          moodType: "Happy",
          moodScore: 8,
          content:
            "今天天气很好，心情不错。完成了所有工作任务，还去公园散了步，看到了漂亮的晚霞。",
          emoji: "😄",
          tags: ["天气", "工作", "运动"],
        },
        {
          id: 5002,
          logDate: "2024-11-26 10:30:00",
          moodType: "Calm",
          moodScore: 7,
          content:
            "工作顺利完成，感觉平静。中午和同事一起吃了午饭，聊得很开心。",
          emoji: "😌",
          tags: ["工作", "社交"],
        },
        {
          id: 5003,
          logDate: "2024-11-25 16:00:00",
          moodType: "Anxious",
          moodScore: 4,
          content:
            "明天有个重要会议，有点焦虑。需要准备好PPT和演讲内容，压力有点大。",
          emoji: "😰",
          tags: ["工作", "焦虑"],
        },
        {
          id: 5004,
          logDate: "2024-11-24 20:15:00",
          moodType: "Excited",
          moodScore: 9,
          content: "收到了升职的好消息！太开心了，这段时间的努力终于有了回报。",
          emoji: "🎉",
          tags: ["工作", "成就"],
        },
        {
          id: 5005,
          logDate: "2024-11-23 08:00:00",
          moodType: "Tired",
          moodScore: 5,
          content:
            "昨晚加班到很晚，今天早上起不来。感觉身体有点疲惫，需要好好休息一下。",
          emoji: "😴",
          tags: ["疲惫", "工作"],
        },
        {
          id: 5006,
          logDate: "2024-11-22 19:30:00",
          moodType: "Happy",
          moodScore: 8,
          content:
            "周末和家人一起吃了顿大餐，聊了很多有趣的话题。家人的陪伴总是让人感到温暖。",
          emoji: "😊",
          tags: ["家庭", "社交"],
        },
        {
          id: 5007,
          logDate: "2024-11-21 15:45:00",
          moodType: "Sad",
          moodScore: 3,
          content:
            "项目被否决了，之前的努力都白费了。感觉很沮丧，需要调整一下心态。",
          emoji: "😢",
          tags: ["工作", "挫折"],
        },
        {
          id: 5008,
          logDate: "2024-11-20 11:00:00",
          moodType: "Calm",
          moodScore: 6,
          content:
            "做了一次冥想，感觉内心平静了很多。最近压力有点大，需要找到放松的方法。",
          emoji: "🧘",
          tags: ["冥想", "放松"],
        },
      ],
    },
  },

  // 获取单条日记详情
  getMoodLogDetail: {
    code: 200,
    message: "success",
    data: {
      id: 5001,
      logDate: "2024-11-27 14:00:00",
      moodType: "Happy",
      moodScore: 8,
      content:
        "今天天气很好，心情不错。完成了所有工作任务，还去公园散了步，看到了漂亮的晚霞。",
      emoji: "😄",
      tags: ["天气", "工作", "运动"],
      aiAnalysis:
        "检测到积极情绪，建议保持当前状态。你提到了完成工作和户外活动，这些都是很好的情绪调节方式。",
      images: [], // 图片URL列表（可选）
      weather: "晴天 22°C", // 天气信息（可选）
      location: "上海市·静安区", // 位置信息（可选）
    },
  },

  // 更新情绪日记
  updateMoodLog: {
    code: 200,
    message: "更新成功",
    data: {
      logId: 5001,
      updatedAt: "2024-11-27 15:00:00",
    },
  },

  // 删除情绪日记
  deleteMoodLog: {
    code: 200,
    message: "删除成功",
    data: null,
  },

  // 获取情绪趋势（7天）
  getMoodTrend: {
    code: 200,
    message: "success",
    data: {
      days: 7,
      trend: [
        { date: "2024-11-21", score: 6.5, moodType: "Calm" },
        { date: "2024-11-22", score: 7.0, moodType: "Happy" },
        { date: "2024-11-23", score: 6.8, moodType: "Calm" },
        { date: "2024-11-24", score: 7.5, moodType: "Happy" },
        { date: "2024-11-25", score: 5.0, moodType: "Anxious" },
        { date: "2024-11-26", score: 7.2, moodType: "Calm" },
        { date: "2024-11-27", score: 8.0, moodType: "Happy" },
      ],
      average: 6.86,
      positiveRate: 0.71, // 积极情绪占比
      mostFrequentMood: "Happy",
    },
  },

  // 获取情绪统计
  getMoodStats: {
    code: 200,
    message: "success",
    data: {
      totalLogs: 42,
      continuousDays: 7,
      averageScore: 6.8,
      moodDistribution: {
        Happy: 18,
        Calm: 12,
        Anxious: 6,
        Sad: 3,
        Tired: 2,
        Excited: 1,
      },
      topTags: [
        { tag: "工作", count: 25 },
        { tag: "社交", count: 12 },
        { tag: "运动", count: 8 },
        { tag: "家庭", count: 6 },
      ],
    },
  },
};
