# Blogg

## Local development

The React frontend and Express API are separate repositories. These commands assume
the API is checked out in `Blogbackend` and MongoDB is running locally.

1. Install dependencies once with `npm ci` and `npm --prefix Blogbackend ci`.
2. Configure the API as described in `Blogbackend/README.md`.
3. Run `npm --prefix Blogbackend start` in one terminal.
4. Run `npm run dev` in another terminal and open http://localhost:5173.

Vite reads the development API URLs from `.env.development`. To use a different
API port, set `VITE_API_BASE_URL` in `.env.development.local` to the matching
origin, such as `http://127.0.0.1:3002`, and restart Vite.

The local database starts empty. Sign up to write the first post. Production
builds use the separate `VITE_APP_*` settings supplied at build time.
