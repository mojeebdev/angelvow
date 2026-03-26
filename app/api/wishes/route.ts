import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
   
    const { title, description, goalAmount, deadline, isUrgent, vaultId, imageUrl } = body

    const wish = await prisma.wish.create({
      data: {
        title,
        description,
        goalAmount: String(goalAmount),
        deadline: deadline ? new Date(deadline) : null,
        isUrgent: !!isUrgent,
        imageUrl,
        userId: session.user.id,
        vaultId: vaultId || null,
      },
    })

    return NextResponse.json({ wish }, { status: 201 })
  } catch (err) {
    console.error("[POST /api/wishes]", err)
    return NextResponse.json({ message: "Failed to create wish" }, { status: 500 })
  }
}
