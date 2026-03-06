import { useQuery } from 'react-query'
import {
  Cloud,
  Image,
  Heart,
  Calendar,
  TrendingUp,
  Users,
  Activity,
} from 'lucide-react'
import { adminApi } from '../lib/api'

const stats = [
  {
    name: '总回忆数',
    value: '128',
    icon: Image,
    change: '+12',
    changeType: 'increase' as const,
  },
  {
    name: '收藏数',
    value: '24',
    icon: Heart,
    change: '+3',
    changeType: 'increase' as const,
  },
  {
    name: '本月上传',
    value: '18',
    icon: Cloud,
    change: '-2',
    changeType: 'decrease' as const,
  },
  {
    name: '相伴天数',
    value: '365',
    icon: Calendar,
    change: '+1',
    changeType: 'increase' as const,
  },
]

const recentActivity = [
  {
    id: 1,
    type: 'upload',
    description: '上传了新照片',
    target: '海边的日落',
    time: '2分钟前',
  },
  {
    id: 2,
    type: 'favorite',
    description: '收藏了回忆',
    target: '第一次旅行',
    time: '1小时前',
  },
  {
    id: 3,
    type: 'update',
    description: '更新了状态',
    target: '专注中',
    time: '3小时前',
  },
  {
    id: 4,
    type: 'upload',
    description: '上传了音频',
    target: '你的声音',
    time: '昨天',
  },
]

export default function DashboardPage() {
  const { data: dashboardData } = useQuery({
    queryKey: ['dashboard'],
    queryFn: async () => {
      const response = await adminApi.dashboard()
      return response.data.data
    },
  })

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold">欢迎回来！</h1>
        <p className="mt-2 text-indigo-100">
          今天是管理云端小屋的好日子。你有 {stats[2].value} 个新回忆待查看。
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="bg-white overflow-hidden rounded-lg shadow"
          >
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <stat.icon className="h-6 w-6 text-gray-400" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {stat.name}
                    </dt>
                    <dd>
                      <div className="flex items-baseline">
                        <div className="text-2xl font-semibold text-gray-900">
                          {stat.value}
                        </div>
                        <div
                          className={`ml-2 flex items-baseline text-sm font-semibold ${
                            stat.changeType === 'increase'
                              ? 'text-green-600'
                              : 'text-red-600'
                          }`}
                        >
                          <TrendingUp
                            className={`h-4 w-4 flex-shrink-0 self-center ${
                              stat.changeType === 'decrease'
                                ? 'rotate-180'
                                : ''
                            }`}
                          />
                          <span className="sr-only">
                            {stat.changeType === 'increase'
                              ? 'Increased'
                              : 'Decreased'}{' '}
                            by
                          </span>
                          {stat.change}
                        </div>
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              最近活动
            </h3>
          </div>
          <ul className="divide-y divide-gray-200">
            {recentActivity.map((activity) => (
              <li key={activity.id} className="px-4 py-4 sm:px-6">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div
                      className={`h-8 w-8 rounded-full flex items-center justify-center ${
                        activity.type === 'upload'
                          ? 'bg-blue-100 text-blue-600'
                          : activity.type === 'favorite'
                          ? 'bg-red-100 text-red-600'
                          : 'bg-green-100 text-green-600'
                      }`}
                    >
                      {activity.type === 'upload' && <Cloud className="h-4 w-4" />}
                      {activity.type === 'favorite' && <Heart className="h-4 w-4" />}
                      {activity.type === 'update' && <Activity className="h-4 w-4" />}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">
                      {activity.description}
                    </p>
                    <p className="text-sm text-gray-500">
                      {activity.target}
                    </p>
                  </div>
                  <div className="flex-shrink-0 text-sm text-gray-500">
                    {activity.time}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Stats */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">快速统计</h3>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">存储空间使用</span>
                <span className="text-gray-900 font-medium">68%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-indigo-600 h-2 rounded-full"
                  style={{ width: '68%' }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">本月上传</span>
                <span className="text-gray-900 font-medium">18/50</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: '36%' }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">心情记录</span>
                <span className="text-gray-900 font-medium">7/7</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-purple-500 h-2 rounded-full"
                  style={{ width: '100%' }}
                />
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <h4 className="text-sm font-medium text-gray-900 mb-3">快捷操作</h4>
            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                <Image className="h-4 w-4 mr-2" />
                上传照片
              </button>
              <button className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                <Heart className="h-4 w-4 mr-2" />
                查看收藏
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
