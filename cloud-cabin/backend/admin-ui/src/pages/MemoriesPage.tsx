import { useState } from 'react'
import { useQuery } from 'react-query'
import {
  Search,
  Filter,
  Grid,
  List,
  Plus,
  Heart,
  Calendar,
  Tag,
  MoreHorizontal,
  Trash2,
  Edit,
  ExternalLink,
} from 'lucide-react'
import { memoriesApi } from '../lib/api'
import toast from 'react-hot-toast'
import type { Memory } from '../types'

export default function MemoriesPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [filterOpen, setFilterOpen] = useState(false)

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['memories'],
    queryFn: async () => {
      const response = await memoriesApi.getAll()
      return response.data.data
    },
  })

  const handleDelete = async (id: number) => {
    if (!confirm('确定要删除这个回忆吗？')) return

    try {
      await memoriesApi.delete(id)
      toast.success('回忆已删除')
      refetch()
    } catch (error) {
      toast.error('删除失败')
    }
  }

  const filteredMemories = data?.memories?.filter((memory: Memory) => {
    if (!searchQuery) return true
    const query = searchQuery.toLowerCase()
    return (
      memory.description.toLowerCase().includes(query) ||
      memory.tags.some((tag) => tag.toLowerCase().includes(query))
    )
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">回忆管理</h1>
          <p className="mt-1 text-sm text-gray-500">
            管理所有珍贵的回忆和照片
          </p>
        </div>

        <button
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          添加回忆
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="搜索回忆..."
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className={`inline-flex items-center px-3 py-2 border rounded-lg text-sm font-medium ${
              filterOpen
                ? 'border-indigo-500 text-indigo-600 bg-indigo-50'
                : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50'
            }`}
          >
            <Filter className="h-4 w-4 mr-2" />
            筛选
          </button>

          <div className="border-l border-gray-300 h-6 mx-2" />

          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg ${
              viewMode === 'grid'
                ? 'bg-indigo-100 text-indigo-600'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Grid className="h-5 w-5" />
          </button>

          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg ${
              viewMode === 'list'
                ? 'bg-indigo-100 text-indigo-600'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <List className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
        </div>
      ) : error ? (
        <div className="text-center py-12">
          <p className="text-red-500">加载失败，请重试</p>
          <button
            onClick={() => refetch()}
            className="mt-4 text-indigo-600 hover:text-indigo-500"
          >
            重试
          </button>
        </div>
      ) : filteredMemories?.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">还没有回忆，添加一个吧！</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredMemories?.map((memory: Memory) => (
            <div
              key={memory.id}
              className="group bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden"
            >
              <div className="aspect-square relative">
                <img
                  src={memory.image_url}
                  alt={memory.description}
                  className="w-full h-full object-cover"
                />
                {memory.is_favorite && (
                  <div className="absolute top-2 left-2">
                    <Heart className="h-5 w-5 text-red-500 fill-red-500" />
                  </div>
                )}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => window.open(memory.image_url, '_blank')}
                      className="p-2 bg-white rounded-full hover:bg-gray-100"
                    >
                      <ExternalLink className="h-4 w-4 text-gray-700" />
                    </button>
                    <button
                      className="p-2 bg-white rounded-full hover:bg-gray-100"
                    >
                      <Edit className="h-4 w-4 text-gray-700" />
                    </button>
                    <button
                      onClick={() => handleDelete(memory.id)}
                      className="p-2 bg-white rounded-full hover:bg-gray-100"
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <p className="text-sm text-gray-700 line-clamp-2">{memory.description}</p>
                <div className="mt-2 flex items-center text-xs text-gray-500">
                  <Calendar className="h-3 w-3 mr-1" />
                  {new Date(memory.happened_at).toLocaleDateString('zh-CN')}
                </div>
                <div className="mt-2 flex flex-wrap gap-1">
                  {memory.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-100 text-indigo-800"
                    >
                      <Tag className="h-3 w-3 mr-1" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <ul className="divide-y divide-gray-200">
            {filteredMemories?.map((memory: Memory) => (
              <li key={memory.id} className="p-4 hover:bg-gray-50">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0 h-16 w-16">
                    <img
                      src={memory.image_url}
                      alt={memory.description}
                      className="h-16 w-16 rounded-lg object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {memory.description}
                    </p>
                    <div className="mt-1 flex items-center text-xs text-gray-500">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(memory.happened_at).toLocaleDateString('zh-CN')}
                      {memory.is_favorite && (
                        <>
                          <span className="mx-2">•</span>
                          <Heart className="h-3 w-3 text-red-500 inline fill-red-500" />
                        </>
                      )}
                    </div>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {memory.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-100 text-indigo-800"
                        >
                          {tag}
                        </span>
                      ))}
                      {memory.tags.length > 3 && (
                        <span className="text-xs text-gray-500">+{memory.tags.length - 3}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => window.open(memory.image_url, '_blank')}
                      className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </button>
                    <button
                      className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(memory.id)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
