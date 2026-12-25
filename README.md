# Aryan — Digital PDF Guides Portfolio

A fast, modern, single-page portfolio and digital PDF storefront built with plain HTML, CSS, and vanilla JavaScript — zero backend, zero build step, ready to deploy directly to Vercel.

## Features

- **Dual-Tab Dashboard**: Switch seamlessly between **AI Coder** (AI, ML & Coding PDF guides) and **Spoken English** (fluency, interviews & daily phrases).
- **Dark & Light Theme**: Automatically respects system preference and persists your choice in `localStorage`.
- **Single Editable Product Array**: Manage all 6 products from the `PRODUCTS` array at the very top of `app.js`.
- **Instant Checkout Links**: Every card's **Buy Now** button opens your Superprofile or Instamojo link in a new tab.
- **Mobile-First & Accessible**: Semantic HTML5, keyboard-navigable tabs, responsive grid, smooth animations, and `prefers-reduced-motion` support.
- **Vercel Ready**: Includes `vercel.json` for clean static hosting and long-term asset caching.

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

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New Project**.
3. Import your repository (`aryan-portfolio` or `aicoder-digital-shop`).
4. Leave the framework preset as **Other** (static site) and click **Deploy**.
