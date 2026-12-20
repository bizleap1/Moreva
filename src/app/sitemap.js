import { products } from "@/data/products";
import { site } from "@/data/site";

export default function sitemap() {
  const pages = ["", "/collections/products", "/pages/about-us", "/pages/information-corner", "/pages/jivanti", "/pages/contact"];
  return [...pages, ...products.map((p) => `/products/${p.handle}`)].map((path) => ({ url: `${site.url}${path}` }));
}
