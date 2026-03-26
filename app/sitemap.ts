import { MetadataRoute } from "next"
import { prisma } from "@/lib/prisma"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [wishes, vaults, users] = await Promise.all([
    prisma.wish.findMany({
      where: { status: "ACTIVE" },
      select: { id: true, updatedAt: true },
      orderBy: { createdAt: "desc" },
      take: 1000,
    }),
    prisma.vault.findMany({
      where: { isPublic: true, status: "ACTIVE" },
      select: { id: true, updatedAt: true },
      orderBy: { createdAt: "desc" },
      take: 500,
    }),
    prisma.user.findMany({
      where: { username: { not: null } },
      select: { username: true, updatedAt: true },
      take: 500,
    }),
  ])

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: "https://angelvow.xyz",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: "https://angelvow.xyz/feed",
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 0.9,
    },
    {
      url: "https://angelvow.xyz/vaults",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: "https://angelvow.xyz/about",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: "https://angelvow.xyz/faq",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: "https://angelvow.xyz/legal",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://angelvow.xyz/terms",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ]

  const wishRoutes: MetadataRoute.Sitemap = wishes.map((w) => ({
    url: `https://angelvow.xyz/wish/${w.id}`,
    lastModified: w.updatedAt,
    changeFrequency: "daily",
    priority: 0.7,
  }))

  const vaultRoutes: MetadataRoute.Sitemap = vaults.map((v) => ({
    url: `https://angelvow.xyz/vaults/${v.id}`,
    lastModified: v.updatedAt,
    changeFrequency: "daily",
    priority: 0.6,
  }))

  const userRoutes: MetadataRoute.Sitemap = users
    .filter((u) => u.username)
    .map((u) => ({
      url: `https://angelvow.xyz/profile/${u.username}`,
      lastModified: u.updatedAt,
      changeFrequency: "weekly",
      priority: 0.5,
    }))

  return [...staticRoutes, ...wishRoutes, ...vaultRoutes, ...userRoutes]
}