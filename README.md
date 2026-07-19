# AimanDev — Portfolio

Personal portfolio website for Aiman, a Fullstack Developer based in Malaysia.
Built with Next.js 16, Tailwind CSS v4, Framer Motion, and Sanity CMS.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **UI**: React 19, Tailwind CSS v4, Framer Motion
- **CMS**: Sanity (headless CMS for About, Projects, Blog)
- **Contact Form**: Resend
- **Deployment**: Vercel
- **Language**: TypeScript

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ and npm
- [Sanity](https://sanity.io/) account (free tier works)
- [Resend](https://resend.com/) account (optional — only needed for contact form)

## Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Then fill in the values in `.env.local` (see [Environment Variables](#environment-variables) below).

4. **Run the development servers**

   You need **two terminals** — one for Next.js, one for Sanity Studio:

   ```bash
   # Terminal 1 — Next.js (http://localhost:3000)
   npm run dev

   # Terminal 2 — Sanity Studio (http://localhost:3333)
   npx sanity dev
   ```

5. **Open your browser**

   - Next.js site: [http://localhost:3000](http://localhost:3000)
   - Sanity Studio: [http://localhost:3333](http://localhost:3333)

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Yes | Your Sanity project ID (from sanity.io/manage) |
| `NEXT_PUBLIC_SANITY_DATASET` | No | Sanity dataset name (defaults to `production`) |
| `RESEND_API_KEY` | No | Resend API key for contact form emails |
| `CONTACT_EMAIL` | No | Email address to receive contact form messages |

## Sanity CMS

### Creating a Sanity Project

1. Go to [sanity.io/manage](https://sanity.io/manage) and create a new project
2. Copy the **Project ID** from the project settings
3. Add it to your `.env.local` as `NEXT_PUBLIC_SANITY_PROJECT_ID`
4. Run `npx sanity dev` to open Sanity Studio

### Content Types

The site uses three content types in Sanity:

- **About** — Your bio, tagline, headline, philosophy, experience timeline, stats, skills, and social links
- **Project** — Portfolio projects with title, slug, category, description, tags, images, and links
- **Blog Post** — Articles with title, slug, excerpt, tags, cover image, and rich text body

### Adding Content

Open Sanity Studio at [http://localhost:3333](http://localhost:3333) and create documents:

1. **About** — Create one About document with your bio and experience
2. **Projects** — Add project documents (make sure to set the slug)
3. **Blog Posts** — Add post documents with published dates

The site falls back to placeholder data if no Sanity content exists.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository
3. Add environment variables in the Vercel dashboard (same as `.env.local`)
4. Deploy

Vercel will automatically detect Next.js and configure the build.

### Other Platforms

This is a standard Next.js project. You can deploy to any platform that supports Node.js:

```bash
npm run build
npm start
```

## Project Structure

```
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── about/        # About page (Sanity-powered)
│   │   ├── blog/         # Blog listing + detail pages
│   │   ├── projects/     # Projects listing + detail pages
│   │   ├── contact/      # Contact form (Resend)
│   │   └── api/          # API routes
│   ├── components/       # React components
│   └── lib/              # Utilities, Sanity client, queries, constants
├── sanity/               # Sanity Studio config and schemas
├── public/               # Static assets
└── .env.local            # Environment variables (not committed)
```

## License

This project is for personal use. Feel free to use it as inspiration for your own portfolio.
