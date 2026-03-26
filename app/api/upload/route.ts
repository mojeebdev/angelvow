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
    
    // Default to 'general' if no context is provided
    const context = (formData.get("context") as string) ?? "general"

    if (!file) {
      return NextResponse.json({ message: "No file provided" }, { status: 400 })
    }

    // 5MB limit check
    const maxSize = 5 * 1024 * 1024
    if (file.size > maxSize) {
      return NextResponse.json({ message: "File too large. Max 5MB." }, { status: 400 })
    }

    // Allowed mimetypes
    const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif"]
    if (!allowed.includes(file.type)) {
      return NextResponse.json(
        { message: "Invalid file type. JPEG, PNG, WebP, GIF only." },
        { status: 400 }
      )
    }

    // Generate clean file name: context/userId/timestamp.ext
    const ext = file.name.split(".").pop() || "jpg"
    const fileName = `${Date.now()}.${ext}`
    const path = `${context}/${session.user.id}/${fileName}`

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // Upload to Supabase Bucket
    const { error: uploadError } = await supabaseAdmin.storage
      .from(BUCKET)
      .upload(path, buffer, {
        contentType: file.type,
        cacheControl: '3600',
        upsert: true, 
      })

    if (uploadError) {
      console.error("[Supabase upload error]", uploadError)
      return NextResponse.json({ message: uploadError.message }, { status: 500 })
    }

   
    const { data } = supabaseAdmin.storage
      .from(BUCKET)
      .getPublicUrl(path)

    return NextResponse.json({ url: data.publicUrl })
  } catch (err) {
    console.error("[POST /api/upload]", err)
    return NextResponse.json({ message: "Upload failed" }, { status: 500 })
  }
}