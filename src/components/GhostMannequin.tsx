"use client";

import type { WardrobeSelection } from "@/lib/wardrobe";

export function GhostMannequin({ selection }: { selection: WardrobeSelection }) {
  const hasCap = selection.capSlug === "iseyin-aso-oke-cap";
  const hasHijab = selection.hijabSlug === "abeokuta-adire-silk-hijab";
  const hasSunglasses = selection.sunglassesSlug === "ikoyi-brass-sunglasses";
  const hasJewellery = selection.jewellerySlug === "kano-brass-collar-necklace";
  const hasJacket = selection.outerwearSlug === "iseyin-cropped-aso-oke-jacket";
  const hasBottom = selection.bottomSlug === "bogolanfini-pleated-set";
  const hasLoafers = selection.footwearSlug === "benin-leather-loafers";
  const hasBag = selection.bagSlug === "kano-loomed-weekender-tote";

  const topSlug = selection.topSlug;
  const isAdireShirt = topSlug === "abeokuta-adire-camp-shirt";
  const isLinenOvershirt = topSlug === "eko-raw-linen-agbada-overshirt";
  const isKaftan = topSlug === "kumasi-draped-kaftan-tunic";

  return (
    <div className="relative mx-auto flex w-full max-w-[360px] items-center justify-center">
      {/* Soft Studio Spotlight Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-6 bottom-12 rounded-full bg-[radial-gradient(circle_at_center,rgba(197,155,74,0.16),transparent_70%)]"
      />

      <svg
        viewBox="0 0 360 660"
        role="img"
        aria-label="Interactive Ghost Mannequin preview"
        className="relative z-10 h-auto w-full max-h-[540px] drop-shadow-[0_18px_28px_rgba(24,21,18,0.14)]"
      >
        <defs>
          {/* Ghost Mannequin Form Shading */}
          <linearGradient id="gm-body" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
            <stop offset="50%" stopColor="currentColor" stopOpacity="0.12" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.24" />
          </linearGradient>

          {/* Aso-Oke Indigo & Ivory Strip Pattern */}
          <pattern id="gm-aso-oke" width="16" height="16" patternUnits="userSpaceOnUse">
            <rect width="16" height="16" fill="#1f2a44" />
            <rect x="0" y="0" width="3.5" height="16" fill="#f3eadb" opacity="0.88" />
            <rect x="8" y="0" width="2" height="16" fill="#c59b4a" opacity="0.9" />
            <line x1="0" y1="5" x2="16" y2="5" stroke="#131b2e" strokeWidth="0.8" opacity="0.45" />
          </pattern>

          {/* Adire Resist Pattern */}
          <pattern id="gm-adire" width="26" height="26" patternUnits="userSpaceOnUse">
            <rect width="26" height="26" fill="#1d2b47" />
            <circle cx="13" cy="13" r="7.5" stroke="#f2e6d6" strokeWidth="1.4" strokeDasharray="3 2" opacity="0.82" />
            <circle cx="13" cy="13" r="2.8" fill="#b85d3b" opacity="0.9" />
            <path d="M0 0 L5 5 M21 21 L26 26 M26 0 L21 5 M5 21 L0 26" stroke="#d9af5b" strokeWidth="1" opacity="0.55" />
          </pattern>

          {/* Bogolanfini Mudcloth Pattern */}
          <pattern id="gm-mudcloth" width="24" height="24" patternUnits="userSpaceOnUse">
            <rect width="24" height="24" fill="#23201e" />
            <path d="M0 6 L12 0 L24 6 M0 18 L12 12 L24 18" stroke="#c59b4a" strokeWidth="1.5" opacity="0.7" fill="none" />
            <circle cx="12" cy="12" r="1.5" fill="#e6ddd0" opacity="0.65" />
          </pattern>

          {/* Kente Trim Pattern */}
          <pattern id="gm-kente" width="12" height="16" patternUnits="userSpaceOnUse">
            <rect width="12" height="16" fill="#181512" />
            <rect x="0" y="0" width="12" height="4" fill="#c59b4a" />
            <rect x="0" y="6" width="12" height="3" fill="#b85d3b" />
            <rect x="3" y="10" width="6" height="4" fill="#f3eadb" />
          </pattern>

          <linearGradient id="gm-linen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#efe7d8" />
            <stop offset="100%" stopColor="#ddd0bc" />
          </linearGradient>

          <linearGradient id="gm-sienna" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#a85032" />
            <stop offset="100%" stopColor="#7c361f" />
          </linearGradient>

          <linearGradient id="gm-leather" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9c522a" />
            <stop offset="100%" stopColor="#582812" />
          </linearGradient>

          <linearGradient id="gm-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#eed288" />
            <stop offset="50%" stopColor="#c59b4a" />
            <stop offset="100%" stopColor="#896422" />
          </linearGradient>
        </defs>

        {/* Studio Floor Shadow */}
        <ellipse cx="180" cy="634" rx="92" ry="12" fill="currentColor" opacity="0.14" />

        {/* ============================================================
            1. SCULPTED GHOST MANNEQUIN SILHOUETTE (BASE LAYER)
           ============================================================ */}
        <g className="text-ink">
          {/* Head & Neck */}
          <ellipse cx="180" cy="78" rx="28" ry="36" fill="url(#gm-body)" stroke="currentColor" strokeOpacity="0.18" />
          <path d="M167 110 L167 138 L193 138 L193 110 Z" fill="url(#gm-body)" />

          {/* Torso + Shoulders + Hips */}
          <path
            d="M166 135 L118 152 C106 157 100 170 98 186 L84 316 C83 324 91 328 97 322 L118 228 L124 334 L120 356 L240 356 L236 334 L242 228 L263 322 C269 328 277 324 276 316 L262 186 C260 170 254 157 242 152 L194 135 Z"
            fill="url(#gm-body)"
            stroke="currentColor"
            strokeOpacity="0.16"
          />

          {/* Legs & Feet */}
          <path
            d="M124 356 L132 595 C132 608 144 622 158 622 C168 622 170 610 168 595 L176 392 L184 392 L192 595 C190 610 192 622 202 622 C216 622 228 608 228 595 L236 356 Z"
            fill="url(#gm-body)"
            stroke="currentColor"
            strokeOpacity="0.16"
          />
        </g>

        {/* ============================================================
            2. TROUSERS / BOTTOM LAYER
           ============================================================ */}
        {hasBottom && (
          <g>
            <path
              d="M122 332 L238 332 L248 588 L192 588 L180 398 L168 588 L112 588 Z"
              fill="url(#gm-mudcloth)"
              stroke="#141210"
              strokeWidth="1.5"
            />
            {/* Waistband & Pleats */}
            <rect x="122" y="330" width="116" height="14" rx="3" fill="#181512" stroke="#c59b4a" strokeWidth="0.8" />
            <line x1="152" y1="348" x2="142" y2="584" stroke="#c59b4a" strokeWidth="1" opacity="0.4" />
            <line x1="208" y1="348" x2="218" y2="584" stroke="#c59b4a" strokeWidth="1" opacity="0.4" />
          </g>
        )}

        {/* ============================================================
            3. TOPS / SHIRTS / KAFTAN LAYER
           ============================================================ */}
        {isAdireShirt && (
          <g>
            <path
              d="M164 134 L116 150 C102 156 96 170 92 212 L116 220 L122 198 L122 342 L238 342 L238 198 L244 220 L268 212 C264 170 258 156 244 150 L196 134 L180 166 Z"
              fill="url(#gm-adire)"
              stroke="#121c30"
              strokeWidth="1.5"
            />
            {/* Open Camp Collar */}
            <path d="M164 134 L180 172 L152 162 Z" fill="#f2e6d6" opacity="0.88" />
            <path d="M196 134 L180 172 L208 162 Z" fill="#f2e6d6" opacity="0.88" />
            <line x1="180" y1="172" x2="180" y2="342" stroke="#d9af5b" strokeWidth="1.2" opacity="0.65" />
          </g>
        )}

        {isLinenOvershirt && (
          <g>
            <path
              d="M164 134 L114 150 C100 156 94 172 90 218 L116 226 L122 198 L120 344 L240 344 L238 198 L244 226 L270 218 C266 172 260 156 246 150 L196 134 L180 160 Z"
              fill="url(#gm-linen)"
              stroke="#b9a992"
              strokeWidth="1.5"
            />
            {/* Bronze Agbada Neckline Embroidery */}
            <path
              d="M163 136 L180 198 L197 136"
              fill="none"
              stroke="url(#gm-brass)"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <path d="M170 152 L190 152 M173 166 L187 166" stroke="#b85d3b" strokeWidth="2" />
          </g>
        )}

        {isKaftan && (
          <g>
            <path
              d="M163 134 L112 152 L106 235 L120 235 L108 498 C154 514 206 514 252 498 L240 235 L254 235 L248 152 L197 134 L180 158 Z"
              fill="url(#gm-sienna)"
              stroke="#5c2412"
              strokeWidth="1.5"
            />
            {/* Kente Center Placket Trim */}
            <rect x="171" y="156" width="18" height="350" rx="2" fill="url(#gm-kente)" />
          </g>
        )}

        {/* ============================================================
            4. OUTERWEAR LAYER (OVER TOPS, WITH OPEN LAPELS)
           ============================================================ */}
        {hasJacket && (
          <g>
            {/* Left & Right Jacket Panels + Sleeves */}
            <path
              d="M160 133 L112 148 C98 154 92 168 88 188 L76 310 L102 315 L118 205 L118 322 L173 322 L173 165 Z"
              fill="url(#gm-aso-oke)"
              stroke="#121a2d"
              strokeWidth="1.5"
            />
            <path
              d="M200 133 L248 148 C262 154 268 168 272 188 L284 310 L258 315 L242 205 L242 322 L187 322 L187 165 Z"
              fill="url(#gm-aso-oke)"
              stroke="#121a2d"
              strokeWidth="1.5"
            />
            {/* Collar / Lapels */}
            <path d="M160 133 L173 176 L154 176 Z" fill="#172036" stroke="#c59b4a" strokeWidth="1" />
            <path d="M200 133 L187 176 L206 176 Z" fill="#172036" stroke="#c59b4a" strokeWidth="1" />
            {/* Welt Pockets */}
            <line x1="128" y1="274" x2="158" y2="274" stroke="#c59b4a" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="202" y1="274" x2="232" y2="274" stroke="#c59b4a" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}

        {/* ============================================================
            5. HIJAB DRAPE LAYER (HEAD + NECK + CHEST)
           ============================================================ */}
        {hasHijab && (
          <g>
            <path
              d="M144 84 C144 46 160 36 180 36 C200 36 216 46 216 84 L232 178 C214 196 196 204 180 204 C164 204 146 196 128 178 Z"
              fill="url(#gm-adire)"
              stroke="#121b30"
              strokeWidth="1.4"
            />
            {/* Clean Face Window */}
            <ellipse cx="180" cy="78" rx="20" ry="27" fill="#dfd3c2" opacity="0.88" />
            <path d="M152 132 C170 156 198 164 222 176" stroke="#d9af5b" strokeWidth="1.4" opacity="0.6" fill="none" />
          </g>
        )}

        {/* ============================================================
            6. JEWELLERY LAYER (BRASS & BEAD COLLAR)
           ============================================================ */}
        {hasJewellery && (
          <g>
            <path d="M154 134 C168 158 192 158 206 134" stroke="#8b4227" strokeWidth="2.2" fill="none" />
            <circle cx="162" cy="144" r="3.5" fill="#b85d3b" />
            <circle cx="171" cy="149" r="3.8" fill="url(#gm-brass)" />
            <circle cx="180" cy="151" r="4.2" fill="#b85d3b" />
            <circle cx="189" cy="149" r="3.8" fill="url(#gm-brass)" />
            <circle cx="198" cy="144" r="3.5" fill="#b85d3b" />
            <path d="M148 142 C164 178 196 178 212 142" stroke="url(#gm-brass)" strokeWidth="1.8" fill="none" />
            <circle cx="166" cy="166" r="5" fill="url(#gm-brass)" stroke="#7a571c" strokeWidth="0.8" />
            <circle cx="180" cy="172" r="7" fill="url(#gm-brass)" stroke="#7a571c" strokeWidth="0.8" />
            <circle cx="180" cy="172" r="2.8" fill="#b85d3b" />
            <circle cx="194" cy="166" r="5" fill="url(#gm-brass)" stroke="#7a571c" strokeWidth="0.8" />
          </g>
        )}

        {/* ============================================================
            7. CAP LAYER (ON HEAD CROWN)
           ============================================================ */}
        {hasCap && (
          <g>
            <path
              d="M148 62 C148 34 162 24 180 24 C198 24 212 34 212 62 Z"
              fill="url(#gm-aso-oke)"
              stroke="#141c2e"
              strokeWidth="1.4"
            />
            <circle cx="180" cy="24" r="3" fill="#c59b4a" />
            <path
              d="M148 61 C166 55 198 55 218 62 C226 66 222 72 204 70 C182 68 160 70 148 66 Z"
              fill="#172036"
              stroke="#c59b4a"
              strokeWidth="1.2"
            />
          </g>
        )}

        {/* ============================================================
            8. SUNGLASSES LAYER (ON FACE)
           ============================================================ */}
        {hasSunglasses && (
          <g>
            <rect x="155" y="67" width="21" height="14" rx="4.5" fill="#211812" stroke="#c59b4a" strokeWidth="1.8" />
            <rect x="184" y="67" width="21" height="14" rx="4.5" fill="#211812" stroke="#c59b4a" strokeWidth="1.8" />
            <path d="M176 72 L184 72" stroke="#c59b4a" strokeWidth="2.2" />
            <path d="M158 70 L165 69 L161 78 L157 78 Z" fill="#ffffff" opacity="0.22" />
            <path d="M187 70 L194 69 L190 78 L186 78 Z" fill="#ffffff" opacity="0.22" />
          </g>
        )}

        {/* ============================================================
            9. FOOTWEAR LAYER (BENIN LEATHER LOAFERS)
           ============================================================ */}
        {hasLoafers && (
          <g>
            {/* Left Loafer */}
            <path
              d="M132 595 C132 586 150 584 166 592 L170 618 C170 624 156 628 134 624 C122 621 122 606 132 595 Z"
              fill="url(#gm-leather)"
              stroke="#3b1a0b"
              strokeWidth="1.2"
            />
            <rect x="134" y="596" width="28" height="7" rx="2" fill="url(#gm-aso-oke)" />
            {/* Right Loafer */}
            <path
              d="M228 595 C228 586 210 584 194 592 L190 618 C190 624 204 628 226 624 C238 621 238 606 228 595 Z"
              fill="url(#gm-leather)"
              stroke="#3b1a0b"
              strokeWidth="1.2"
            />
            <rect x="198" y="596" width="28" height="7" rx="2" fill="url(#gm-aso-oke)" />
          </g>
        )}

        {/* ============================================================
            10. BAG / CARRY LAYER (HELD AT RIGHT HAND)
           ============================================================ */}
        {hasBag && (
          <g>
            {/* Cognac Leather Handles */}
            <path
              d="M72 320 C72 300 94 300 94 320"
              fill="none"
              stroke="url(#gm-leather)"
              strokeWidth="3.2"
            />
            {/* Waxed Charcoal Canvas Body */}
            <rect
              x="54"
              y="320"
              width="58"
              height="66"
              rx="6"
              fill="#262321"
              stroke="#4d3b2c"
              strokeWidth="1.4"
            />
            {/* Woven Aso-Oke Inset Panel */}
            <rect x="65" y="334" width="36" height="38" rx="3" fill="url(#gm-aso-oke)" stroke="#c59b4a" strokeWidth="1" />
            {/* Vertical Leather Straps */}
            <rect x="68" y="320" width="5" height="66" fill="url(#gm-leather)" />
            <rect x="93" y="320" width="5" height="66" fill="url(#gm-leather)" />
          </g>
        )}
      </svg>
    </div>
  );
}
