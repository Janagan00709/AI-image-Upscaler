import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const form = await req.formData();

    const file = form.get("image_file");
    const width = Number(form.get("target_width"));
    const height = Number(form.get("target_height"));

    if (!file) {
      return NextResponse.json(
        { error: "No image file provided" },
        { status: 400 }
      );
    }

    if (!width || !height || isNaN(width) || isNaN(height)) {
      return NextResponse.json(
        { error: "Invalid width or height" },
        { status: 400 }
      );
    }

    const body = new FormData();
    body.append("image_file", file);
    body.append("target_width", width.toString());
    body.append("target_height", height.toString());

    const response = await fetch(
      "https://clipdrop-api.co/image-upscaling/v1/upscale",
      {
        method: "POST",
        headers: {
          "x-api-key": process.env.CLIPDROP_API_KEY,
        },
        body,
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("ClipDrop API Error:", errorText);
      return NextResponse.json({ error: errorText }, { status: 500 });
    }

    const blob = await response.blob();
    const buffer = await blob.arrayBuffer();

    return new Response(Buffer.from(buffer), {
      headers: {
        "Content-Type": blob.type,
      },
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    );
  }
}
