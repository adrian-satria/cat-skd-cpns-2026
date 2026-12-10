"use client";

import React from "react";
import { SvgSpec } from "@/types/exam";

export function QuestionVisual({ spec }: { spec?: SvgSpec | null }) {
  if (!spec) return null;

  if (spec.kind === "MATRIX_3X3") {
    const grid = spec.payload.grid;
    return (
      <div className="my-4 inline-block rounded-lg border border-slate-200 bg-slate-50 p-3">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Diagram Matriks 3×3
        </div>
        <div className="grid grid-cols-3 gap-2">
          {grid.map((cell, idx) => (
            <div
              key={idx}
              className="flex h-20 w-20 flex-col items-center justify-center rounded border border-slate-300 bg-white text-slate-800"
            >
              {cell.shape === "empty" ? (
                <span className="text-xl font-bold text-blue-700">?</span>
              ) : (
                <>
                  <svg viewBox="0 0 64 44" className="h-11 w-14">
                    {cell.shape === "circle" && (
                      <circle
                        cx="32"
                        cy="22"
                        r="16"
                        fill="none"
                        stroke="#0F294A"
                        strokeWidth="2.5"
                      />
                    )}
                    {cell.shape === "square" && (
                      <rect
                        x="16"
                        y="6"
                        width="32"
                        height="32"
                        fill="none"
                        stroke="#0F294A"
                        strokeWidth="2.5"
                      />
                    )}
                    {cell.shape === "triangle" && (
                      <polygon
                        points="32,6 50,38 14,38"
                        fill="none"
                        stroke="#0F294A"
                        strokeWidth="2.5"
                      />
                    )}
                  </svg>
                  <span className="text-[11px] font-medium text-slate-600">
                    {cell.dots} titik
                  </span>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
}
