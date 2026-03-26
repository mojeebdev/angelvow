import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"


export async function GET(_req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params
    
    const wish = await prisma.wish.findUnique({
      where: { slug }, 
      include: {
        user: { select: { id: true, name: true, username: true, image: true } },
        vault: { select: { id: true, name: true } },
        donations: {
          orderBy: { createdAt: "desc" },
          select: {
            id: true,
            amount: true,
            message: true,
            donorWallet: true,
            txHash: true,
            createdAt: true,
          },
        },
        _count: { select: { donations: true } },
      },
    })

    if (!wish) {
      console.warn(`[GET] Wish not found for slug: ${slug}`)
      return NextResponse.json({ message: "Wish not found" }, { status: 404 })
    }

    
    const serializedWish = JSON.parse(
      JSON.stringify(wish, (key, value) =>
        typeof value === "bigint" ? value.toString() : value
      )
    )

    return NextResponse.json({ wish: serializedWish })
  } catch (err) {
    console.error("[GET /api/wishes/[slug]]", err)
    return NextResponse.json({ message: "Failed to fetch wish" }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params
    const body = await req.json()
    
    const { title, description, imageUrl, status, onChainId } = body
    
    const updateData: any = {}
    if (title) updateData.title = title
    if (description) updateData.description = description
    if (imageUrl) updateData.imageUrl = imageUrl
    if (status) updateData.status = status
    if (onChainId !== undefined) updateData.onChainId = BigInt(onChainId) 

    const updatedWish = await prisma.wish.update({
      where: { slug }, 
      data: updateData,
    })

    const serializedWish = JSON.parse(
      JSON.stringify(updatedWish, (key, value) =>
        typeof value === "bigint" ? value.toString() : value
      )
    )
    
    return NextResponse.json({ wish: serializedWish })
  } catch (err) {
    console.error("[PATCH /api/wishes/[slug]]", err)
    return NextResponse.json({ message: "Failed to update wish" }, { status: 500 })
  }
}