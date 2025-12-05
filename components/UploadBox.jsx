"use client";

import { useDropzone } from "react-dropzone";

export default function UploadBox({ onSelect }) {
  const onDrop = (accepted) => {
    if (accepted.length > 0) onSelect(accepted[0]);
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
  });

  return (
    <div
      {...getRootProps()}
      className="cursor-pointer rounded-xl border-2 border-dashed bg-white p-6 text-center"
    >
      <input {...getInputProps()} />
      <p className="text-gray-600">Drag & Drop or Click to Upload Image</p>
    </div>
  );
}
