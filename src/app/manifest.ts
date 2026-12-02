import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BolEnglish AI — Spoken English & AI Practice",
    short_name: "BolEnglish AI",
    description:
      "Learn Spoken English from Beginner to Advanced with AI Speaking Partner, Shadowing, Daily Vocabulary, and Fun Games.",
    start_url: "/",
    display: "standalone",
    background_color: "#04140E",
    theme_color: "#07553B",
    icons: [
      {
        src: "/logo-mark.png",
        sizes: "256x256",
        type: "image/png",
      },
      {
        src: "/icon.png",
        sizes: "256x256",
        type: "image/png",
      },
    ],
  };
}
