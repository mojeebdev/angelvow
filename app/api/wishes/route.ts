import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const urgent = searchParams.get("urgent")
    const vaultId = searchParams.get("vaultId")
    const limit = Number(searchParams.get("limit") ?? 20)
    const cursor = searchParams.get("cursor")

    const [wishes, totalWishes, totalDonations] = await Promise.all([
      prisma.wish.findMany({
        where: {
          status: "ACTIVE",
          ...(urgent === "true" && { isUrgent: true }),
          ...(vaultId && { vaultId }),
        },
        include: {
          user: { select: { id: true, name: true, username: true, image: true } },
          vault: { select: { id: true, name: true } },
          _count: { select: { donations: true } },
        },
        orderBy: [{ isUrgent: "desc" }, { createdAt: "desc" }],
        take: limit,
        ...(cursor && { skip: 1, cursor: { id: cursor } }),
      }),
      prisma.wish.count(),
      prisma.donation.aggregate({ _sum: { amount: true } }),
    ])

    return NextResponse.json({
      wishes,
      stats: {
        totalWishes,
        totalRaised: Number(totalDonations._sum.amount ?? 0),
      },
    })
  } catch (err) {
    console.error("[GET /api/wishes]", err)
    return NextResponse.json({ message: "Failed to fetch wishes" }, { status: 500 })
  }
}