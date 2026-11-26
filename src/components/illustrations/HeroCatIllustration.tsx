"use client";

import React from "react";

export function HeroCatIllustration({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-cream)] p-4 shadow-[var(--card-shadow)] ${className}`}
    >
      <svg
        viewBox="0 0 520 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
        role="img"
        aria-label="Vintage illustration of a curious bespectacled cat reading open books surrounded by stars, a crescent moon, and olive botanicals"
      >
        {/* Warm arch paper backdrop */}
        <rect
          x="10"
          y="10"
          width="500"
          height="400"
          rx="26"
          fill="var(--bg-parchment)"
          fillOpacity="0.55"
          stroke="var(--border-subtle)"
          strokeWidth="1.2"
        />

        {/* Celestial arch sky */}
        <path
          d="M72 345V188C72 95 156 38 260 38C364 38 448 95 448 188V345H72Z"
          fill="var(--bg-cream)"
          stroke="var(--olive)"
          strokeOpacity="0.45"
          strokeWidth="1.3"
        />
        <path
          d="M88 345V192C88 108 164 56 260 56C356 56 432 108 432 192V345"
          stroke="var(--olive)"
          strokeOpacity="0.22"
          strokeDasharray="4 5"
          strokeWidth="1.1"
        />

        {/* Soft celestial aura wash */}
        <circle
          cx="260"
          cy="158"
          r="92"
          fill="var(--bg-butter-soft)"
          fillOpacity="0.85"
        />
        <circle
          cx="345"
          cy="110"
          r="34"
          fill="var(--bg-sage-soft)"
          fillOpacity="0.7"
        />

        {/* Crescent Moon & Constellations */}
        <path
          d="M358 84C344 84 333 95 333 109C333 123 344 134 358 134C363.2 134 368.1 132.4 372.1 129.7C361.4 128.4 353 119.5 353 108.6C353 97.7 361.4 88.8 372.1 87.5C368.1 85.2 363.2 84 358 84Z"
          fill="var(--butter)"
          stroke="var(--forest)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Delicate constellation lines */}
        <path
          d="M126 135L154 102L192 115L174 78"
          stroke="var(--olive)"
          strokeOpacity="0.4"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <circle cx="126" cy="135" r="2.4" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1" />
        <circle cx="154" cy="102" r="2.8" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1" />
        <circle cx="192" cy="115" r="2.2" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1" />
        <circle cx="174" cy="78" r="2.4" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1" />

        {/* Four-pointed vintage stars */}
        <path
          d="M258 68L260.8 75.2L268 78L260.8 80.8L258 88L255.2 80.8L248 78L255.2 75.2L258 68Z"
          fill="var(--butter)"
          stroke="var(--forest)"
          strokeWidth="1.1"
        />
        <path
          d="M386 154L388 159L393 161L388 163L386 168L384 163L379 161L384 159L386 154Z"
          fill="var(--butter)"
          stroke="var(--forest)"
          strokeWidth="1"
        />
        <path
          d="M122 192L123.7 196.3L128 198L123.7 199.7L122 204L120.3 199.7L116 198L120.3 196.3L122 192Z"
          fill="var(--butter)"
          stroke="var(--forest)"
          strokeWidth="1"
        />
        <circle cx="316" cy="86" r="1.8" fill="var(--forest)" fillOpacity="0.45" />
        <circle cx="218" cy="96" r="1.6" fill="var(--forest)" fillOpacity="0.4" />
        <circle cx="404" cy="202" r="2" fill="var(--olive)" fillOpacity="0.55" />

        {/* Left botanical olive branch */}
        <path
          d="M68 330C62 280 76 232 104 190"
          stroke="var(--olive)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path d="M74 282C56 274 52 260 66 254C78 260 80 272 74 282Z" fill="var(--bg-sage-soft)" stroke="var(--olive)" strokeWidth="1.2" />
        <path d="M76 278C92 268 100 278 92 290C82 292 76 286 76 278Z" fill="var(--bg-sage-soft)" stroke="var(--olive)" strokeWidth="1.2" />
        <path d="M84 242C66 232 65 216 79 214C90 220 90 234 84 242Z" fill="var(--bg-sage-soft)" stroke="var(--olive)" strokeWidth="1.2" />
        <path d="M87 238C105 232 110 244 100 253C90 254 85 247 87 238Z" fill="var(--bg-sage-soft)" stroke="var(--olive)" strokeWidth="1.2" />
        <path d="M100 202C88 188 94 174 108 178C113 188 110 198 100 202Z" fill="var(--butter)" fillOpacity="0.65" stroke="var(--olive)" strokeWidth="1.2" />
        <circle cx="79" cy="264" r="3.2" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1" />
        <circle cx="94" cy="222" r="3" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1" />

        {/* Right botanical fern & wildflower sprig */}
        <path
          d="M448 332C454 282 440 234 412 192"
          stroke="var(--olive)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path d="M442 284C460 276 464 262 450 256C438 262 436 274 442 284Z" fill="var(--bg-sage-soft)" stroke="var(--olive)" strokeWidth="1.2" />
        <path d="M440 280C424 270 416 280 424 292C434 294 440 288 440 280Z" fill="var(--bg-sage-soft)" stroke="var(--olive)" strokeWidth="1.2" />
        <path d="M432 242C450 232 451 216 437 214C426 220 426 234 432 242Z" fill="var(--bg-sage-soft)" stroke="var(--olive)" strokeWidth="1.2" />
        <path d="M429 238C411 232 406 244 416 253C426 254 431 247 429 238Z" fill="var(--bg-sage-soft)" stroke="var(--olive)" strokeWidth="1.2" />
        <path d="M416 202C428 188 422 174 408 178C403 188 406 198 416 202Z" fill="var(--butter)" fillOpacity="0.65" stroke="var(--olive)" strokeWidth="1.2" />
        <circle cx="436" cy="264" r="3.2" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1" />

        {/* Table / Shelf Horizon */}
        <line x1="60" y1="345" x2="460" y2="345" stroke="var(--forest)" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="92" y1="355" x2="428" y2="355" stroke="var(--olive)" strokeOpacity="0.4" strokeWidth="1.2" strokeLinecap="round" />

        {/* Stack of Vintage Leather Books */}
        {/* Bottom thick encyclopedia */}
        <rect
          x="130"
          y="314"
          width="216"
          height="31"
          rx="5"
          fill="var(--olive)"
          fillOpacity="0.25"
          stroke="var(--forest)"
          strokeWidth="1.6"
        />
        <line x1="146" y1="322" x2="328" y2="322" stroke="var(--forest)" strokeOpacity="0.45" strokeWidth="1" />
        <line x1="146" y1="337" x2="328" y2="337" stroke="var(--forest)" strokeOpacity="0.45" strokeWidth="1" />
        <rect x="164" y="324" width="66" height="10" rx="2" fill="var(--butter)" fillOpacity="0.7" stroke="var(--forest)" strokeWidth="0.9" />

        {/* Middle butter-gold book */}
        <rect
          x="148"
          y="286"
          width="192"
          height="28"
          rx="5"
          fill="var(--bg-butter-soft)"
          stroke="var(--forest)"
          strokeWidth="1.6"
        />
        <line x1="164" y1="295" x2="322" y2="295" stroke="var(--forest)" strokeOpacity="0.4" strokeWidth="1" />
        <line x1="164" y1="305" x2="322" y2="305" stroke="var(--forest)" strokeOpacity="0.4" strokeWidth="1" />
        <circle cx="292" cy="300" r="4" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1" />

        {/* Top deep botanical book */}
        <rect
          x="164"
          y="262"
          width="168"
          height="24"
          rx="4"
          fill="var(--bg-sage-soft)"
          stroke="var(--forest)"
          strokeWidth="1.6"
        />
        <path d="M236 274H284" stroke="var(--forest)" strokeWidth="1.2" strokeLinecap="round" />

        {/* Steaming Ceramic Teacup on Right */}
        <ellipse cx="388" cy="342" rx="28" ry="4.5" fill="var(--bg-parchment)" stroke="var(--forest)" strokeWidth="1.4" />
        <path
          d="M368 318H408L403 338C402 341 397 343 388 343C379 343 374 341 373 338L368 318Z"
          fill="var(--bg-cream)"
          stroke="var(--forest)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M407 322C414 322 416 332 405 334"
          stroke="var(--forest)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Delicate steam */}
        <path d="M381 310C377 302 385 296 382 288" stroke="var(--olive)" strokeOpacity="0.6" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M393 308C397 300 389 294 394 285" stroke="var(--olive)" strokeOpacity="0.5" strokeWidth="1.2" strokeLinecap="round" />

        {/* Curious Cat Sitting Gracefully Behind Open Book */}
        {/* Curled Tail */}
        <path
          d="M298 256C334 256 352 240 348 220C345 206 331 206 329 218C327 228 338 234 341 226"
          stroke="var(--forest)"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />

        {/* Cat Torso */}
        <path
          d="M204 262C200 220 214 190 246 188C278 186 294 218 292 262H204Z"
          fill="var(--bg-cream)"
          stroke="var(--forest)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Subtle tabby chest shading */}
        <path
          d="M236 196C240 206 254 206 258 196"
          stroke="var(--olive)"
          strokeOpacity="0.45"
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* Cat Head & Pointed Ears */}
        <path
          d="M214 166C212 146 218 124 222 118C226 113 235 128 238 134C244 132 254 132 260 134C263 128 272 113 276 118C280 124 286 146 284 166C282 184 268 194 249 194C230 194 216 184 214 166Z"
          fill="var(--bg-cream)"
          stroke="var(--forest)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Inner ears */}
        <path d="M222 136L224 125L232 135" fill="var(--bg-butter-soft)" stroke="var(--olive)" strokeWidth="1.1" strokeLinejoin="round" />
        <path d="M276 136L274 125L266 135" fill="var(--bg-butter-soft)" stroke="var(--olive)" strokeWidth="1.1" strokeLinejoin="round" />
        {/* Forehead stripes */}
        <path d="M249 135V144" stroke="var(--olive)" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M243 137L245 144" stroke="var(--olive)" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M255 137L253 144" stroke="var(--olive)" strokeWidth="1.1" strokeLinecap="round" />

        {/* Cat Eyes & Round Reading Spectacles */}
        <circle cx="235" cy="158" r="10.5" fill="var(--bg-butter-soft)" fillOpacity="0.35" stroke="var(--butter-deep)" strokeWidth="1.5" />
        <circle cx="263" cy="158" r="10.5" fill="var(--bg-butter-soft)" fillOpacity="0.35" stroke="var(--butter-deep)" strokeWidth="1.5" />
        <path d="M245.5 158H252.5" stroke="var(--butter-deep)" strokeWidth="1.5" />
        <path d="M224.5 157L215 154" stroke="var(--butter-deep)" strokeWidth="1.2" />
        <path d="M273.5 157L283 154" stroke="var(--butter-deep)" strokeWidth="1.2" />

        {/* Curious pupils looking down at the open book */}
        <ellipse cx="235.5" cy="159.5" rx="2.6" ry="3.6" fill="var(--forest)" />
        <ellipse cx="263.5" cy="159.5" rx="2.6" ry="3.6" fill="var(--forest)" />
        <circle cx="234.5" cy="158" r="0.9" fill="var(--bg-cream)" />
        <circle cx="262.5" cy="158" r="0.9" fill="var(--bg-cream)" />

        {/* Nose, mouth, whiskers */}
        <path d="M246 169H252L249 173L246 169Z" fill="var(--terracotta)" stroke="var(--forest)" strokeWidth="0.9" />
        <path d="M249 173C249 176 245 178 243 176" stroke="var(--forest)" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M249 173C249 176 253 178 255 176" stroke="var(--forest)" strokeWidth="1.2" strokeLinecap="round" />
        {/* Whiskers */}
        <path d="M222 169L198 166M221 174L196 175M223 178L202 183" stroke="var(--olive)" strokeOpacity="0.7" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M276 169L300 166M277 174L302 175M275 178L296 183" stroke="var(--olive)" strokeOpacity="0.7" strokeWidth="1.1" strokeLinecap="round" />

        {/* Open Illuminated Almanac Held by Paws */}
        <path
          d="M178 242C204 232 232 236 249 246C266 236 294 232 320 242L312 278C288 269 266 271 249 280C232 271 210 269 186 278L178 242Z"
          fill="var(--bg-cream)"
          stroke="var(--forest)"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <line x1="249" y1="246" x2="249" y2="280" stroke="var(--forest)" strokeWidth="1.4" />
        {/* Miniature illustrations & lines inside open book */}
        <circle cx="215" cy="254" r="6" fill="var(--butter)" fillOpacity="0.75" stroke="var(--forest)" strokeWidth="1" />
        <path d="M196 266H236M262 252H300M262 259H296M262 266H290" stroke="var(--olive)" strokeWidth="1.2" strokeLinecap="round" />

        {/* Cat Paws Resting on Book Edges */}
        <ellipse cx="204" cy="240" rx="10" ry="6.5" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="1.5" />
        <ellipse cx="294" cy="240" rx="10" ry="6.5" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="1.5" />

        {/* Editorial Plate Caption Bottom */}
        <text
          x="260"
          y="386"
          textAnchor="middle"
          fill="var(--ink-muted)"
          fontSize="11"
          letterSpacing="2.8"
          fontFamily="Georgia, serif"
        >
          PLATE I · NOCTURNAL CURIOSITIES
        </text>
      </svg>
    </div>
  );
}
