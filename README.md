# Aryan — Portfolio

A fast, static, mobile-first portfolio website built with plain HTML, CSS, and vanilla JavaScript — ready for Netlify.

## Separate Tabs: AI & Tech and English

- **AI & Tech** (default tab): shows banners with `category: "tech"`.
- **English**: shows banners with `category: "english"`.

Open `app.js` and edit the `BANNERS` array at the top of the file to add more banners under either tab:

```js
const BANNERS = [
  {
    id: "all-products-store",
    category: "tech", // "tech" or "english"
    label: "AI & Tech",
    title: "All Products, Visit My Store",
    url: "https://superprofile.bio/360learninghub",
    image: "assets/cover-python-ai.jpg",
    imageAlt: "Geometric illustration for All Products, Visit My Store",
    accent: "teal",
    cta: "Open Store",
  },
];
```

## Netlify Configuration

Configured via `netlify.toml` with `publish = "."` and no build command. Push to `main` to deploy automatically.
