# Aryan — Portfolio

A fast, static, mobile-first portfolio website built with plain HTML, CSS, and vanilla JavaScript — ready for Netlify.

## Editing Banner Cards

Open `app.js` and edit the `BANNERS` array at the top of the file to add, reorder, or update banners:

```js
const BANNERS = [
  {
    id: "all-products-store",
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
