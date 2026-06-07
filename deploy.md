# NavPahal Cloudflare Deployment Guide

This guide details how to deploy the **NavPahal** social impact platform to Cloudflare's serverless edge infrastructure:
1. **Frontend**: Next.js 15/16 App Router on **Cloudflare Pages**
2. **Backend**: Hono REST API on **Cloudflare Workers**
3. **Database**: SQLite on **Cloudflare D1**
4. **Storage**: Asset uploads on **Cloudflare R2**

---

## Technical Architecture Overview

```mermaid
graph TD
    User([User's Browser]) -->|Loads HTML/CSS| Pages[Cloudflare Pages: Next.js Frontend]
    User -->|Submits Forms / Fetches Blog| Workers[Cloudflare Workers: Hono Backend API]
    Pages -->|Server Side Rendering| Workers
    Workers -->|SQL Queries| D1[(Cloudflare D1 SQLite Database)]
    Workers -->|Saves Uploads| R2[(Cloudflare R2 Storage Bucket)]
```

---

## Step 1: Create and Initialize D1 Database

1. Install Wrangler globally if you haven't already:
   ```bash
   npm install -g wrangler
   ```

2. Log in to your Cloudflare account via CLI:
   ```bash
   wrangler login
   ```

3. Create your D1 Database:
   ```bash
   wrangler d1 create navpahal-db
   ```
   *Note: This command will output your database details and its `database_id` (a UUID). Keep note of this UUID.*

4. Bind D1 to the wrangler configurations:
   - Edit the root `wrangler.toml` (for Next.js frontend) and replace `YOUR_D1_DATABASE_ID` with your new database UUID.
   - Edit `backend/wrangler.toml` (for Hono backend worker) and replace `YOUR_D1_DATABASE_ID` with the same database UUID.

5. Execute the D1 schema migrations to initialize all tables:
   ```bash
   wrangler d1 migrations apply navpahal-db --remote
   ```
   *This applies the tables defined in `migrations/0001_initial_schema.sql` to your live Cloudflare database, including users, volunteers, events, contact logs, stats, and blog CMS.*

---

## Step 2: Create R2 Storage Bucket

Create the R2 bucket which will store user-uploaded images, certificates, and campaign banners:
```bash
wrangler r2 bucket create navpahal-assets
```
*Note: This bucket name matches the binding name in both `wrangler.toml` files.*

---

## Step 3: Deploy the Hono Backend Worker

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Deploy the backend API to Cloudflare Workers:
   ```bash
   npm run deploy
   ```
   *This minifies and bundles your TypeScript Hono app and uploads it to Cloudflare. It will output your live Hono API URL (e.g., `https://navpahal-backend-api.yourusername.workers.dev`).*

---

## Step 4: Configure Frontend Environment Variables

Next.js will use environment variables to direct forms to Hono and authenticate widgets:

1. Locate your Next.js project root directory.
2. Configure environment variables in the Cloudflare Pages dashboard under **Settings > Environment Variables**, or add them to your build config:
   - `NEXT_PUBLIC_API_URL`: Set this to your Hono Workers live URL (e.g., `https://navpahal-backend-api.yourusername.workers.dev`).
   - `RESEND_API_KEY`: Get a free API key from [Resend](https://resend.com) to enable email alerts.
   - `TURNSTILE_SECRET_KEY`: Get Turnstile keys from your Cloudflare dashboard under Turnstile settings.
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY`: Set this to your Turnstile Site Key.

*Note: For testing, the site key is set by default to `1x00000000000000000000AA` (testing key which always passes validation).*

---

## Step 5: Build and Deploy the Next.js Frontend

We compile Next.js into Cloudflare Pages compatible Edge assets using the `@cloudflare/next-on-pages` bundler:

1. Install build requirements in Next.js project:
   ```bash
   npm install
   ```

2. Run compilation using next-on-pages:
   ```bash
   npx @cloudflare/next-on-pages
   ```

3. Deploy the compiled assets directly to Cloudflare Pages:
   ```bash
   npx wrangler pages deploy .vercel/output
   ```
   *This creates a new Pages deployment on Cloudflare. The CLI will provide the unique live URL for your production-ready NavPahal website!*

---

## Local Development & Emulation

You can run both systems locally in parallel:

1. **Hono Backend emulated locally**:
   ```bash
   cd backend
   wrangler dev
   ```
   *This starts the Hono API on `http://localhost:8787` with local D1 emulation.*

2. **Next.js Frontend emulated locally**:
   ```bash
   npm run dev
   ```
   *Starts Next.js on `http://localhost:3000`. By default, Next.js falls back to local file storage `data/db.json` for easy dev testing, but if you define `NEXT_PUBLIC_API_URL=http://localhost:8787`, it will fetch from Hono.*
