# Blogg

## Local development

The React frontend and Express API are separate repositories. These commands assume
the API is checked out in `Blogbackend` and MongoDB is running locally.

1. Install dependencies once with `npm ci` and `npm --prefix Blogbackend ci`.
2. Configure the API as described in `Blogbackend/README.md`.
3. Run `npm --prefix Blogbackend start` in one terminal.
4. Run `npm run dev` in another terminal and open http://localhost:5173.

Vite reads `VITE_API_BASE_URL` from `.env.development` for local development.
Set the same variable in your shell before starting Vite to use a different API
port or host.

The local database starts empty. Sign up to write the first post.

Set `VITE_API_BASE_URL` to the API's public URL in the Netlify build environment
before deploying the frontend. The client defines the route paths in
`src/Utils/api.js`. You can remove the old per-route `VITE_APP_*` variables.
