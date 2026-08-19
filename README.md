# Map / Slow

### Front-End Development Internship Assignment

Map / Slow is a single-page landing page that reimagines **Google Maps as a premium paper travel journal**. Instead of optimizing every trip for speed and efficiency, the product celebrates scenic routes, offline discovery, and the small moments between destinations.

The central product idea is simple:

> Take the scenic route.

## Why This Concept

Google Maps is one of the most recognizable navigation products in the world. This concept turns its core purpose upside down. The original product helps people arrive as quickly as possible; Map / Slow helps people enjoy getting there.

The visual direction uses an editorial travel-journal style:

- Paper-inspired cream background
- Coral, yellow, lagoon blue, and ink green accents
- Large expressive serif typography
- Hand-drawn map routes and journal-inspired product artwork
- Structured sections that feel like pages in a printed field guide

## Page Experience

The landing page contains one complete conversion flow:

1. Hero section with the main product promise and call to action
2. Product philosophy section explaining why slower travel matters
3. Three benefit cards with clear visual hierarchy
4. Interactive product edition selector
5. Brand story section
6. Email signup section with a success state
7. Footer navigation

The edition selector is interactive. Visitors can choose between The Weekend, The Long Way, and The Keepsake editions. The product description updates immediately when an edition is selected.

## Tech Stack

- Next.js 16
- React 19
- JavaScript
- Next.js App Router
- Tailwind CSS 4 import pipeline
- CSS custom properties for the visual system
- ESLint

This project intentionally uses the App Router and does not contain a Pages Router.

## Project Structure

```text
src/
	app/
		globals.css   # Global styles, responsive layout, colors, animation
		layout.js     # Root layout and SEO metadata
		page.js       # Single landing page and client interactions
public/           # Static project assets
```

## Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation

The project has been checked with:

```bash
npm run lint
npm run build
```

Both commands pass successfully. The root route is statically prerendered in the production build.

## Deploy to Vercel

1. Push this project to a public GitHub repository.
2. Open [Vercel](https://vercel.com) and import the repository.
3. Keep the default Next.js build settings.
4. Select **Deploy**.
5. Copy the generated live URL for submission.

No environment variables are required for this project.

## Assignment Submission

Live website: `Add the Vercel URL here`

Public GitHub repository: `Add the GitHub URL here`

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
