"use client";

export default function UploadBox({ onSelect }) {
  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-[#111] rounded-xl border border-gray-700">
      <h2 className="text-xl font-semibold text-white">Upload an Image</h2>

      <input
        type="file"
        accept="image/*"
        className="text-white"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onSelect(file);
        }}
      />

      <p className="text-gray-400 text-sm">JPG, PNG, WEBP supported</p>
    </div>
  );
}
