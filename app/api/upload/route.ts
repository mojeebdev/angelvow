import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    const formData = await req.formData()
    const file = formData.get("file") as File | null

    if (!file) {
      return NextResponse.json({ message: "No file provided" }, { status: 400 })
    }

    const maxSize = 5 * 1024 * 1024 
    if (file.size > maxSize) {
      return NextResponse.json({ message: "File too large. Max 5MB." }, { status: 400 })
    }

    const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif"]
    if (!allowed.includes(file.type)) {
      return NextResponse.json({ message: "Invalid file type. JPEG, PNG, WebP, GIF only." }, { status: 400 })
    }

    // TODO: integrate Supabase Storage or Cloudinary
    // For now return a placeholder — swap with real upload logic
    const filename = `${session.user.id}-${Date.now()}-${file.name.replace(/\s/g, "_")}`

    return NextResponse.json({
      url: `/uploads/${filename}`,
      message: "Upload endpoint ready — connect Supabase Storage to activate.",
    })
  } catch (err) {
    console.error("[POST /api/upload]", err)
    return NextResponse.json({ message: "Upload failed" }, { status: 500 })
  }
}
