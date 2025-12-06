"use client";

type CompareSliderProps = {
  before: string;
  after: string;
};

export default function CompareSlider({ before, after }: CompareSliderProps) {
  return (
    <div className="grid grid-cols-2 gap-4 w-full rounded-xl">
      
      {/* BEFORE IMAGE */}
      <div className="flex flex-col items-center">
        <h3 className="text-white mb-2">Before</h3>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={before}
          alt="Before Image"
          className="rounded-xl border border-gray-700 w-full"
        />
      </div>

      {/* AFTER IMAGE */}
      <div className="flex flex-col items-center">
        <h3 className="text-white mb-2">After</h3>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={after}
          alt="After Image"
          className="rounded-xl border border-gray-700 w-full"
        />
      </div>

    </div>
  );
}
