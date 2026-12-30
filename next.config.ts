import type { NextConfig } from "next";

// GitHub Pages serves the site from /<repo-name> unless the repo is named
// <username>.github.io. The deploy workflow passes that prefix in; locally it's empty.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export", // plain HTML/CSS/JS in ./out, which is all GitHub Pages can serve
  basePath,
  images: { unoptimized: true }, // the image optimizer needs a server
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
