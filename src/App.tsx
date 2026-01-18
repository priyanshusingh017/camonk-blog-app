import { useState } from 'react'
import { BlogList } from './features/blogs/BlogList'
import { BlogDetail } from './features/blogs/BlogDetail'
import { CreateBlogForm } from './features/blogs/CreateBlogForm'

function App() {
  const [selectedId, setSelectedId] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-400">
              CA MONK
            </p>
            <h1 className="text-xl font-semibold text-slate-50 md:text-2xl">CA Monk Blog</h1>
            <p className="mt-1 text-xs text-slate-400 md:text-sm">
              Stay updated with the latest trends in finance, accounting, and career growth.
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 md:grid-cols-[minmax(260px,320px)_1fr] md:px-8 md:py-8">
        <section className="space-y-4">
          <div className="flex items-center justify-between text-xs font-medium text-slate-400">
            <span className="uppercase tracking-[0.2em] text-indigo-400">Latest Articles</span>
          </div>
          <div className="max-h-[70vh] space-y-3 overflow-y-auto pr-1">
            <BlogList
              selectedId={selectedId}
              onSelect={(id) => setSelectedId(id)}
            />
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <BlogDetail selectedId={selectedId} />
          <CreateBlogForm onCreated={(id) => setSelectedId(id)} />
        </section>
      </main>
    </div>
  )
}

export default App
