# CA Monk Blog App – Reviewer Notes

This file is a short guide for reviewers of my submission.

## Overview

A React + TypeScript blog application built for the CA Monk assignment. It shows a list of blogs, a detailed view, and a form to create new blogs, all backed by a JSON Server API and managed with TanStack React Query.

## How to Run

1. Install dependencies
   ```bash
   npm install
   ```
2. Start JSON Server (backend API)
   ```bash
   npm run server
   ```
   - API: http://localhost:3001
3. Start the frontend (in a second terminal)
   ```bash
   npm run dev
   ```
   - App: usually http://localhost:5173

## Tech Stack

- React 19 + TypeScript
- Vite
- TanStack React Query
- Tailwind CSS v4
- shadcn-style UI primitives (`Card`, `Button`, `Input`, `Textarea`, `Badge`, `Skeleton` in `src/components/ui`)
- JSON Server with `db.json`

## Implementation Highlights

- **Data layer**
  - `src/features/blogs/api.ts`: typed functions for `GET /blogs`, `GET /blogs/:id`, `POST /blogs`.
  - `src/features/blogs/hooks.ts`: React Query hooks (`useBlogs`, `useBlog`, `useCreateBlog`) + query keys.
  - `src/features/blogs/types.ts`: `Blog` interface; `db.json` IDs are numeric to match.

- **Screens / Components**
  - `BlogList`: uses `useBlogs` to show all blogs with category badges, dates, and descriptions; includes loading skeletons, error, and empty states.
  - `BlogDetail`: uses `useBlog` to show cover image, metadata, description, and full content; handles no-selection, loading, and error states.
  - `CreateBlogForm`: uses `useCreateBlog` mutation; validates inputs, parses comma-separated categories, resets on success, and selects the new blog.
  - Layout in `src/App.tsx`: two-column on desktop (list + detail/form), stacked on small screens.

- **UX & Styling**
  - Dark theme with Tailwind utilities.
  - Modern button styling (gradient, hover/active, focus rings).
  - Skeleton loaders for smoother perceived performance.
  - Labels in the form wired with `htmlFor`/`id` for better accessibility.

## Notes

- All data fetching and mutations go through TanStack React Query.
- The original assignment README is kept intact at the repo root; this file and IMPLEMENTATION.md describe my specific solution.
