"use client";
// error — Client Component

import { useState } from "react";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="p-6 flex flex-col items-center justify-center h-full text-center">
      <div className="bg-red-50 rounded-xl p-8 max-w-md">
        <h2 className="text-xl font-semibold text-red-700 mb-2">
          Something went wrong
        </h2>
        <p className="text-red-500 text-sm mb-4">{error.message}</p>
        <button
          onClick={reset}
          className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700 transition-colors"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
