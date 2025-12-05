"use client";

import { useState } from "react";

export default function CompareSlider({ before, after }) {
  const [pos, setPos] = useState(50);

  return (
    <div className="relative h-auto w-full overflow-hidden rounded-xl">
      <img src={before} className="absolute left-0 top-0 w-full" />

      <img
        src={after}
        className="absolute left-0 top-0 w-full"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />

      <input
        type="range"
        className="absolute bottom-4 w-full"
        value={pos}
        onChange={(e) => setPos(e.target.value)}
      />
    </div>
  );
}
