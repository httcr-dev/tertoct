import type { NextConfig } from "next";
import os from "node:os";

function e2eDevOrigins(): string[] {
  if (process.env.NEXT_PUBLIC_E2E !== "true") return [];
  return ["127.0.0.1", "localhost"];
}

function lanHttpDevOrigins(): string[] {
  if (process.env.NODE_ENV !== "development") return [];
  return Object.values(os.networkInterfaces())
    .flat()
    .filter(
      (n): n is NonNullable<typeof n> & { address: string } =>
        Boolean(n && !n.internal && n.family === "IPv4"),
    )
    .map((n) => n.address);
}

const extraDevOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(",")
      .map((s) => s.trim())
      .filter(Boolean)
  : [];

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "*.ngrok-free.dev",
    "*.ngrok-free.app",
    "*.ngrok.io",
    "*.ngrok.app",
    ...e2eDevOrigins(),
    ...lanHttpDevOrigins(),
    ...extraDevOrigins,
  ],
  images: {
    qualities: [100, 75],
    remotePatterns: [
      // Google profile photos (Sign in with Google)
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "lh4.googleusercontent.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "lh5.googleusercontent.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "lh6.googleusercontent.com",
        pathname: "/**",
      },
      // Firebase Storage (optional user uploads)
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
