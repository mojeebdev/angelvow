import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const vault = await prisma.vault.findUnique({
      where: { id },
      include: {
        owner: { select: { id: true, name: true, username: true } },
        _count: { select: { wishes: true, members: true } },
      },
    })
    if (!vault) return NextResponse.json({ message: "Vault not found" }, { status: 404 })
    return NextResponse.json({ vault })
  } catch (err) {
    console.error("[GET /api/vaults/[id]]", err)
    return NextResponse.json({ message: "Failed to fetch vault" }, { status: 500 })
  }
}
