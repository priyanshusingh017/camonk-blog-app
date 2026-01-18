import { useState } from 'react'
import type { FormEvent } from 'react'
import { useCreateBlog } from './hooks'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Textarea } from '../../components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'

interface CreateBlogFormProps {
  onCreated: (id: number) => void
}

export function CreateBlogForm({ onCreated }: CreateBlogFormProps) {
  const [title, setTitle] = useState('')
  const [categories, setCategories] = useState('')
  const [description, setDescription] = useState('')
  const [coverImage, setCoverImage] = useState('')
  const [content, setContent] = useState('')

  const {
    mutateAsync,
    isPending,
    isError,
    error,
  } = useCreateBlog((blog) => {
    onCreated(blog.id)
  })

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()

    if (!title.trim() || !description.trim() || !content.trim()) {
      return
    }

    const categoryArray = categories
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean)

    const result = await mutateAsync({
      title: title.trim(),
      description: description.trim(),
      content: content.trim(),
      coverImage: coverImage.trim(),
      category: categoryArray.length ? categoryArray : ['GENERAL'],
    })

    setTitle('')
    setCategories('')
    setDescription('')
    setCoverImage('')
    setContent('')

    onCreated(result.id)
  }

  return (
    <Card className="border-slate-800 bg-slate-900/80">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Create New Blog</CardTitle>
        <p className="text-xs text-slate-400">
          Fill in the details to add a new blog post.
        </p>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col space-y-3 text-sm"
        >
          <div className="space-y-1.5">
            <label
              htmlFor="title"
              className="text-xs font-medium text-slate-300"
            >
              Title
            </label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="The future of fintech in 2026"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="categories"
              className="text-xs font-medium text-slate-300"
            >
              Categories
            </label>
            <Input
              id="categories"
              value={categories}
              onChange={(e) => setCategories(e.target.value)}
              placeholder="FINANCE, TECH"
            />
            <p className="text-[11px] text-slate-500">
              Separate multiple categories with commas.
            </p>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="description"
              className="text-xs font-medium text-slate-300"
            >
              Short Description
            </label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="A quick summary that appears in the list on the left."
              required
              rows={2}
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="coverImage"
              className="text-xs font-medium text-slate-300"
            >
              Cover Image URL
            </label>
            <Input
              id="coverImage"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              placeholder="https://images.pexels.com/..."
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="content"
              className="text-xs font-medium text-slate-300"
            >
              Content
            </label>
            <Textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write the full blog content here..."
              required
              rows={5}
            />
          </div>

          {isError ? (
            <p className="text-xs text-red-300">Failed to create blog. {error?.message}</p>
          ) : null}

          <div className="mt-auto flex items-center justify-end gap-2 pt-1">
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Creating...' : 'Create Blog'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
