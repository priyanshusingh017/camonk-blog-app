# CA Monk Blog App – Implementation Notes

This document describes my implementation for the CA Monk Blog Application assignment. It is separate from the original assignment README.

## Tech Stack

- React 19 (functional components + hooks)
- TypeScript
- Vite
- TanStack React Query
- Tailwind CSS v4
- shadcn-style UI components (custom `Card`, `Button`, `Input`, `Textarea`, `Badge`, `Skeleton` under `src/components/ui`)
- JSON Server (mock REST API) using `db.json`

## How to Run the Project

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the JSON Server (backend API):
   ```bash
   npm run server
   ```
   The API runs on `http://localhost:3001`.

3. In a second terminal, start the React dev server:
   ```bash
   npm run dev
   ```
   Open the URL shown in the terminal (usually `http://localhost:5173`).

## Features Implemented (Mapped to Assignment)

### 1. Get All Blogs (`GET /blogs`)

- Endpoint implemented in `src/features/blogs/api.ts` (`fetchBlogs`).
- Wrapped with TanStack Query in the `useBlogs` hook (`src/features/blogs/hooks.ts`).
- `BlogList` (`src/features/blogs/BlogList.tsx`) displays:
  - Category badges
  - Title and short description
  - Published date
- Handles:
  - Loading: skeleton cards
  - Error: red error card
  - Empty state: message suggesting to create the first blog.

### 2. Get Blog by ID (`GET /blogs/:id`)

- Endpoint implemented in `api.ts` (`fetchBlogById`).
- Hook: `useBlog` in `hooks.ts`, with `enabled: id != null`.
- `BlogDetail` (`src/features/blogs/BlogDetail.tsx`) shows:
  - Cover image (if provided)
  - Title, categories, formatted date
  - Short description and full content
- Handles:
  - No selection: dashed placeholder card asking the user to pick a blog
  - Loading: detailed skeleton layout
  - Error: red error card

### 3. Create a New Blog (`POST /blogs`)

- Endpoint implemented in `api.ts` (`createBlog`), which:
  - Accepts title, category array, description, coverImage, and content
  - Adds an ISO date before saving
- Mutation hook: `useCreateBlog` in `hooks.ts`:
  - Uses TanStack `useMutation`
  - Invalidates the "all blogs" query and the new blog’s detail query
  - Calls an optional `onSuccess` callback with the created blog
- `CreateBlogForm` (`src/features/blogs/CreateBlogForm.tsx`):
  - Form fields: title, categories (comma-separated), short description, cover image URL, and content
  - Basic validation: required title, description, and content
  - Converts the categories input into a `string[]` and falls back to `GENERAL` if empty
  - Resets the form on success and selects the newly created blog
  - Shows an error message if the mutation fails

## UI & Styling

- Dark theme built with Tailwind CSS v4 and the `@tailwindcss/postcss` plugin (`postcss.config.js`, `tailwind.config.js`).
- Global styles in `src/index.css` with Tailwind’s base and utility layers.
- Layout:
  - `src/App.tsx` uses a responsive grid:
    - Desktop: blog list on the left, blog detail + create form on the right
    - Mobile: sections stack vertically
- Reusable UI primitives in `src/components/ui/`:
  - `Card`, `CardHeader`, `CardTitle`, `CardContent`
  - `Button` with a gradient primary style, outline/ghost variants, and focus ring
  - `Input` and `Textarea` with a consistent dark theme and focus styles
  - `Badge` for categories
  - `Skeleton` for loading states

## State Management & Data Layer

- `src/main.tsx` sets up a shared `QueryClient` and wraps the app in `QueryClientProvider`.
- `src/features/blogs/hooks.ts` groups all blog-related React Query hooks and query keys.
- All server interactions (GET/POST) are typed and live in `src/features/blogs/api.ts`.
- `db.json` seeds a set of example blog posts; IDs are numeric to match the `Blog` TypeScript interface in `src/features/blogs/types.ts`.

## Small Details & Polish

- Labels in `CreateBlogForm` use `htmlFor`/`id` so clicking labels focuses the right input.
- Dates are formatted with `toLocaleDateString` for a readable UI.
- Button and card hover/active styles give the UI a slightly modern, interactive feel while staying clean.

You can point reviewers to this file alongside the original README to quickly understand what was implemented and how the code is structured.
