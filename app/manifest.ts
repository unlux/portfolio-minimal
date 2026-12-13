import type { MetadataRoute } from "next";
import { profile } from "@/lib/profile";

/** Built from lib/profile.ts; colours are the light paper (app/global.css). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.handle} · ${profile.name}`,
    short_name: profile.handle,
    description: profile.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f4f6f8",
    theme_color: "#f4f6f8",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
