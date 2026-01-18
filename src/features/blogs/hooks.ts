import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createBlog, fetchBlogById, fetchBlogs } from './api'
import type { Blog } from './types'

export const blogsKeys = {
  all: ['blogs'] as const,
  detail: (id: number) => ['blogs', id] as const,
}

export function useBlogs() {
  return useQuery({
    queryKey: blogsKeys.all,
    queryFn: fetchBlogs,
  })
}

export function useBlog(id: number | null) {
  return useQuery<Blog, Error>({
    queryKey: id ? blogsKeys.detail(id) : blogsKeys.all,
    queryFn: () => {
      if (id == null) throw new Error('No blog id provided')
      return fetchBlogById(id)
    },
    enabled: id != null,
  })
}

export function useCreateBlog(onSuccess?: (blog: Blog) => void) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createBlog,
    onSuccess: (blog: Blog) => {
      queryClient.invalidateQueries({ queryKey: blogsKeys.all })
      if (blog.id) {
        queryClient.invalidateQueries({ queryKey: blogsKeys.detail(blog.id) })
      }
      onSuccess?.(blog)
    },
  })
}
