# Aryan — Digital PDF Guides Portfolio

A fast, modern, single-page portfolio and digital PDF storefront built with plain HTML, CSS, and vanilla JavaScript — zero backend, zero build step, ready to deploy directly to Netlify.

## Features

- **Dual-Tab Dashboard**: Switch seamlessly between **AI Coder** (AI, ML & Coding PDF guides) and **Spoken English** (fluency, interviews & daily phrases).
- **Dark & Light Theme**: Automatically respects system preference and persists your choice in `localStorage`.
- **Single Editable Product Array**: Manage all 6 products from the `PRODUCTS` array at the very top of `app.js`.
- **Instant Checkout Links**: Every card's **Buy Now** button opens your Superprofile or Instamojo link in a new tab.
- **Fast & Mobile-First**: Compressed lazy-loaded images (each under 100 KB), semantic HTML5, keyboard-navigable tabs, responsive grid, smooth animations, and `prefers-reduced-motion` support.
- **Netlify Ready**: Includes `netlify.toml` configured with `publish = "."` and no build command, plus long-term caching for `/assets/*`.

## How to Edit Your Products

Open `app.js` and edit the `PRODUCTS` array at the top of the file:

```js
{
  id: "python-ai-blueprint",
  category: "aicoder", // "aicoder" or "english"
  title: "Python for AI Blueprint",
  description: "Short description shown on the card.",
  price: 299,
  originalPrice: 599, // optional
  pages: "84 pages",
  level: "Beginner",
  tag: "Bestseller",
  image: "assets/cover-python-ai.jpg",
  url: "https://superprofile.bio/your-link-python-ai",
}
```

## Deploy to Netlify

1. Push this repository to GitHub (`aryank93/aryan-portfolio`).
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project**.
3. Connect GitHub and pick **`aryank93/aryan-portfolio`**.
4. Netlify reads `netlify.toml` automatically (publish directory: `.`, build command: empty).
5. Click **Deploy site**.
