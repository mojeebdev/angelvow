import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { Prisma } from "@prisma/client"
import { sendWishPublishedEmail } from "@/lib/email"

function slugify(text: string) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
}

export async function GET() {
  try {
    const wishes = await prisma.wish.findMany({
      where: { status: { in: ["ACTIVE", "FUNDED"] } },
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: { id: true, name: true, image: true, username: true },
        },
        vault: {
          select: { id: true, name: true },
        },
        _count: {
          select: { donations: true },
        },
      },
    })

    const totalRaised = wishes.reduce((acc, w) => acc + Number(w.raisedAmount), 0)
    const totalDonations = wishes.reduce((acc, w) => acc + w._count.donations, 0)

    return NextResponse.json({
      wishes,
      stats: {
        totalWishes: wishes.length,
        totalRaised,
        totalDonations,
      },
    })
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
    const { title, description, goalAmount, deadline, isUrgent, vaultId, imageUrl } = body

    if (!title?.trim()) {
      return NextResponse.json({ message: "Title is required" }, { status: 400 })
    }

    const baseSlug = slugify(title)
    const uniqueSuffix = Math.random().toString(36).substring(2, 7)
    const slug = `${baseSlug}-${uniqueSuffix}`

    const wish = await prisma.wish.create({
      data: {
        title: title.trim(),
        slug,
        description: description?.trim() || "",
        goalAmount: new Prisma.Decimal(goalAmount),
        deadline: deadline ? new Date(deadline) : null,
        isUrgent: !!isUrgent,
        imageUrl,
        userId: session.user.id,
        vaultId: vaultId || null,
        status: "ACTIVE",
      },
    })

    // Send wish published email (non-blocking)
    try {
      const user = await prisma.user.findUnique({
        where: { id: session.user.id },
        select: { email: true, name: true },
      })
      if (user?.email) {
        await sendWishPublishedEmail({
          to: user.email,
          name: user.name ?? "there",
          wishTitle: wish.title,
          wishSlug: wish.slug,
          goalAmount: wish.goalAmount.toString(),
        })
      }
    } catch (emailErr) {
      console.error("[POST /api/wishes] Email error:", emailErr)
    }

    return NextResponse.json({ wish }, { status: 201 })
  } catch (err) {
    console.error("[POST /api/wishes]", err)
    return NextResponse.json({ message: "Failed to create wish" }, { status: 500 })
  }
}