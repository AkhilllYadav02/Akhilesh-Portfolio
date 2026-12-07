import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Akhilesh Kumar Yadav — Full Stack AI Developer",
    short_name: "Akhilesh Yadav",
    description:
      "Portfolio and resume of Akhilesh Kumar Yadav, Full Stack AI Developer.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAFAF8",
    theme_color: "#315EF5",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  }
}
