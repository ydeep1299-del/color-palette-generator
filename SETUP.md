# Hue / Palette Studio — Supabase Auth Setup

## 1. Install dependencies
```bash
npm install
```
(This adds `@supabase/supabase-js`; everything else — react-router-dom, framer-motion,
react-icons, react-hot-toast — was already in the project.)

## 2. Create the Supabase project
1. Create a project at https://supabase.com/dashboard.
2. Go to **SQL Editor** and run `supabase/schema.sql` from this repo. It creates:
   - `profiles` (id, full_name, email, avatar_url, created_at) with RLS scoped to the owner,
     plus a trigger that auto-creates a profile row on sign up.
   - `palettes` (id, user_id, name, colors jsonb, created_at) with RLS scoped to `user_id`.
3. Go to **Authentication → Providers** and confirm Email is enabled.
4. Go to **Authentication → URL Configuration** and set:
   - Site URL: your deployed URL (or `http://localhost:5173` while developing)
   - Redirect URLs: add `http://localhost:5173/**` and your production URL `/**`

## 3. Environment variables
Copy `.env.example` to `.env` and fill in your project's values from
**Settings → API**:
```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

## 4. Run locally
```bash
npm run dev
```

## 5. Authentication flow implemented
- Sign up (name, email, password, confirm password) — `src/pages/auth/SignUp.jsx`
- Login with "remember me" — `src/pages/auth/Login.jsx`
- Forgot password — `src/pages/auth/ForgotPassword.jsx`
- Reset password (from emailed link) — `src/pages/auth/ResetPassword.jsx`
- Email verification — handled by Supabase; `useAuth().emailVerified` is exposed if you want to gate UI on it
- Logout — from the navbar user menu
- Session persistence — Supabase's own storage (localStorage/sessionStorage depending on "remember me")
- Protected routes — `src/components/auth/ProtectedRoute.jsx`, wraps `/saved` and `/profile`

## 6. Saved palettes
`src/services/paletteService.js` automatically uses the Supabase `palettes` table when a user
is signed in, and falls back to `localStorage` when signed out. No component code needs to know
which backend is active.

## 7. Folder structure (new/changed)
```
src/
  lib/
    supabase.js               # Supabase client
  context/
    AuthContext.jsx           # auth state + actions
    PaletteContext.jsx        # now user-aware (updated)
  components/
    auth/
      ProtectedRoute.jsx
      AuthLayout.jsx
      AuthInput.jsx
    layout/
      Navbar.jsx               # updated: auth-aware nav + user menu
      Sidebar.jsx               # updated: Profile link when signed in
    ui/
      PageLoader.jsx
  pages/
    Home.jsx                   # redesigned: feature grid + Discover sidebar
    Profile.jsx
    ComingSoon.jsx              # placeholder shell for scaffolded feature routes
    auth/
      Login.jsx
      SignUp.jsx
      ForgotPassword.jsx
      ResetPassword.jsx
  services/
    paletteService.js          # updated: Supabase + localStorage
supabase/
  schema.sql
.env.example
```

## 8. Deploying to Vercel
1. Push this repo to GitHub.
2. In Vercel: **New Project → Import** the repo.
3. Framework preset: Vite (auto-detected).
4. Add environment variables in **Project Settings → Environment Variables**:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Deploy. Since the app uses `HashRouter`, no extra rewrite rules are needed for client-side routing.
6. Back in Supabase → Authentication → URL Configuration, add your Vercel URL to the redirect
   allow-list (e.g. `https://your-app.vercel.app/**`).

## What's scaffolded vs. fully built
Fully built: auth (sign up/login/logout/forgot+reset password), protected routes, profile page,
cloud-backed saved palettes, redesigned homepage with feature grid + Discover sidebar, auth-aware
navbar/sidebar.

Scaffolded as placeholder routes (consistent "coming soon" page, ready to be filled in): Explore
Palettes, Image Picker (separate from the existing Image Extractor), Contrast Checker, Palette
Visualizer, Color Picker, Tailwind Colors, AI Color Bot, List of Colors/Gradients, Gradient Maker,
Gradient Palette, Image Converter, SVG Recolor, Palette Inspiration, Accessibility Guide. Happy to
build any of these out next — just say which ones matter most.
