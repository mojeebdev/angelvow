import { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/feed", "/vaults", "/about", "/faq", "/wish/", "/profile/"],
        disallow: [
          "/api/",
          "/auth/",
          "/wish/create",
          "/vaults/create",
          "/login",
          "/_next/",
        ],
      },
      {
        userAgent: "GPTBot",
        allow: ["/", "/feed", "/about", "/faq"],
        disallow: ["/api/", "/auth/"],
      },
      {
        userAgent: "Claude-Web",
        allow: ["/", "/feed", "/about", "/faq"],
        disallow: ["/api/", "/auth/"],
      },
    ],
    sitemap: "https://angelvow.xyz/sitemap.xml",
    host: "https://angelvow.xyz",
  }
}