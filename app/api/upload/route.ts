import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { supabaseAdmin } from "@/lib/supabase"

const BUCKET = "angelvow-images"

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    const formData = await req.formData()
    const file = formData.get("file") as File | null
    
    const context = (formData.get("context") as string) ?? "general"

    if (!file) {
      return NextResponse.json({ message: "No file provided" }, { status: 400 })
    }

    const maxSize = 5 * 1024 * 1024
    if (file.size > maxSize) {
      return NextResponse.json({ message: "File too large. Max 5MB." }, { status: 400 })
    }

    const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif"]
    if (!allowed.includes(file.type)) {
      return NextResponse.json(
        { message: "Invalid file type. JPEG, PNG, WebP, GIF only." },
        { status: 400 }
      )
    }

    const ext = file.name.split(".").pop()
    // Path structure: context/userId/timestamp.ext
    // e.g. wish/clxyz123/1234567890.png
    //      vault/clxyz123/1234567890.webp
    //      user/clxyz123/1234567890.jpg
    const path = `${context}/${session.user.id}/${Date.now()}.${ext}`

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    const { error } = await supabaseAdmin.storage
      .from(BUCKET)
      .upload(path, buffer, {
        contentType: file.type,
        upsert: true, // overwrite if re-uploading same context
      })

    if (error) {
      console.error("[Supabase upload error]", error)
      return NextResponse.json({ message: error.message }, { status: 500 })
    }

    const { data: { publicUrl } } = supabaseAdmin.storage
      .from(BUCKET)
      .getPublicUrl(path)

    return NextResponse.json({ url: publicUrl })
  } catch (err) {
    console.error("[POST /api/upload]", err)
    return NextResponse.json({ message: "Upload failed" }, { status: 500 })
  }
}