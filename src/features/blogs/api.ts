import type { Blog } from './types'

const API_BASE_URL = 'http://localhost:3001'

export async function fetchBlogs(): Promise<Blog[]> {
  const response = await fetch(`${API_BASE_URL}/blogs`)
  if (!response.ok) {
    throw new Error('Failed to fetch blogs')
  }
  return response.json()
}

export async function fetchBlogById(id: number): Promise<Blog> {
  const response = await fetch(`${API_BASE_URL}/blogs/${id}`)
  if (!response.ok) {
    throw new Error('Failed to fetch blog')
  }
  return response.json()
}

export interface CreateBlogInput {
  title: string
  category: string[]
  description: string
  coverImage: string
  content: string
}

export async function createBlog(input: CreateBlogInput): Promise<Blog> {
  const body = {
    ...input,
    date: new Date().toISOString(),
  }

  const response = await fetch(`${API_BASE_URL}/blogs`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    throw new Error('Failed to create blog')
  }

  return response.json()
}
