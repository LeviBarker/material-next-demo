# Material Pulse

A simple Next.js App Router website styled with **Material Design 3** design tokens (pure CSS, Roboto typography, tonal surfaces, elevation, filter chips, and pill navigation) demonstrating two data-fetching patterns:

- **SSR routes** (`force-dynamic`, `cache: 'no-store'`): Data is fetched on the server on every request before sending HTML.
  - `/ssr/users` — Users directory from `jsonplaceholder.typicode.com/users`
  - `/ssr/users/[id]` — Dynamic user profile & posts fetched in parallel
  - `/ssr/posts` — Recent posts feed from `jsonplaceholder.typicode.com/posts?_limit=12`
- **Client-fetch routes**: Pages load immediately without calling the API; data is fetched directly from the browser when the user clicks a button.
  - `/client/quotes` — Random quote generator from `dummyjson.com/quotes/random` with session history
  - `/client/todos` — Task checklist from `jsonplaceholder.typicode.com/todos?_limit=15` with filter chips and local completion toggles

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run start
```
