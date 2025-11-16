# Next.js Application

This project is built using **Next.js** (React 18), featuring the **App Router**, **TypeScript**, **Axios** for data fetching, and **shadcn/ui** for reusable UI components.

---

## Tech Stack

| Technology      | Description |
|-----------------|-------------|
| **Next.js**     | React framework for SSR, SSG, routing & API handling |
| **React 18**    | UI library with concurrent rendering & server components |
| **TypeScript**  | Static typing for better developer experience |
| **Axios**       | Promise-based HTTP client for API requests |
| **shadcn/ui**   | Re-usable, themeable component library built on Radix UI |
| **Tailwind CSS**| Utility-first styling framework |

---

## Getting Started

### Prerequisites
- Node.js (v18 or later recommended)
- npm / yarn / pnpm / bun

### Installation
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

## Development Server
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

#### Open http://localhost:3000 in your browser.
#### Start editing the homepage at app/page.tsx. The page auto-updates on save.

## Project Structure
```bash
├── app/                 # App Router: pages, layouts, routes
│   ├── layout.tsx       # Root layout (wraps all pages)
│   ├── page.tsx         # Homepage
│   └── (routes)/        # Grouped route segments
├── components/          # Reusable UI components (shadcn/ui + custom)
├── lib/                 # Utilities, helpers, API clients
├── public/              # Static assets (images, fonts, etc.)
└── styles/              # Global styles & Tailwind config
```

## API Integration with Axios
### 1. Axios Instance (lib/api.ts)
```ts
import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 5000,
});

export default api;
```

### 2. Use in a Server Component
```jsx
import api from "@/lib/api";

export default async function DataPage() {
  const { data } = await api.get("/endpoint");
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
```


## Environment Variables
```ts
Create .env.local:
envNEXT_PUBLIC_API_URL=https://your-api-url-here.com
Note: Prefix with NEXT_PUBLIC_ to expose to the browser.
```

## UI Components with shadcn/ui
### Initialize
npx shadcn-ui@latest init
### Add a Component
npx shadcn-ui@latest add button
### Example Usage
import { Button } from "@/components/ui/button";

export default function Example() {
  return <Button variant="default">Click me</Button>;
}

## Browse components: https://ui.shadcn.com

## Build for Production
npm run build
npm start

## Deploy on Vercel
One-Click Deploy
Deploy with Vercel
CLI
bashnpm i -g vercel
vercel

## Resources

#### Next.js Docs – nextjs.org/docs
#### React Docs – react.dev
#### shadcn/ui – ui.shadcn.com
#### Axios Docs – axios-http.com
#### Tailwind CSS – tailwindcss.com
