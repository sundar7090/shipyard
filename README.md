# Form & Field

A small, responsive product catalog built with the Next.js App Router and TypeScript. The storefront includes a typed collection, reusable product cards, pre-rendered product detail pages, and a custom not-found page.

## Getting started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the catalog.

## Available scripts

- `npm run dev` — start the local development server
- `npm run build` — create a production build
- `npm run start` — serve the production build
- `npm run lint` — check the project with ESLint

Product data lives in `app/data/products.ts`. Add a product there to include it in the home page and the generated product detail routes.
