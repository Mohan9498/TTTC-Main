import fs from "fs";
import dotenv from "dotenv";

dotenv.config();

const BASE_URL = process.env.BASE_URL;

const routes = [
  "/",
  "/about-us",
  "/about-autism",
  "/services",
  "/gallery",
  "/videos",
  "/booking",
  "/branches",
  "/contact",
  "/quiz",
  
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `
  <url>
    <loc>${BASE_URL}${route}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
  )
  .join("")}
</urlset>`;

fs.writeFileSync("./public/sitemap.xml", sitemap);
