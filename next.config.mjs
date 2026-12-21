const shop = process.env.NEXT_PUBLIC_SHOPIFY_URL || "https://80jphw-x0.myshopify.com";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // hides the round "N" Next.js badge that only shows while running "npm run dev"
  devIndicators: false,
  async redirects() {
    return [
      // Old addresses that Google and customers already know.
      { source: "/collections/:slug(all|bundles|moringa-powder|moringa-tablets)", destination: "/collections/products", permanent: false },
      { source: "/pages/explore-moreva", destination: "/", permanent: false },
      // Policies and old blog posts still live on Shopify.
      { source: "/policies/:path*", destination: `${shop}/policies/:path*`, permanent: false },
      { source: "/blogs/:path*", destination: `${shop}/blogs/:path*`, permanent: false },
    ];
  },
};

export default nextConfig;