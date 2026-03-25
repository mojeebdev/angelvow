import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const limit = Number(searchParams.get("limit") ?? 20)
    const cursor = searchParams.get("cursor")

    const vaults = await prisma.vault.findMany({
      where: { isPublic: true, status: "ACTIVE" },
      include: {
        owner: { select: { id: true, name: true, username: true, image: true } },
        _count: { select: { wishes: true, members: true } },
      },
      orderBy: { createdAt: "desc" },
      take: limit,
      ...(cursor && { skip: 1, cursor: { id: cursor } }),
    })

    return NextResponse.json({ vaults })
  } catch (err) {
    console.error("[GET /api/vaults]", err)
    return NextResponse.json({ message: "Failed to fetch vaults" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const { name, description, isPublic } = body

    if (!name?.trim()) {
      return NextResponse.json({ message: "Vault name is required" }, { status: 400 })
    }

    const vault = await prisma.vault.create({
      data: {
        name: name.trim(),
        description: description?.trim() ?? null,
        isPublic: isPublic ?? true,
        ownerId: session.user.id,
        chainId: 8453,
      },
    })

    await prisma.vaultMember.create({
      data: { vaultId: vault.id, userId: session.user.id },
    })

    return NextResponse.json(vault, { status: 201 })
  } catch (err) {
    console.error("[POST /api/vaults]", err)
    return NextResponse.json({ message: "Failed to create vault" }, { status: 500 })
  }
}
