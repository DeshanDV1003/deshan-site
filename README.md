# deshan-site

Personal website of **Deshan Vimukthi De Silva**, Software Engineer.

- **Next.js 15** (App Router) on **Vercel**: pages, blog, admin dashboard and API routes
- **PostgreSQL** on **Render**: contact messages, blog posts, editable content, page-view analytics
- Contact form saves to Postgres and emails via EmailJS

## Environment variables

| Name | Purpose |
|---|---|
| `DATABASE_URL` | Render Postgres external connection string |
| `JWT_SECRET` | 32+ random characters, signs the admin session |
| `ADMIN_PASSWORD` | Password for `/admin` |
| `NEXT_PUBLIC_SITE_URL` | Public URL, used for SEO tags and the sitemap |

Tables are created and seeded automatically on first request.

## Develop

```bash
npm install
npm run dev
```

## Updating content from the repo

Experience, projects and achievements live in `src/lib/seed.ts`. On each deploy the site syncs that file into Postgres:

- **Add** an entry, push, and it appears on the live site.
- **Edit** an entry, raise its `rev` number (for example `rev: 2` to `rev: 3`), and push. The new text replaces the live copy.
- Entries you delete in `/admin` stay deleted.

You can also edit everything directly at `/admin` without a deploy.
