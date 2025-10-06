# PostHub - React + TypeScript + Vite

Modern social posts demo app with authentication, protected routes, a public homepage, and a profile with CRUD posts.

## Tech stack
- React 19, TypeScript, Vite 7
- React Router DOM 7
- Tailwind CSS 4

## Features
- Public homepage with search, sort, and stats
- Auth pages with modern, responsive UI and hero images
- JWT-ready AuthContext (configured for backend integration)
- Protected routes: dashboard and profile
- Profile page with posts CRUD (uses backend APIs when available)
- Central PostContext with fetch helpers

## Getting started

### Prerequisites
- Node.js 18+ and npm

### Install
```bash
npm install
```

### Run (development)
```bash
npm run dev
```
- App: http://localhost:5173

### Build
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

## Environment variables
Create a `.env` file (optional) for overrides:
```
VITE_API_URL=http://localhost:8080
```
By default, hardcoded endpoints point to `http://localhost:8080` in contexts.

## Project structure
```
src/
  components/
  contexts/
    AuthContext.tsx      # login/signup/logout + token storage
    PostContext.tsx      # load/add/update/delete posts via API
  pages/
    HomePage.tsx         # public feed + stats
    Login.tsx            # left hero image, navbar
    Signup.tsx           # right hero image, navbar
    Profile.tsx          # user info + CRUD posts
    Dashboard.tsx        # protected dashboard
  App.tsx                # routes + providers
  main.tsx               # app bootstrap
  index.css              # Tailwind + custom styles
```

## Scripts
- `npm run dev` – start dev server
- `npm run build` – build for production
- `npm run preview` – preview production build
- `npm run lint` – run eslint

## Backend integration
The app is wired to use a Spring Boot backend at `http://localhost:8080` with endpoints like:
- `POST /api/auth/login`, `POST /api/auth/signup`
- `GET /api/posts/public/all`, `GET /api/posts/public/stats`
- `GET /api/posts/user/{userId}`, `POST /api/posts`, `PUT /api/posts/{id}`, `DELETE /api/posts/{id}`

If you don’t run a backend, the UI loads but CRUD will fail gracefully. Update `AuthContext.tsx` and `PostContext.tsx` if your API base changes.

## Styling
Tailwind CSS plus custom utility classes in `src/index.css`:
- gradients, glass, hover and shadow helpers
- animation helpers (float, pulse)

## Deploying to GitHub Pages (optional)
1. Add homepage to `package.json` if you’ll deploy to pages
2. Build: `npm run build`
3. Host `dist/` with your preferred method (Pages/Netlify/Vercel)

## License
MIT (add a LICENSE file if required)

## Contributing
PRs are welcome. Please lint before committing.
