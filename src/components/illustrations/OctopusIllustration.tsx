"use client";

import React from "react";

export function OctopusIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-auto w-full ${className}`}
      role="img"
      aria-label="Vintage naturalist engraving of a Pacific octopus showing its three hearts"
    >
      {/* Botanical Arch Plate Backdrop */}
      <rect
        x="10"
        y="10"
        width="400"
        height="320"
        rx="22"
        fill="var(--bg-parchment)"
        fillOpacity="0.55"
        stroke="var(--border-subtle)"
        strokeWidth="1.2"
      />
      <circle cx="210" cy="155" r="105" fill="var(--bg-butter-soft)" fillOpacity="0.72" />
      <circle
        cx="210"
        cy="155"
        r="122"
        stroke="var(--olive)"
        strokeOpacity="0.28"
        strokeDasharray="4 4"
        strokeWidth="1.1"
      />

      {/* Delicate Sea Kelp & Ocean Flora */}
      <path d="M58 295C52 245 72 206 58 158" stroke="var(--olive)" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M60 238C45 228 45 215 58 214" stroke="var(--olive)" strokeOpacity="0.5" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M362 295C368 245 348 206 362 158" stroke="var(--olive)" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M360 238C375 228 375 215 362 214" stroke="var(--olive)" strokeOpacity="0.5" strokeWidth="1.3" strokeLinecap="round" />

      {/* Octopus Mantle & Head */}
      <path
        d="M164 134C154 90 176 54 212 54C248 54 270 90 258 134C254 152 246 165 240 174H182C176 165 168 152 164 134Z"
        fill="var(--bg-cream)"
        stroke="var(--forest)"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Fine anatomical stippling & vascular lines */}
      <path
        d="M192 98C198 112 204 126 211 136M230 98C224 112 218 126 211 136"
        stroke="var(--olive)"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        strokeDasharray="2 3"
      />

      {/* THREE HEARTS: Two Branchial (Gill) Hearts + One Systemic Heart */}
      {/* Left Branchial Heart */}
      <path
        d="M188 124C184 118 175 119 175 127C175 133 188 140 188 140C188 140 201 133 201 127C201 119 192 118 188 124Z"
        fill="var(--terracotta)"
        fillOpacity="0.88"
        stroke="var(--forest)"
        strokeWidth="1.3"
      />
      {/* Right Branchial Heart */}
      <path
        d="M234 124C230 118 221 119 221 127C221 133 234 140 234 140C234 140 247 133 247 127C247 119 238 118 234 124Z"
        fill="var(--terracotta)"
        fillOpacity="0.88"
        stroke="var(--forest)"
        strokeWidth="1.3"
      />
      {/* Central Larger Systemic Heart */}
      <path
        d="M211 88C205 79 193 81 193 92C193 101 211 112 211 112C211 112 229 101 229 92C229 81 217 79 211 88Z"
        fill="var(--butter)"
        stroke="var(--forest)"
        strokeWidth="1.6"
      />

      {/* Calm expressive octopus eyes */}
      <circle cx="187" cy="162" r="5.5" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="1.5" />
      <rect x="184" y="161" width="6" height="2" rx="1" fill="var(--forest)" />
      <circle cx="235" cy="162" r="5.5" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="1.5" />
      <rect x="232" y="161" width="6" height="2" rx="1" fill="var(--forest)" />

      {/* Graceful Curling Tentacles */}
      <path
        d="M180 174C150 188 110 184 94 210C82 228 96 248 114 236C124 230 116 218 108 222"
        stroke="var(--forest)"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M188 176C162 204 128 230 120 262C115 280 134 290 144 274C150 264 140 256 134 263"
        stroke="var(--forest)"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M200 176C188 214 166 250 172 282C176 298 196 296 196 280"
        stroke="var(--forest)"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M211 176C211 218 206 256 214 288C218 300 232 294 230 280"
        stroke="var(--forest)"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M224 176C236 214 256 250 250 282C246 298 228 296 232 280"
        stroke="var(--forest)"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M236 176C262 204 294 230 302 262C307 280 288 290 278 274C272 264 282 256 288 263"
        stroke="var(--forest)"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M242 174C272 188 312 184 328 210C340 228 326 248 308 236C298 230 306 218 314 222"
        stroke="var(--forest)"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Delicate suction cups & floating oxygen bubbles */}
      <circle cx="144" cy="196" r="2.3" fill="var(--butter)" stroke="var(--forest)" strokeWidth="0.9" />
      <circle cx="128" cy="200" r="2.1" fill="var(--butter)" stroke="var(--forest)" strokeWidth="0.9" />
      <circle cx="278" cy="196" r="2.3" fill="var(--butter)" stroke="var(--forest)" strokeWidth="0.9" />
      <circle cx="294" cy="200" r="2.1" fill="var(--butter)" stroke="var(--forest)" strokeWidth="0.9" />
      <circle cx="116" cy="126" r="4" stroke="var(--olive)" strokeOpacity="0.5" strokeWidth="1.2" />
      <circle cx="102" cy="104" r="2.5" stroke="var(--olive)" strokeOpacity="0.45" strokeWidth="1.1" />
      <circle cx="308" cy="116" r="4.2" stroke="var(--olive)" strokeOpacity="0.5" strokeWidth="1.2" />
      <circle cx="322" cy="96" r="2.4" stroke="var(--olive)" strokeOpacity="0.45" strokeWidth="1.1" />

      {/* Naturalist Callouts */}
      <line x1="229" y1="90" x2="292" y2="76" stroke="var(--olive)" strokeOpacity="0.65" strokeWidth="1" />
      <text x="297" y="79" fill="var(--ink-secondary)" fontSize="9.5" fontFamily="Georgia, serif">
        Systemic heart
      </text>
      <line x1="175" y1="128" x2="112" y2="114" stroke="var(--olive)" strokeOpacity="0.65" strokeWidth="1" />
      <text x="58" y="117" fill="var(--ink-secondary)" fontSize="9.5" fontFamily="Georgia, serif">
        Gill hearts (2)
      </text>

      <text
        x="210"
        y="314"
        textAnchor="middle"
        fill="var(--ink-muted)"
        fontSize="10.5"
        letterSpacing="2.4"
        fontFamily="Georgia, serif"
      >
        FIG. III · CEPHALOPOD CIRCULATION
      </text>
    </svg>
  );
}
