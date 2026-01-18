import { useBlog } from './hooks'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'
import { Skeleton } from '../../components/ui/skeleton'

interface BlogDetailProps {
  selectedId: number | null
}

export function BlogDetail({ selectedId }: BlogDetailProps) {
  const { data, isLoading, isError, error } = useBlog(selectedId)

  if (selectedId == null) {
    return (
      <Card className="flex h-full items-center justify-center border-dashed border-slate-700 bg-slate-900/40">
        <CardContent className="text-center text-sm text-slate-400">
          Select a blog from the left to view its details.
        </CardContent>
      </Card>
    )
  }

  if (isLoading) {
    return (
      <Card className="h-full">
        <Skeleton className="h-56 w-full rounded-t-xl" />
        <div className="space-y-4 p-6">
          <Skeleton className="h-6 w-56" />
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-40 w-full" />
        </div>
      </Card>
    )
  }

  if (isError || !data) {
    return (
      <Card className="border-red-500/40 bg-red-950/40">
        <CardContent className="p-6 text-sm text-red-100">
          Failed to load blog details. {error?.message}
        </CardContent>
      </Card>
    )
  }

  const formattedDate = new Date(data.date).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })

  return (
    <Card className="flex h-full flex-col overflow-hidden border-slate-800 bg-slate-900/80">
      {data.coverImage ? (
        <div className="h-56 w-full overflow-hidden bg-slate-900">
          <img
            src={data.coverImage}
            alt={data.title}
            className="h-full w-full object-cover"
          />
        </div>
      ) : null}
      <CardHeader className="space-y-3">
        <CardTitle className="text-2xl font-semibold text-slate-50">
          {data.title}
        </CardTitle>
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <div className="flex flex-wrap gap-1">
            {data.category.map((c) => (
              <Badge key={c}>{c}</Badge>
            ))}
          </div>
          <span className="mx-1 text-slate-600">•</span>
          <span>{formattedDate}</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 overflow-y-auto pb-6 text-sm leading-relaxed text-slate-200">
        <p className="text-slate-300">{data.description}</p>
        <div className="h-px w-full bg-slate-800" />
        <p className="whitespace-pre-line">{data.content}</p>
      </CardContent>
    </Card>
  )
}
