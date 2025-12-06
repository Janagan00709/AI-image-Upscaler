"use client";

import { useState } from "react";
import UploadBox from "@/components/UploadBox";
import CompareSlider from "@/components/CompareSlider";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [result, setResult] = useState<string>(""); 
  const [loading, setLoading] = useState<boolean>(false);
  const [scale, setScale] = useState<number>(2);

  const handleUpscale = async () => {
    if (!file) {
      alert("Please upload an image first");
      return;
    }

    setLoading(true);
    setResult("");

    // Get natural image size
    const img = new window.Image();
    img.src = preview;

    img.onload = async () => {
      const targetW = Math.round(img.naturalWidth * scale);
      const targetH = Math.round(img.naturalHeight * scale);

      if (targetW > 4096 || targetH > 4096) {
        alert(
          `Requested size ${targetW}×${targetH} exceeds ClipDrop 4096px limit.`
        );
        setLoading(false);
        return;
      }

      const formData = new FormData();
      formData.append("image_file", file);
      formData.append("target_width", String(targetW));
      formData.append("target_height", String(targetH));

      try {
        const res = await fetch("/api/upscale", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) {
          console.error(await res.text());
          alert("Upscale failed — check console.");
          setLoading(false);
          return;
        }

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        setResult(url);
      } catch (err) {
        console.error("Upscale error:", err);
        alert("Upscale error — check console");
      } finally {
        setLoading(false);
      }
    };

    img.onerror = () => {
      alert("Could not read image dimensions.");
      setLoading(false);
    };
  };

  return (
    <main className="min-h-screen flex flex-col items-center p-6 bg-linear-to-br from-black via-slate-900 to-black">
      <div className="w-full max-w-4xl">

        {/* Card */}
        <div className="p-6 bg-slate-900/60 backdrop-blur-sm rounded-2xl border border-slate-700 shadow-2xl">
          <h1 className="text-2xl font-bold mb-4 text-white">AI Image Upscaler</h1>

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

          {/* Preview + Controls */}
          {file && (
            <div className="mt-4">

              {/* Disable Next.js <img> warning */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={preview}
                alt="preview"
                className="w-full rounded-xl border border-slate-700"
              />

              <div className="mt-4 flex items-center gap-3 text-white">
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

          {/* Comparison */}
          {result && (
            <div className="mt-6">
              <h2 className="text-lg font-semibold mb-2 text-white">
                Before / After
              </h2>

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

      {/* Footer */}
      <footer className="mt-auto py-6 text-center text-sm text-gray-400">
        Developed by <span className="font-semibold text-white">Janagan</span>
      </footer>
    </main>
  );
}
