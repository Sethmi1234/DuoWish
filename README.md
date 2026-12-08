# CardTogether ❤️

**Create something beautiful, together.**

CardTogether is a real-time collaborative greeting card design platform built for couples, friends, and loved ones separated by distance. Two people can open the same private design room, see each other's live cursors and active page presence, add photos, personal wishes, and Christmas illustrations simultaneously, hide a secret wax-seal message, wrap the finished card in an interactive digital envelope, and export print-ready PNGs or multi-page PDFs.

The initial release focuses on **Christmas cards** across 6 categories (*Romantic, Cute, Minimal, Traditional, Funny, Photo*) with an extensible `OccasionType` architecture ready for *Valentine's Day, Anniversaries, Birthdays, and Weddings*.

---

## Tech Stack

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, shadcn/ui-style Radix primitives, Lucide icons
- **Canvas Editor:** React-Konva & Konva.js (front & inside spreads, drag/resize/rotate, inline text editing, layers, zoom, keyboard shortcuts)
- **Real-Time Collaboration:** Liveblocks (`@liveblocks/client`, `@liveblocks/react`, `@liveblocks/node`) with element-level `LiveMap`/`LiveList` storage, live cursors, presence indicators, and undo/redo history
- **Backend & Database:** Next.js Route Handlers + MongoDB with Mongoose (`User`, `Card`, `CardElement`, `CollaborationRoom`, `Invitation`)
- **Authentication:** Auth.js v5 (`next-auth`) with Credentials provider & bcrypt password hashing + middleware-protected routes
- **Image Storage:** Cloudinary (`cloudinary`) with MIME/size validation
- **Export:** High-DPI PNG (`Konva.Stage.toDataURL`) & multi-page PDF (`jsPDF`)
- **Deployment:** Vercel

---

## Project Structure

```text
src/
├── app/
│   ├── (auth)/login & signup      # Auth pages preserving callbackUrl
│   ├── api/
│   │   ├── auth/                  # Auth.js & registration endpoints
│   │   ├── cards/                 # CRUD, duplicate, and invitations
│   │   ├── invitations/[token]/   # Invite preview & authenticated accept
│   │   ├── liveblocks-auth/       # Room-scoped Liveblocks session auth
│   │   ├── profile/               # User profile & uploaded photo library
│   │   ├── upload/                # Validated Cloudinary upload endpoint
│   │   └── health/                # Environment readiness endpoint
│   ├── dashboard/                 # Personalized studio dashboard
│   ├── editor/[id]/               # Collaborative 3-panel Konva + Liveblocks editor
│   ├── invite/[token]/            # Wax-sealed partner invite acceptance page
│   ├── profile/                   # User profile & cursor color settings
│   ├── templates/                 # Filterable Christmas template gallery
│   └── page.tsx                   # Landing page
├── components/
│   ├── dashboard/                 # DashboardShell, CardProjectTile, TemplateGalleryView
│   ├── editor/                    # EditorRoomWrapper, CanvasStage, LeftSidebar, TopToolbar,
│   │                              # RightPropertiesPanel, CoupleFeaturesPanel, Modals
│   ├── landing/                   # Navbar, HeroSection, HowItWorks, FeaturedTemplates, Footer
│   ├── shared/                    # BrandLogo, StaticCardRenderer, Providers
│   └── ui/                        # Reusable Radix + Tailwind primitives
├── lib/
│   ├── assets/                    # Inline SVG Christmas stickers & background presets
│   ├── auth/                      # Auth.js v5 config
│   ├── db/                        # MongoDB connection & Mongoose schemas
│   ├── export/                    # PNG & multi-page PDF exporter
│   ├── liveblocks/                # Liveblocks client/server room config
│   └── templates/                 # Occasion & Christmas template registries
└── types/                         # TypeScript interfaces for cards, collab & templates
```

---

## Installation & Local Development

1. **Install dependencies:**

   ```bash
   npm install --legacy-peer-deps
   ```

2. **Configure environment variables:**

   Copy `.env.example` to `.env.local` and fill in your credentials:

   ```bash
   cp .env.example .env.local
   ```

   | Variable | Description |
   | --- | --- |
   | `MONGODB_URI` | MongoDB Atlas or local MongoDB connection string |
   | `AUTH_SECRET` | Random 32+ char secret (`openssl rand -base64 32`) |
   | `AUTH_URL` | Base URL for Auth.js (e.g. `http://localhost:3000`) |
   | `LIVEBLOCKS_SECRET_KEY` | Secret key (`sk_...`) from Liveblocks dashboard |
   | `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
   | `CLOUDINARY_API_KEY` | Cloudinary API key |
   | `CLOUDINARY_API_SECRET` | Cloudinary API secret |
   | `NEXT_PUBLIC_APP_URL` | Public URL used for generating invitation links |

3. **Run the development server:**

   ```bash
   npm run dev
   ```

4. **Typecheck, Lint & Production Build:**

   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```

---

## Service Setup Guides

### 1. MongoDB Atlas Setup
1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and allow network access (or `0.0.0.0/0` for Vercel deployments).
3. Copy the connection string into `MONGODB_URI` in `.env.local`. Mongoose automatically initializes collections and indexes on first write.

### 2. Liveblocks Setup
1. Create a project at [Liveblocks](https://liveblocks.io/).
2. Copy the **Secret key** (`sk_dev_...` or `sk_prod_...`) into `LIVEBLOCKS_SECRET_KEY`.
3. CardTogether authorizes room access server-side in `/api/liveblocks-auth` after verifying that the authenticated user is either the card owner or an invited collaborator in MongoDB.

### 3. Cloudinary Setup
1. Create a free account at [Cloudinary](https://cloudinary.com/).
2. Copy your **Cloud Name**, **API Key**, and **API Secret** into `.env.local`.
3. Uploads are validated on the server (`JPG`, `PNG`, `WebP`, `GIF`, max 8 MB) and stored under `cardtogether/uploads/<userId>`.

---

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/).
3. Add all environment variables from `.env.example` in **Project Settings → Environment Variables** (set `AUTH_URL` and `NEXT_PUBLIC_APP_URL` to your `https://<your-domain>.vercel.app` URL).
4. Deploy! Vercel automatically builds Next.js App Router and Serverless Functions.
