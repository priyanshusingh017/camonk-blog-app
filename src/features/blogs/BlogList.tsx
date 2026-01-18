import type { Blog } from './types'
import { useBlogs } from './hooks'
import { Card, CardContent } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'
import { Skeleton } from '../../components/ui/skeleton'

interface BlogListProps {
  selectedId: number | null
  onSelect: (id: number) => void
}

function BlogCard({ blog, isSelected, onClick }: { blog: Blog; isSelected: boolean; onClick: () => void }) {
  const formattedDate = new Date(blog.date).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })

  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left transition-transform ${isSelected ? 'scale-[1.01]' : 'hover:scale-[1.01]'}`}
    >
      <Card
        className={`w-full border-slate-800 bg-slate-900/80 px-4 py-3 ${
          isSelected ? 'border-indigo-500/70 shadow-lg shadow-indigo-500/20' : 'hover:border-slate-700'
        }`}
      >
        <CardContent className="space-y-2 p-0">
          <div className="flex items-center justify-between text-xs font-medium">
            <div className="flex flex-wrap gap-1">
              {blog.category.map((c) => (
                <Badge key={c}>{c}</Badge>
              ))}
            </div>
            <span className="text-slate-400">{formattedDate}</span>
          </div>
          <div>
            <h3 className="line-clamp-1 text-sm font-semibold text-slate-50">{blog.title}</h3>
            <p className="mt-1 line-clamp-2 text-xs text-slate-400">{blog.description}</p>
          </div>
        </CardContent>
      </Card>
    </button>
  )
}

export function BlogList({ selectedId, onSelect }: BlogListProps) {
  const { data, isLoading, isError, error } = useBlogs()

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-24 w-full rounded-xl" />
        ))}
      </div>
    )
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-red-500/40 bg-red-950/40 p-4 text-sm text-red-100">
        Failed to load blogs. {error?.message}
      </div>
    )
  }

  if (!data || data.length === 0) {
    return <div className="text-sm text-slate-400">No blogs yet. Create your first blog on the right.</div>
  }

  return (
    <div className="space-y-3">
      {data.map((blog) => (
        <BlogCard
          key={blog.id}
          blog={blog}
          isSelected={blog.id === selectedId}
          onClick={() => onSelect(blog.id)}
        />
      ))}
    </div>
  )
}
