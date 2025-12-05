import { NextResponse } from "next/server";
import FormData from "form-data";

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get("image");

    if (!file) {
      return NextResponse.json({ error: "Image missing" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    // ClipDrop API (Super Resolution)
    const fd = new FormData();
    fd.append("image_file", buffer, "image.png");

    const clipRes = await fetch("https://clipdrop-api.co/super-res", {
      method: "POST",
      headers: {
        ...fd.getHeaders(),
        // NO API KEY REQUIRED
      },
      body: fd,
    });

    if (!clipRes.ok) {
      return NextResponse.json(
        { error: "ClipDrop upscale failed" },
        { status: 500 }
      );
    }

    const outputBuffer = Buffer.from(await clipRes.arrayBuffer());

    return NextResponse.json({
      image: `data:image/jpeg;base64,${outputBuffer.toString("base64")}`,
    });

  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Server Error", details: err.message },
      { status: 500 }
    );
  }
}
