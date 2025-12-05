"use client";

import React, { useRef, useState } from "react";

type UploadBoxProps = {
  onSelect: (file: File) => void;
  maxFileSizeBytes?: number; // optional: validate file size
};

export default function UploadBox({
  onSelect,
  maxFileSizeBytes = 30 * 1024 * 1024, // default 30 MB
}: UploadBoxProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [hover, setHover] = useState(false);
  const [filename, setFilename] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleFiles(fileList: FileList | null) {
    setError(null);
    const file = fileList?.[0];
    if (!file) return;

    if (file.size > maxFileSizeBytes) {
      setError(`File is too large. Max ${Math.round(maxFileSizeBytes / (1024 * 1024))} MB.`);
      return;
    }

    // Optional: restrict to images
    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file (jpg, png, webp).");
      return;
    }

    setFilename(file.name);
    onSelect(file);
  }

  return (
    <div className="w-full">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setHover(true);
        }}
        onDragEnter={(e) => {
          e.preventDefault();
          setHover(true);
        }}
        onDragLeave={() => setHover(false)}
        onDrop={(e) => {
          e.preventDefault();
          setHover(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={`relative flex flex-col items-center justify-center gap-4 p-6 rounded-2xl border-2 transition
          ${hover ? "border-indigo-400 bg-indigo-900/10" : "border-dashed border-gray-600 bg-[#0f0f0f]"}
        `}
        aria-label="Upload image via drag and drop or file picker"
      >
        <div className="flex flex-col items-center text-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-12 w-12 text-indigo-400 mb-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 16v4h10v-4M7 12l5-5 5 5M12 7v9" />
          </svg>

          <p className="text-sm text-slate-300">
            Drag & drop your image here
            <span className="hidden sm:inline"> or</span>
          </p>

          <div className="mt-3 flex items-center gap-3">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="px-4 py-2 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white font-medium"
            >
              Choose File
            </button>

            <span className="text-xs text-gray-400">or drop here — JPG, PNG, WebP (max {Math.round(maxFileSizeBytes / (1024 * 1024))}MB)</span>
          </div>
        </div>

        {/* Hidden file input */}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            handleFiles(e.target.files);
            // clear the input so user can re-select same file if needed
            if (e.target) e.target.value = "";
          }}
        />
      </div>

      {/* Filename / error */}
      <div className="mt-3 flex items-center justify-between">
        <div>
          {filename ? (
            <p className="text-sm text-slate-200">
              Selected: <span className="font-medium">{filename}</span>
            </p>
          ) : (
            <p className="text-sm text-gray-400">No file selected</p>
          )}
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}
      </div>
    </div>
  );
}
