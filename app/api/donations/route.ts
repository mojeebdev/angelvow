import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { Prisma } from "@prisma/client"
import { sendDonationReceivedEmail } from "@/lib/email"

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    const body = await req.json()
    const { wishId, amount, message, anonymous, donorWallet, txHash } = body

    
    if (!wishId) {
      return NextResponse.json({ message: "wishId is required" }, { status: 400 })
    }

    const donationAmount = new Prisma.Decimal(amount || 0)
    if (donationAmount.lte(0)) {
      return NextResponse.json({ message: "Valid amount is required" }, { status: 400 })
    }


    const wish = await prisma.wish.findUnique({
      where: { id: wishId },
      include: {
        user: { select: { id: true, name: true, email: true } },
      },
    })

    if (!wish) {
      return NextResponse.json({ message: "Wish not found" }, { status: 404 })
    }
    if (wish.status !== "ACTIVE") {
      return NextResponse.json(
        { message: "This wish is no longer accepting donations" },
        { status: 400 }
      )
    }

   
    const [donation, updatedWish] = await prisma.$transaction([
      prisma.donation.create({
        data: {
          wishId,
          amount: donationAmount,
          message: message?.trim() ?? null,
          txHash: txHash ?? null,
          donorWallet: donorWallet ?? null,
          ...(!anonymous && session?.user?.id && { donorId: session.user.id }),
        },
      }),
      prisma.wish.update({
        where: { id: wishId },
        data: { raisedAmount: { increment: donationAmount } },
      }),
    ])

  
    const isFunded = updatedWish.raisedAmount.gte(updatedWish.goalAmount)
    if (isFunded) {
      await prisma.wish.update({
        where: { id: wishId },
        data: { status: "FUNDED" },
      })
    }

    
    try {
      if (wish.user?.email) {
        await sendDonationReceivedEmail({
          to: wish.user.email,
          name: wish.user.name ?? "there",
          wishTitle: wish.title,
          wishSlug: wish.slug,
          donationAmount: donationAmount.toString(),
          donorWallet: donorWallet ?? null,
          message: message?.trim() ?? null,
          raisedAmount: updatedWish.raisedAmount.toString(),
          goalAmount: updatedWish.goalAmount.toString(),
        })
      }
    } catch (emailErr) {
      // Non-blocking — log but don't fail the request
      console.error("[POST /api/donations] Email error:", emailErr)
    }

    return NextResponse.json(
      {
        id: donation.id,
        txHash: donation.txHash,
        raisedAmount: updatedWish.raisedAmount.toString(),
        status: isFunded ? "FUNDED" : "ACTIVE",
      },
      { status: 201 }
    )
  } catch (err) {
    console.error("[POST /api/donations]", err)
    return NextResponse.json({ message: "Failed to record donation" }, { status: 500 })
  }
}