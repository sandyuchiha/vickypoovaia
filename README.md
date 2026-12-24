# Vicky Poovai portfolio - deploy package

Your exact Framer design (HTML, CSS, JavaScript and the React runtime with every compiled component and animation), unchanged. Nothing was rewritten, so nothing moves.

## Deploy on Vercel
1. Push this folder to a GitHub repo and import it at vercel.com/new (Framework: Other). `vercel.json` already points at `public/`. No build step.
2. Or CLI: `npx vercel --prod`. If it reports the upload is too large, use the GitHub route (the project has ~300 MB of images and video).

## Run locally with Node
`npm start` then open http://localhost:3000

## Before launch
`npm run set-domain -- https://your-domain.com` swaps the placeholder domain in canonicals, schema, robots, sitemap and llms.txt.

## Layout
- `public/` the site (index.html, contact/, assets/, f2c-sw.js)
- `server.js` small Node static server (range requests for video)
- `vercel.json` routing and caching
