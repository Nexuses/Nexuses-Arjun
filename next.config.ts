import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Ensure content HTML is available if the home page ever renders on the server */
  outputFileTracingIncludes: {
    "/": ["./content/**/*"],
  },
};

export default nextConfig;
