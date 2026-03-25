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

    const wishes = await prisma.wish.findMany({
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
    })

    return NextResponse.json({ wishes })
  } catch (err) {
    console.error("[GET /api/wishes]", err)
    return NextResponse.json({ message: "Failed to fetch wishes" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const { title, description, goalAmount, deadline, isUrgent, vaultId } = body

    if (!title?.trim()) return NextResponse.json({ message: "Title is required" }, { status: 400 })
    if (!description?.trim()) return NextResponse.json({ message: "Description is required" }, { status: 400 })
    if (!goalAmount || isNaN(Number(goalAmount)) || Number(goalAmount) <= 0) {
      return NextResponse.json({ message: "Valid goal amount is required" }, { status: 400 })
    }

    const wish = await prisma.wish.create({
      data: {
        title: title.trim(),
        description: description.trim(),
        goalAmount,
        deadline: deadline ? new Date(deadline) : null,
        isUrgent: isUrgent ?? false,
        userId: session.user.id,
        ...(vaultId && { vaultId }),
      },
    })

    return NextResponse.json(wish, { status: 201 })
  } catch (err) {
    console.error("[POST /api/wishes]", err)
    return NextResponse.json({ message: "Failed to create wish" }, { status: 500 })
  }
}
