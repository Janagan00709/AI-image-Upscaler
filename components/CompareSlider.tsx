"use client";

import React, { useState } from "react";

type CompareSliderProps = {
  before: string;
  after: string;
};

export default function CompareSlider({ before, after }: CompareSliderProps) {
  const [pos, setPos] = useState<number>(50);

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-gray-700">
      {/* Before Image */}
      <img src={before} className="w-full block" alt="Before Image" />

      {/* After Image clipped by slider */}
      <img
        src={after}
        className="w-full absolute top-0 left-0"
        alt="After Image"
        style={{
          clipPath: `inset(0 ${100 - pos}% 0 0)`,
        }}
      />

      {/* Slider Input */}
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="w-full mt-4"
      />
    </div>
  );
}
