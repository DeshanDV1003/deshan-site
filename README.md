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
