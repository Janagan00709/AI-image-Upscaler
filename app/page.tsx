"use client";

import { useState } from "react";
import UploadBox from "@/components/UploadBox";
import CompareSlider from "@/components/CompareSlider";

export default function Home() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [scale, setScale] = useState(2);

  const handleUpscale = async () => {
    setLoading(true);

    const formData = new FormData();
    formData.append("image", file);
    formData.append("scale", scale);

    const res = await fetch("/api/upscale", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setResult(data.image);

    setLoading(false);
  };

  return (
    <main className="mx-auto max-w-3xl p-6">
      {!file && (
        <UploadBox
          onSelect={(f) => {
            setFile(f);
            setPreview(URL.createObjectURL(f));
          }}
        />
      )}

      {file && !result && (
        <div className="mt-4">
          <img src={preview} alt="preview" className="rounded-xl" />

          <div className="mt-4 flex gap-2">
            <select
              className="rounded border p-2"
              value={scale}
              onChange={(e) => setScale(e.target.value)}
            >
              <option value={2}>2x</option>
              <option value={4}>4x</option>
            </select>

            <button
              onClick={handleUpscale}
              className="rounded bg-black px-4 py-2 text-white"
            >
              {loading ? "Upscaling..." : "Upscale"}
            </button>
          </div>
        </div>
      )}

      {result && (
        <div className="mt-6">
          <CompareSlider before={preview} after={result} />

          <a
            href={result}
            download="upscaled.png"
            className="mt-4 block rounded bg-green-600 py-2 text-center text-white"
          >
            Download
          </a>
        </div>
      )}
    </main>
  );
}
