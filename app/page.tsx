"use client";

import { useState } from "react";
import UploadBox from "@/components/UploadBox";
import CompareSlider from "@/components/CompareSlider";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [result, setResult] = useState<string>(""); // after upscaling
  const [loading, setLoading] = useState<boolean>(false);
  const [scale, setScale] = useState<number>(2);

  const handleUpscale = async () => {
    if (!file) {
      alert("Please upload an image first");
      return;
    }

    setLoading(true);
    setResult(""); // reset previous result (so UI updates)

    // compute target width/height from original image
    const img = new Image();
    img.src = preview;
    img.onload = async () => {
      const targetW = Math.round(img.naturalWidth * scale);
      const targetH = Math.round(img.naturalHeight * scale);

      if (targetW > 4096 || targetH > 4096) {
        alert(
          `Requested size ${targetW}×${targetH} exceeds ClipDrop limit (4096). Please choose a smaller scale.`
        );
        setLoading(false);
        return;
      }

      const formData = new FormData();
      formData.append("image_file", file);
      // ClipDrop expects target_width/target_height names at backend route,
      // but our /api/upscale route expects target_width/target_height or width/height
      // Make sure your API route reads the same names. Here we send the names that
      // backend expects (this example uses target_width/target_height).
      formData.append("target_width", String(targetW));
      formData.append("target_height", String(targetH));

      try {
        const res = await fetch("/api/upscale", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) {
          const text = await res.text();
          console.error("Upscale failed:", text);
          alert("Upscale failed — check console for details.");
          setLoading(false);
          return;
        }

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        console.log("Upscaled URL:", url);
        setResult(url);
      } catch (err) {
        console.error("Upscale error:", err);
        alert("Upscale error — check console.");
      } finally {
        setLoading(false);
      }
    };

    img.onerror = () => {
      alert("Failed to read image dimensions");
      setLoading(false);
    };
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-black via-slate-900 to-black">
      <div className="w-full max-w-4xl">
        {/* Card */}
        <div className="p-6 bg-slate-900/60 backdrop-blur-sm rounded-2xl border border-slate-700 shadow-2xl">
          <h1 className="text-2xl font-bold mb-4">AI Image Upscaler</h1>

          {/* Upload */}
          {!file && (
            <UploadBox
              onSelect={(f: File) => {
                setFile(f);
                setPreview(URL.createObjectURL(f));
                setResult("");
              }}
            />
          )}

          {/* Preview + controls */}
          {file && (
            <div className="mt-4">
              <img
                src={preview}
                alt="preview"
                className="w-full rounded-xl border border-slate-700"
              />

              <div className="mt-4 flex items-center gap-3">
                <label className="text-sm">Scale</label>
                <select
                  className="rounded border bg-slate-800 p-2"
                  value={scale}
                  onChange={(e) => setScale(Number(e.target.value))}
                >
                  <option value={2}>2x</option>
                  <option value={4}>4x</option>
                </select>

                <button
                  onClick={handleUpscale}
                  disabled={loading}
                  className="ml-auto px-4 py-2 bg-indigo-600 rounded text-white disabled:opacity-60"
                >
                  {loading ? "Upscaling..." : "Upscale"}
                </button>
              </div>
            </div>
          )}

          {/* Comparison: only show if we have a valid result URL */}
          {result && (
            <div className="mt-6">
              <h2 className="text-lg font-semibold mb-2">Before / After</h2>

              {/* CompareSlider expects string URLs for before and after */}
              <CompareSlider before={preview} after={result} />

              <div className="mt-4 flex gap-3">
                <a
                  href={result}
                  download="upscaled.png"
                  className="px-4 py-2 bg-emerald-600 rounded text-white"
                >
                  Download Upscaled
                </a>

                <button
                  onClick={() => {
                    // reset to allow new upload
                    setFile(null);
                    setPreview("");
                    setResult("");
                  }}
                  className="px-4 py-2 border rounded text-white"
                >
                  New Image
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
