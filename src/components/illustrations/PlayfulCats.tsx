"use client";

import React, { useState } from "react";
import { Heart, Sparkles, X } from "lucide-react";

/**
 * 1. PEEKING CAT TOP
 * Sits charmingly on the top edge of cards, forms, or banners with paws draped over.
 */
export function PeekingCatTop({
  className = "",
  mood = "curious",
}: {
  className?: string;
  mood?: "curious" | "happy" | "sleepy";
}) {
  return (
    <div
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 160 85"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-28 overflow-visible sm:w-32 transition-transform duration-300 hover:-translate-y-1"
      >
        {/* Cat Head */}
        <path
          d="M32 78C30 52 46 24 80 24C114 24 130 52 128 78H32Z"
          fill="#FFFDF9"
          stroke="#2D4A36"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Left Ear */}
        <path
          d="M40 36L28 8C26 4 36 2 46 12L58 28"
          fill="#FFFDF9"
          stroke="#2D4A36"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Inner Left Ear */}
        <path
          d="M36 28L33 14C34 12 38 12 42 16L48 26"
          fill="#FFB5A7"
          fillOpacity="0.85"
        />

        {/* Right Ear */}
        <path
          d="M120 36L132 8C134 4 124 2 114 12L102 28"
          fill="#FFFDF9"
          stroke="#2D4A36"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Inner Right Ear */}
        <path
          d="M124 28L127 14C126 12 122 12 118 16L112 26"
          fill="#FFB5A7"
          fillOpacity="0.85"
        />

        {/* Playful calico / tabby patches */}
        <path
          d="M48 25C54 28 58 36 54 44C50 50 42 50 38 46"
          fill="#FDE68A"
          stroke="#2D4A36"
          strokeWidth="1.2"
        />
        <path
          d="M112 25C106 28 102 36 106 44C110 50 118 50 122 46"
          fill="#FFAB91"
          stroke="#2D4A36"
          strokeWidth="1.2"
        />

        {/* Cheeks blush */}
        <circle cx="50" cy="58" r="6" fill="#FFCCD5" fillOpacity="0.8" />
        <circle cx="110" cy="58" r="6" fill="#FFCCD5" fillOpacity="0.8" />

        {/* Eyes according to mood */}
        {mood === "happy" ? (
          <>
            <path
              d="M52 48C56 42 66 42 70 48"
              stroke="#2D4A36"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M90 48C94 42 104 42 108 48"
              stroke="#2D4A36"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </>
        ) : mood === "sleepy" ? (
          <>
            <path
              d="M54 50H68"
              stroke="#2D4A36"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M92 50H106"
              stroke="#2D4A36"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            {/* Big curious eyes with sparkle */}
            <circle cx="61" cy="48" r="7" fill="#2D4A36" />
            <circle cx="59" cy="46" r="2.5" fill="#FFFFFF" />
            <circle cx="63" cy="50" r="1.2" fill="#FFFFFF" />

            <circle cx="99" cy="48" r="7" fill="#2D4A36" />
            <circle cx="97" cy="46" r="2.5" fill="#FFFFFF" />
            <circle cx="101" cy="50" r="1.2" fill="#FFFFFF" />
          </>
        )}

        {/* Tiny nose & mouth */}
        <path
          d="M77 56H83L80 60L77 56Z"
          fill="#FF8E72"
          stroke="#2D4A36"
          strokeWidth="1"
        />
        <path
          d="M80 60C78 64 72 65 70 62M80 60C82 64 88 65 90 62"
          stroke="#2D4A36"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Whiskers */}
        <path
          d="M48 56L22 52M48 60L20 62M48 64L24 70"
          stroke="#2D4A36"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M112 56L138 52M112 60L140 62M112 64L136 70"
          stroke="#2D4A36"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Paws draped over the bottom edge */}
        {/* Left Paw */}
        <g>
          <path
            d="M38 72C38 66 46 64 54 64C62 64 68 68 68 76C68 82 48 84 38 82V72Z"
            fill="#FFFDF9"
            stroke="#2D4A36"
            strokeWidth="2.2"
          />
          <line x1="48" y1="72" x2="48" y2="80" stroke="#2D4A36" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="56" y1="72" x2="56" y2="80" stroke="#2D4A36" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* Right Paw */}
        <g>
          <path
            d="M92 76C92 68 98 64 106 64C114 64 122 66 122 72V82C112 84 92 82 92 76Z"
            fill="#FFFDF9"
            stroke="#2D4A36"
            strokeWidth="2.2"
          />
          <line x1="104" y1="72" x2="104" y2="80" stroke="#2D4A36" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="112" y1="72" x2="112" y2="80" stroke="#2D4A36" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}

/**
 * 2. NAPPING SLEEPY CAT
 * Curled up peacefully asleep with sweet floating 'z's.
 */
export function SleepingCat({ className = "" }: { className?: string }) {
  return (
    <div className={`select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 150 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-24 sm:w-28 overflow-visible"
      >
        {/* Soft pastel rug beneath */}
        <ellipse cx="75" cy="76" rx="66" ry="18" fill="#FFF2D6" stroke="#2D4A36" strokeWidth="1.4" strokeDasharray="3 3" />

        {/* Curled Body */}
        <path
          d="M36 68C26 50 38 28 68 26C100 24 118 42 118 64C118 80 96 84 72 84C48 84 36 78 36 68Z"
          fill="#FFFDF9"
          stroke="#2D4A36"
          strokeWidth="2.2"
        />

        {/* Tabby stripes on body */}
        <path d="M68 28C68 36 72 44 76 46M84 30C82 38 86 44 90 46M54 32C56 38 58 44 56 48" stroke="#FDE68A" strokeWidth="4" strokeLinecap="round" />

        {/* Head tucked in */}
        <circle cx="48" cy="56" r="20" fill="#FFFDF9" stroke="#2D4A36" strokeWidth="2.2" />
        
        {/* Left & Right Ears */}
        <path d="M34 42L28 28L42 36" fill="#FFFDF9" stroke="#2D4A36" strokeWidth="2" strokeLinejoin="round" />
        <path d="M52 38L62 26L64 40" fill="#FFFDF9" stroke="#2D4A36" strokeWidth="2" strokeLinejoin="round" />
        <path d="M33 34L30 29L38 33" fill="#FFB5A7" />
        <path d="M55 36L59 29L60 37" fill="#FFB5A7" />

        {/* Sleeping peaceful closed eyes */}
        <path d="M38 56C40 59 44 59 46 56" stroke="#2D4A36" strokeWidth="2" strokeLinecap="round" />
        <path d="M52 56C54 59 58 59 60 56" stroke="#2D4A36" strokeWidth="2" strokeLinecap="round" />
        
        {/* Blush */}
        <circle cx="36" cy="62" r="3.5" fill="#FFCCD5" />
        <circle cx="62" cy="62" r="3.5" fill="#FFCCD5" />

        {/* Nose & Whiskers */}
        <path d="M48 61L50 63L52 61" stroke="#FF8E72" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M34 60L24 59M34 64L22 66" stroke="#2D4A36" strokeWidth="1.2" strokeLinecap="round" />

        {/* Curled Tail wrapping around nose */}
        <path
          d="M116 68C126 66 128 54 122 48C116 42 108 48 104 56C98 68 84 76 68 76"
          stroke="#2D4A36"
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
        />

        {/* Floating peaceful "z z z" */}
        <g className="animate-pulse">
          <text x="96" y="22" fill="#5B7154" fontSize="13" fontWeight="bold" fontFamily="sans-serif">z</text>
          <text x="108" y="14" fill="#5B7154" fontSize="11" fontWeight="bold" fontFamily="sans-serif">z</text>
          <text x="118" y="8" fill="#5B7154" fontSize="9" fontWeight="bold" fontFamily="sans-serif">z</text>
        </g>
      </svg>
    </div>
  );
}

/**
 * 3. PLAYFUL CAT BATTING AT YARN / CELESTIAL STAR
 * Reaches high with its paw, swatting cheerfully!
 */
export function BattingCatYarn({ className = "" }: { className?: string }) {
  return (
    <div className={`select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 140 130"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-24 sm:w-28 overflow-visible"
      >
        {/* Dangling star on golden thread */}
        <line x1="102" y1="0" x2="102" y2="34" stroke="#EBD074" strokeWidth="1.5" strokeDasharray="2 2" />
        <path
          d="M102 30L104 35L109 37L104 39L102 44L100 39L95 37L100 35L102 30Z"
          fill="#FDE68A"
          stroke="#2D4A36"
          strokeWidth="1.3"
        />
        <circle cx="102" cy="37" r="1.5" fill="#FF8E72" />

        {/* Cat Body sitting looking up */}
        <path
          d="M44 116C36 102 42 78 58 72C76 66 84 84 84 104C84 116 68 122 44 116Z"
          fill="#FFFDF9"
          stroke="#2D4A36"
          strokeWidth="2.2"
        />

        {/* Tail curved with excitement */}
        <path
          d="M40 114C24 114 14 98 22 84C26 76 34 82 32 88C30 94 36 102 44 106"
          stroke="#2D4A36"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Head tilted upward */}
        <circle cx="70" cy="62" r="18" fill="#FFFDF9" stroke="#2D4A36" strokeWidth="2.2" />
        
        {/* Ears */}
        <path d="M58 48L52 36L66 42" fill="#FFFDF9" stroke="#2D4A36" strokeWidth="2" strokeLinejoin="round" />
        <path d="M76 46L86 34L88 48" fill="#FFFDF9" stroke="#2D4A36" strokeWidth="2" strokeLinejoin="round" />
        <path d="M56 42L54 38L62 42" fill="#FFB5A7" />
        <path d="M80 44L84 38L85 46" fill="#FFB5A7" />

        {/* Wide excited eyes looking UP at the star */}
        <ellipse cx="68" cy="58" rx="4.5" ry="5.5" fill="#2D4A36" />
        <circle cx="67" cy="55.5" r="1.8" fill="#FFFFFF" />
        <ellipse cx="80" cy="60" rx="4.5" ry="5.5" fill="#2D4A36" />
        <circle cx="79" cy="57.5" r="1.8" fill="#FFFFFF" />

        {/* Cute open "o" mouth */}
        <circle cx="74" cy="68" r="2.2" fill="#FF8E72" stroke="#2D4A36" strokeWidth="1" />
        <circle cx="62" cy="66" r="3.2" fill="#FFCCD5" />
        <circle cx="84" cy="68" r="3.2" fill="#FFCCD5" />

        {/* Reaching Paw swiping at star! */}
        <path
          d="M74 74C82 68 94 54 98 42C100 38 106 40 104 44C100 56 88 74 80 82"
          fill="#FFFDF9"
          stroke="#2D4A36"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="100" cy="42" r="3.5" fill="#FFFDF9" stroke="#2D4A36" strokeWidth="1.8" />
        {/* Toe beans on reaching paw */}
        <circle cx="100" cy="42" r="1.5" fill="#FF8E72" />
      </svg>
    </div>
  );
}

/**
 * 4. SCHOLAR CAT WITH ROUND GLASSES & BOOK
 * Intellectual, dignified, and totally adorable.
 */
export function ScholarCat({ className = "" }: { className?: string }) {
  return (
    <div className={`select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 130 130"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-24 sm:w-28 overflow-visible"
      >
        {/* Little open book on table */}
        <path
          d="M34 110C48 105 60 107 65 112C70 107 82 105 96 110L92 124C80 120 70 121 65 125C60 121 50 120 38 124L34 110Z"
          fill="#FFF9E6"
          stroke="#2D4A36"
          strokeWidth="1.8"
        />
        <line x1="65" y1="112" x2="65" y2="125" stroke="#2D4A36" strokeWidth="1.4" />

        {/* Cat Torso */}
        <path
          d="M48 112C44 90 52 74 65 74C78 74 86 90 82 112H48Z"
          fill="#FFFDF9"
          stroke="#2D4A36"
          strokeWidth="2.2"
        />
        {/* Little green bowtie */}
        <polygon points="65,77 58,72 58,82" fill="#5B7154" stroke="#2D4A36" strokeWidth="1.2" />
        <polygon points="65,77 72,72 72,82" fill="#5B7154" stroke="#2D4A36" strokeWidth="1.2" />
        <circle cx="65" cy="77" r="2.2" fill="#EBD074" stroke="#2D4A36" strokeWidth="1" />

        {/* Head */}
        <circle cx="65" cy="52" r="19" fill="#FFFDF9" stroke="#2D4A36" strokeWidth="2.2" />

        {/* Pointy ears */}
        <path d="M50 38L42 22L58 32" fill="#FFFDF9" stroke="#2D4A36" strokeWidth="2" strokeLinejoin="round" />
        <path d="M72 32L88 22L80 38" fill="#FFFDF9" stroke="#2D4A36" strokeWidth="2" strokeLinejoin="round" />
        <path d="M48 33L45 27L54 32" fill="#FFB5A7" />
        <path d="M76 33L85 27L82 33" fill="#FFB5A7" />

        {/* Round Scholar Spectacles */}
        <circle cx="57" cy="52" r="7.5" fill="#FFF8E7" fillOpacity="0.4" stroke="#9C7615" strokeWidth="1.8" />
        <circle cx="73" cy="52" r="7.5" fill="#FFF8E7" fillOpacity="0.4" stroke="#9C7615" strokeWidth="1.8" />
        <line x1="64.5" y1="52" x2="65.5" y2="52" stroke="#9C7615" strokeWidth="1.8" />
        <line x1="49.5" y1="51" x2="45" y2="50" stroke="#9C7615" strokeWidth="1.4" />
        <line x1="80.5" y1="51" x2="85" y2="50" stroke="#9C7615" strokeWidth="1.4" />

        {/* Wise, proud eyes */}
        <ellipse cx="57" cy="52" rx="2.5" ry="3.5" fill="#2D4A36" />
        <ellipse cx="73" cy="52" rx="2.5" ry="3.5" fill="#2D4A36" />
        <circle cx="56" cy="51" r="1" fill="#FFFFFF" />
        <circle cx="72" cy="51" r="1" fill="#FFFFFF" />

        {/* Nose, mouth, whiskers */}
        <path d="M63 60L65 62L67 60" stroke="#FF8E72" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M48 60L36 59M48 63L34 65" stroke="#2D4A36" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M82 60L94 59M82 63L96 65" stroke="#2D4A36" strokeWidth="1.2" strokeLinecap="round" />

        {/* Tiny paws resting on book */}
        <ellipse cx="52" cy="108" rx="5" ry="3.5" fill="#FFFDF9" stroke="#2D4A36" strokeWidth="1.6" />
        <ellipse cx="78" cy="108" rx="5" ry="3.5" fill="#FFFDF9" stroke="#2D4A36" strokeWidth="1.6" />
      </svg>
    </div>
  );
}

/**
 * 5. CAT PAW STAMP ICON
 * Soft, elegant, joyful paw print for buttons & rewards.
 */
export function CatPawStamp({
  className = "h-4 w-4",
  color = "#2D4A36",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="12" cy="15" rx="5" ry="4" fill={color} />
      <circle cx="7" cy="9.5" r="2.2" fill={color} />
      <circle cx="10.5" cy="7.2" r="2.2" fill={color} />
      <circle cx="13.5" cy="7.2" r="2.2" fill={color} />
      <circle cx="17" cy="9.5" r="2.2" fill={color} />
    </svg>
  );
}

/**
 * 6. INTERACTIVE FLOATING CURIOSITY COMPANION ("MIMI THE CURIOUS CAT")
 * Sits playfully in the corner; clicking gives a lovely purr and an uplifting curiosity thought!
 */
const CAT_THOUGHTS = [
  "Did you know? A cat's purr vibrates at 25–150 Hz, a frequency that promotes tissue healing!",
  "Curiosity didn't harm the cat—it gave us astronomy, microscopy, and warm tea!",
  "Cats spend about 70% of their lives napping, dreaming of catching celestial stars.",
  "Isaac Newton loved cats so much he is credited with inventing the pet door!",
  "Take a deep breath and look at something small with wonder today.",
];

export function FloatingCuriosityCat() {
  const [open, setOpen] = useState(false);
  const [petCount, setPetCount] = useState(0);
  const [sparkling, setSparkling] = useState(false);

  const currentThought = CAT_THOUGHTS[petCount % CAT_THOUGHTS.length];

  const handlePet = () => {
    setSparkling(true);
    setPetCount((c) => c + 1);
    setOpen(true);
    setTimeout(() => setSparkling(false), 900);
  };

  return (
    <div className="fixed right-4 bottom-5 z-40 sm:right-6 sm:bottom-6">
      {/* Speech bubble popup */}
      {open && (
        <div className="mb-3 w-72 rounded-3xl border border-[var(--border-strong)] bg-white p-4 shadow-xl sm:w-80 transition-all animate-in fade-in slide-in-from-bottom-2 dark:bg-[#1a221c]">
          <div className="flex items-start justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
            <div className="flex items-center gap-1.5">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FFE68C] text-xs">
                ✨
              </span>
              <span className="text-xs font-bold text-[var(--forest)] uppercase tracking-wider">
                Mimi&apos;s Purr of the Day
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full p-1 text-[var(--ink-muted)] hover:bg-[var(--bg-parchment)]"
              aria-label="Close message"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-primary)]">
            &ldquo;{currentThought}&rdquo;
          </p>

          <div className="mt-3 flex items-center justify-between pt-1 text-[11px] text-[var(--ink-muted)]">
            <span>Patted {petCount} {petCount === 1 ? "time" : "times"} · Purr...</span>
            <button
              type="button"
              onClick={handlePet}
              className="inline-flex items-center gap-1 font-semibold text-[var(--forest)] hover:underline"
            >
              <Heart className="h-3 w-3 fill-current text-[#FF7F62]" />
              <span>Pet again</span>
            </button>
          </div>
        </div>
      )}

      {/* Button with sitting cat */}
      <button
        type="button"
        onClick={handlePet}
        title="Pet Mimi the Curiosity Cat!"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-[var(--forest)] bg-white shadow-lg transition-transform hover:scale-110 active:scale-95 focus:outline-none dark:bg-[#1f2d23]"
      >
        {/* Floating heart on pet */}
        {sparkling && (
          <span className="pointer-events-none absolute -top-4 -right-1 text-sm animate-bounce">
            💖
          </span>
        )}

        {/* Cute sitting white cat icon with ears */}
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-9 w-9 overflow-visible"
        >
          {/* Head */}
          <circle cx="20" cy="20" r="11" fill="#FFFDF9" stroke="#2D4A36" strokeWidth="1.8" />
          {/* Ears */}
          <path d="M12 12L8 4L16 8" fill="#FFFDF9" stroke="#2D4A36" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M28 12L32 4L24 8" fill="#FFFDF9" stroke="#2D4A36" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M11 9L9 6L14 8" fill="#FFB5A7" />
          <path d="M29 9L31 6L26 8" fill="#FFB5A7" />
          {/* Eyes */}
          <circle cx="16" cy="19" r="1.8" fill="#2D4A36" />
          <circle cx="24" cy="19" r="1.8" fill="#2D4A36" />
          {/* Nose */}
          <path d="M19 23L20 24L21 23" stroke="#FF8E72" strokeWidth="1.2" strokeLinecap="round" />
          {/* Cheeks */}
          <circle cx="14" cy="22" r="1.6" fill="#FFCCD5" />
          <circle cx="26" cy="22" r="1.6" fill="#FFCCD5" />
        </svg>

        {/* Small badge */}
        <span className="absolute -top-1 -left-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#FFE68C] text-[10px] font-bold text-[#1F2D23] shadow-xs">
          <Sparkles className="h-3 w-3 text-[#9C7615]" />
        </span>
      </button>
    </div>
  );
}
