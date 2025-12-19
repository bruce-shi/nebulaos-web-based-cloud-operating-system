# Nebula OS

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/bruce-shi/nebulaos-web-based-cloud-operating-system)

A production-ready full-stack starter template built on Cloudflare Workers and Pages. Features a modern React frontend with Tailwind CSS, shadcn/ui components, Hono API backend, TanStack Query, and seamless TypeScript integration.

## 🚀 Features

- **Full-Stack Ready**: React 18 frontend + Hono backend with API routes
- **Modern UI**: shadcn/ui components, Tailwind CSS with custom design system, dark/light theme support
- **Developer Experience**: Vite hot reload, TypeScript end-to-end, error boundaries, client error reporting
- **Performance**: Cloudflare Workers/Pages optimized, automatic static asset handling
- **State Management**: TanStack Query for data fetching/caching, Zustand support
- **Responsive Layout**: Collapsible sidebar, mobile-first design
- **Production Features**: CORS, logging, health checks, SPA routing fallback
- **Easy Customization**: Modular file structure, dynamic route loading

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, shadcn/ui, Lucide icons, Framer Motion, Sonner toasts
- **Backend**: Hono, Cloudflare Workers, Workers KV/DO ready
- **Data/UI**: TanStack Query, React Router, React Hook Form, Zod validation
- **Utilities**: clsx, tailwind-merge, Immer, date-fns, Recharts
- **Build/Deploy**: Bun, Wrangler, Cloudflare Pages/Workers

## ⚡ Quick Start

1. **Clone & Install**:
   ```bash
   git clone <your-repo-url>
   cd nebula-os--u7evwz6s4l6phlxefhxr
   bun install
   ```

2. **Generate Worker Types** (one-time):
   ```bash
   bun run cf-typegen
   ```

3. **Development**:
   ```bash
   bun dev
   ```
   Opens at `http://localhost:3000` (or `$PORT`).

4. **Build for Production**:
   ```bash
   bun run build
   ```

## 🧪 Development Workflow

- **Frontend**: Edit `src/` files. Hot reloads automatically.
- **Backend Routes**: Add API routes in `worker/userRoutes.ts`. Reloads dynamically in dev.
- **Custom Components**: Use shadcn CLI via `components.json` config.
- **Linting**: `bun lint`
- **Preview**: `bun preview`

Key directories:
- `src/`: React app (pages, components, hooks)
- `worker/`: Hono API (add routes to `userRoutes.ts`)
- `shared/`: TypeScript path for shared types/utils

## 🚀 Deployment

Deploy to Cloudflare Pages/Workers with one command:

```bash
bun run deploy
```

Or manually:
1. Ensure [Wrangler](https://developers.cloudflare.com/workers/wrangler/install/) is installed and logged in: `wrangler login`
2. `bun run build`
3. `wrangler deploy`

For Pages: Use the [Cloudflare dashboard](https://dash.cloudflare.com) or Git integration.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/bruce-shi/nebulaos-web-based-cloud-operating-system)

**Config**: `wrangler.jsonc` handles assets, SPA fallback, and API routing (`/api/*`).

## 📚 Project Structure

```
.
├── src/              # React frontend
│   ├── components/   # UI components (shadcn/ui + custom)
│   ├── pages/        # Route pages
│   ├── hooks/        # Custom hooks
│   └── lib/          # Utilities
├── worker/           # Hono API backend
├── tailwind.config.js # Custom Tailwind theme
├── vite.config.ts    # Vite + Cloudflare plugin
└── wrangler.jsonc    # Cloudflare config
```

## 🤝 Contributing

1. Fork & clone
2. `bun install`
3. Create feature branch: `git checkout -b feature/my-feature`
4. Commit: `git commit -m "Add feature"`
5. Push & PR

Lint with ESLint. Use semantic commits.

## 🔒 License

MIT License. See [LICENSE](LICENSE) for details.

## 🙌 Support

Built with ❤️ for Cloudflare developers. Questions? Open an issue.

---

*Powered by Cloudflare Workers & Pages*