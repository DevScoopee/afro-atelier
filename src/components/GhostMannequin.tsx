"use client";

import Image from "next/image";
import { getProductBySlug, type Product } from "@/lib/catalog";
import { formatNgn } from "@/lib/brand";
import type { WardrobeSelection, WardrobeSlotKey } from "@/lib/wardrobe";

interface Props {
  selection: WardrobeSelection;
  activeSlot?: WardrobeSlotKey;
  onSelectSlot?: (slot: WardrobeSlotKey) => void;
  onRemoveSlot?: (slot: WardrobeSlotKey) => void;
}

interface AnatomicalZone {
  slot: WardrobeSlotKey;
  label: string;
  pinX: number; // % in 0..100 across 3:4 image
  pinY: number; // % in 0..100 vertically across 3:4 image
  side: "left" | "right";
  cardTopPct: number; // % from top of stage
}

const ANATOMICAL_ZONES: AnatomicalZone[] = [
  // Left architectural rail (even vertical rhythm, no collisions even when all 9 slots equipped)
  { slot: "cap", label: "Cap", pinX: 49.5, pinY: 11.5, side: "left", cardTopPct: 5 },
  {
    slot: "sunglasses",
    label: "Eyewear",
    pinX: 49.5,
    pinY: 17.5,
    side: "left",
    cardTopPct: 23,
  },
  {
    slot: "outerwear",
    label: "Outerwear",
    pinX: 42.5,
    pinY: 31,
    side: "left",
    cardTopPct: 41,
  },
  {
    slot: "bottom",
    label: "Tailoring",
    pinX: 45.5,
    pinY: 49.5,
    side: "left",
    cardTopPct: 59,
  },
  {
    slot: "footwear",
    label: "Footwear",
    pinX: 49,
    pinY: 88.5,
    side: "left",
    cardTopPct: 77,
  },
  // Right architectural rail
  { slot: "hijab", label: "Hijab", pinX: 52.5, pinY: 14, side: "right", cardTopPct: 8 },
  {
    slot: "jewellery",
    label: "Jewellery",
    pinX: 50.5,
    pinY: 23.5,
    side: "right",
    cardTopPct: 28,
  },
  { slot: "top", label: "Top / Kaftan", pinX: 52, pinY: 38.5, side: "right", cardTopPct: 48 },
  { slot: "bag", label: "Leather Bag", pinX: 58.5, pinY: 54.5, side: "right", cardTopPct: 68 },
];

function getSlotProduct(
  selection: WardrobeSelection,
  slot: WardrobeSlotKey
): Product | null {
  const slugMap: Record<WardrobeSlotKey, string | null> = {
    cap: selection.capSlug,
    hijab: selection.hijabSlug,
    sunglasses: selection.sunglassesSlug,
    jewellery: selection.jewellerySlug,
    outerwear: selection.outerwearSlug,
    top: selection.topSlug,
    bottom: selection.bottomSlug,
    footwear: selection.footwearSlug,
    bag: selection.bagSlug,
  };
  const slug = slugMap[slot];
  return slug ? getProductBySlug(slug) ?? null : null;
}

export function GhostMannequin({
  selection,
  activeSlot,
  onSelectSlot,
  onRemoveSlot,
}: Props) {
  const resolvedZones = ANATOMICAL_ZONES.map((zone) => ({
    ...zone,
    product: getSlotProduct(selection, zone.slot),
  }));

  const equippedCount = resolvedZones.filter((z) => z.product !== null).length;

  return (
    <div
      className="relative mx-auto w-full max-w-[490px] overflow-hidden rounded-[1.75rem] border border-linen bg-[#ebe3d5] shadow-md select-none dark:border-[#352d25] dark:bg-[#191512]"
      role="region"
      aria-label="Couture Ghost Mannequin Atelier Fitting Stage"
    >
      {/* 3:4 Full-Length Sculpted Couture Form Studio Photograph */}
      <div className="relative aspect-[3/4] w-full">
        <Image
          src="/images/ghost-mannequin-base.jpg"
          alt="Afro Atelier Couture Dress-Form Mannequin in Studio"
          fill
          priority
          sizes="(max-width: 640px) 92vw, 490px"
          className="object-cover object-center transition duration-500 dark:brightness-[0.88] dark:contrast-[1.05]"
        />

        {/* Subtle warm editorial vignette & architectural framing */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181512]/35 via-transparent to-[#181512]/12"
        />

        {/* Hairline Atelier Corner Markers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-white/25 rounded-[1.25rem]"
        />

        {/* Top Studio Stamp */}
        <div className="pointer-events-none absolute inset-x-5 top-5 flex items-center justify-between text-[9px] font-semibold uppercase tracking-[0.22em] text-white/85 drop-shadow-xs">
          <span>Atelier Form · No. 01</span>
          <span>Lagos Fitting Room</span>
        </div>

        {/* Hairline Brass Leader Stems connecting Anatomical Pins to Equipped Floating Pieces */}
        <svg
          viewBox="0 0 100 133.33"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {resolvedZones.map((z) => {
            if (!z.product) return null;
            const yPin = (z.pinY / 100) * 133.33;
            const yCard = ((z.cardTopPct + 6) / 100) * 133.33;
            const xCardEdge = z.side === "left" ? 26 : 74;
            const xElbow =
              z.side === "left"
                ? Math.max(29, z.pinX - 8)
                : Math.min(71, z.pinX + 8);
            const pathD = `M ${z.pinX} ${yPin} L ${xElbow} ${yCard} L ${xCardEdge} ${yCard}`;

            return (
              <g key={`stem-${z.slot}`}>
                <path
                  d={pathD}
                  fill="none"
                  stroke="rgba(197, 155, 74, 0.9)"
                  strokeWidth="0.34"
                  strokeDasharray="1.1 0.8"
                />
                <circle
                  cx={z.pinX}
                  cy={yPin}
                  r="1.15"
                  fill="#b85d3b"
                  stroke="#fbf8f3"
                  strokeWidth="0.4"
                />
              </g>
            );
          })}
        </svg>

        {/* Interactive Anatomical Zone Pins (tap any pin on the dress form to focus that slot) */}
        {resolvedZones.map((z) => {
          const isEquipped = Boolean(z.product);
          const isActive = activeSlot === z.slot;

          return (
            <button
              key={`pin-${z.slot}`}
              type="button"
              onClick={() => onSelectSlot?.(z.slot)}
              title={`${z.label}${z.product ? `: ${z.product.name}` : " — tap to choose"}`}
              aria-label={`Select ${z.label} zone${z.product ? ` (currently wearing ${z.product.name})` : ""}`}
              style={{ left: `${z.pinX}%`, top: `${z.pinY}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 cursor-pointer ${
                isEquipped
                  ? "h-3.5 w-3.5 bg-terracotta ring-2 ring-white/90 shadow-md hover:scale-125"
                  : isActive
                  ? "h-4 w-4 border-2 border-[#c59b4a] bg-[#fbf8f3]/80 ring-4 ring-[#c59b4a]/35 scale-110"
                  : "h-2.5 w-2.5 border border-white/80 bg-[#181512]/35 backdrop-blur-xs hover:scale-150 hover:border-[#c59b4a] hover:bg-[#c59b4a]/75"
              }`}
            />
          );
        })}

        {/* Floating Real-Photography Garment Specimen Nodes anchored left & right */}
        {resolvedZones.map((z) => {
          if (!z.product) return null;
          const product = z.product;
          const isActive = activeSlot === z.slot;

          return (
            <div
              key={`card-${z.slot}`}
              style={{
                top: `${z.cardTopPct}%`,
                ...(z.side === "left" ? { left: "2.5%" } : { right: "2.5%" }),
              }}
              className={`group absolute z-10 w-[26.5%] max-w-[132px] transition-all duration-300 ${
                isActive ? "scale-[1.03]" : ""
              }`}
            >
              <div
                className={`relative flex items-center gap-1.5 overflow-hidden rounded-xl border p-1 shadow-lg backdrop-blur-md transition sm:gap-2 sm:rounded-2xl sm:p-1.5 ${
                  isActive
                    ? "border-terracotta bg-[#fbf8f3]/92 ring-2 ring-terracotta/30 dark:bg-[#1d1915]/92"
                    : "border-white/70 bg-[#fbf8f3]/85 hover:border-terracotta/70 dark:border-white/15 dark:bg-[#1d1915]/88"
                }`}
              >
                {/* Click thumbnail to focus category in closet tray */}
                <button
                  type="button"
                  onClick={() => onSelectSlot?.(z.slot)}
                  className="flex min-w-0 flex-1 items-center gap-1.5 text-left cursor-pointer sm:gap-2"
                  title={`${z.label}: ${product.name}`}
                >
                  <div className="relative h-9 w-7 shrink-0 overflow-hidden rounded-lg bg-sand sm:h-12 sm:w-9 sm:rounded-xl">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[8px] font-semibold uppercase tracking-[0.14em] text-terracotta sm:text-[9px]">
                      {z.label}
                    </p>
                    <p className="truncate font-display text-[11px] font-semibold leading-tight text-ink sm:text-xs">
                      {product.name}
                    </p>
                    <p className="hidden truncate text-[9px] text-muted sm:block">
                      {formatNgn(product.priceNgn)}
                    </p>
                  </div>
                </button>

                {/* Quick unequip button */}
                {onRemoveSlot && (
                  <button
                    type="button"
                    onClick={() => onRemoveSlot(z.slot)}
                    aria-label={`Remove ${product.name}`}
                    title={`Take off ${product.name}`}
                    className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-sand/90 text-[10px] font-bold text-ink transition hover:bg-terracotta hover:text-white cursor-pointer sm:h-5 sm:w-5"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {/* Bottom Studio Caption Pill when empty vs active */}
        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex justify-center">
          <div className="rounded-full border border-white/30 bg-[#181512]/55 px-3.5 py-1 text-[10px] font-medium tracking-[0.14em] text-white/95 backdrop-blur-md">
            {equippedCount === 0
              ? "TAP GARMENTS IN THE CLOSET TO DRESS THE FORM"
              : `${equippedCount} ${equippedCount === 1 ? "PIECE" : "PIECES"} PINNED ON FORM`}
          </div>
        </div>
      </div>
    </div>
  );
}
