import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const username = searchParams.get("username")
    const id = searchParams.get("id")

    if (!username && !id) {
      return NextResponse.json({ message: "username or id is required" }, { status: 400 })
    }

    const user = await prisma.user.findFirst({
      where: username ? { username } : { id: id! },
      select: {
        id: true,
        name: true,
        username: true,
        image: true,
        walletAddress: true,
        createdAt: true,
        wishes: {
          where: { status: { in: ["ACTIVE", "FUNDED"] } },
          orderBy: { createdAt: "desc" },
          select: {
            id: true,
            slug: true, // Added slug
            title: true,
            goalAmount: true,
            raisedAmount: true,
            status: true,
            isUrgent: true,
            createdAt: true,
          },
        },
        donations: {
          orderBy: { createdAt: "desc" },
          take: 20,
          select: {
            id: true,
            amount: true,
            createdAt: true,
            wish: { select: { id: true, slug: true, title: true } }, // Added slug
          },
        },
        vaults: {
          orderBy: { createdAt: "desc" },
          select: {
            id: true,
            slug: true, // Added slug
            name: true,
            _count: { select: { members: true } },
          },
        },
      },
    })

    if (!user) return NextResponse.json({ message: "User not found" }, { status: 404 })
    return NextResponse.json({ user })
  } catch (err) {
    console.error("[GET /api/users]", err)
    return NextResponse.json({ message: "Failed to fetch user" }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const { username, walletAddress } = body

    if (username) {
      const existing = await prisma.user.findFirst({
        where: { username, NOT: { id: session.user.id } },
      })
      if (existing) {
        return NextResponse.json({ message: "Username already taken" }, { status: 409 })
      }
    }

    const user = await prisma.user.update({
      where: { id: session.user.id },
      data: {
        ...(username && { username: username.trim().toLowerCase() }),
        ...(walletAddress && { walletAddress }),
      },
      select: { id: true, name: true, username: true, walletAddress: true },
    })

    return NextResponse.json({ user })
  } catch (err) {
    console.error("[PATCH /api/users]", err)
    return NextResponse.json({ message: "Failed to update user" }, { status: 500 })
  }
}