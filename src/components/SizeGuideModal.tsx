"use client";

import { useState } from "react";
import { SIZE_GUIDE_ROWS } from "@/lib/catalog";

function toInches(rangeOrVal: string): string {
  return rangeOrVal
    .split("–")
    .map((n) => (Number(n) / 2.54).toFixed(1))
    .join("–");
}

export function SizeGuideModal({
  open,
  onClose,
  fitNote,
}: {
  open: boolean;
  onClose: () => void;
  fitNote: string;
}) {
  const [unit, setUnit] = useState<"cm" | "in">("cm");

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Size and Fit Guide"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="glass-panel-strong relative z-10 max-h-[88dvh] w-full max-w-xl overflow-y-auto rounded-3xl p-5 text-ink sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta">
              Atelier Sizing
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold">
              Size &amp; Fit Guide
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="glass-pill rounded-full px-3 py-1 text-xs uppercase tracking-widest text-muted hover:text-ink cursor-pointer"
          >
            Close
          </button>
        </div>

        <p className="mt-3 rounded-xl bg-sand/80 px-4 py-3 text-xs leading-relaxed text-body">
          <strong className="text-ink">Fit Note:</strong> {fitNote}
        </p>

        <div className="mt-5 flex items-center justify-between">
          <p className="text-xs text-muted">Garment body measurements</p>
          <div className="glass-pill inline-flex rounded-full p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setUnit("cm")}
              className={`rounded-full px-3 py-1 font-semibold uppercase cursor-pointer ${
                unit === "cm" ? "bg-btn text-btn-fg" : "text-muted"
              }`}
            >
              cm
            </button>
            <button
              type="button"
              onClick={() => setUnit("in")}
              className={`rounded-full px-3 py-1 font-semibold uppercase cursor-pointer ${
                unit === "in" ? "bg-btn text-btn-fg" : "text-muted"
              }`}
            >
              in
            </button>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto rounded-2xl border border-linen">
          <table className="w-full text-left text-xs">
            <thead className="bg-sand text-[11px] uppercase tracking-wider text-muted">
              <tr>
                <th className="px-4 py-3">Size</th>
                <th className="px-4 py-3">Chest ({unit})</th>
                <th className="px-4 py-3">Shoulder ({unit})</th>
                <th className="px-4 py-3">Waist ({unit})</th>
                <th className="px-4 py-3">Length ({unit})</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-linen bg-card/70">
              {SIZE_GUIDE_ROWS.map((row) => (
                <tr key={row.size}>
                  <td className="px-4 py-3 font-semibold text-ink">{row.size}</td>
                  <td className="px-4 py-3 text-body">
                    {unit === "cm" ? row.chestCm : toInches(row.chestCm)}
                  </td>
                  <td className="px-4 py-3 text-body">
                    {unit === "cm" ? row.shoulderCm : toInches(row.shoulderCm)}
                  </td>
                  <td className="px-4 py-3 text-body">
                    {unit === "cm" ? row.waistCm : toInches(row.waistCm)}
                  </td>
                  <td className="px-4 py-3 text-body">
                    {unit === "cm" ? row.lengthCm : toInches(row.lengthCm)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-muted">
          Between sizes or want sleeve/length adjustments? Use the{" "}
          <strong className="text-ink">Request Custom Fit</strong> option on any garment page
          before checkout.
        </p>
      </div>
    </div>
  );
}
