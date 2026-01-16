import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TonyGAP - Premium Aluminium Windows & Doors",
    short_name: "TonyGAP",
    description:
      "Tony Glass & Aluminium Productions - Expert aluminium windows and doors in Cape Town. Custom designs, professional installation, repairs & maintenance.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1e3a5f",
    icons: [
      {
        src: "/images/logo.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/images/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
