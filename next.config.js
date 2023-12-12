/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/products/ai-lookup",
        destination: "https://ai-lookup-softlyai.webflow.io/",
      },
    ];
  },
};

module.exports = nextConfig;
