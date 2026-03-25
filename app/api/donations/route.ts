import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    const body = await req.json()
    const { wishId, amount, message, anonymous, donorWallet, txHash } = body

    if (!wishId) return NextResponse.json({ message: "wishId is required" }, { status: 400 })
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      return NextResponse.json({ message: "Valid amount is required" }, { status: 400 })
    }

    const wish = await prisma.wish.findUnique({ where: { id: wishId } })
    if (!wish) return NextResponse.json({ message: "Wish not found" }, { status: 404 })
    if (wish.status !== "ACTIVE") {
      return NextResponse.json({ message: "This wish is no longer accepting donations" }, { status: 400 })
    }

    const [donation] = await prisma.$transaction([
      prisma.donation.create({
        data: {
          wishId,
          amount,
          message: message?.trim() ?? null,
          txHash: txHash ?? null,
          donorWallet: donorWallet ?? null,
          ...(!anonymous && session?.user?.id && { donorId: session.user.id }),
        },
      }),
      prisma.wish.update({
        where: { id: wishId },
        data: { raisedAmount: { increment: Number(amount) } },
      }),
    ])

    const updated = await prisma.wish.findUnique({ where: { id: wishId } })
    if (updated && Number(updated.raisedAmount) >= Number(updated.goalAmount)) {
      await prisma.wish.update({
        where: { id: wishId },
        data: { status: "FUNDED" },
      })
    }

    return NextResponse.json({ id: donation.id, txHash: donation.txHash }, { status: 201 })
  } catch (err) {
    console.error("[POST /api/donations]", err)
    return NextResponse.json({ message: "Failed to record donation" }, { status: 500 })
  }
}
