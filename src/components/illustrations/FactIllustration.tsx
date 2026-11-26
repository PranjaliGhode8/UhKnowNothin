"use client";

import React from "react";
import { OctopusIllustration } from "@/components/illustrations/OctopusIllustration";
import type { CategorySlug } from "@/types/content";

interface FactIllustrationProps {
  illustrationKey: string;
  category?: CategorySlug;
  compact?: boolean;
  className?: string;
}

function PlateFrame({
  children,
  accent,
  label,
  compact,
}: {
  children: React.ReactNode;
  accent: string;
  label?: string;
  compact?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 360 250"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full"
      aria-hidden="true"
    >
      <rect
        x="6"
        y="6"
        width="348"
        height="238"
        rx="18"
        fill="var(--bg-parchment)"
        fillOpacity="0.58"
        stroke="var(--border-subtle)"
        strokeWidth="1.2"
      />
      <rect
        x="15"
        y="15"
        width="330"
        height="220"
        rx="14"
        fill="var(--bg-cream)"
        fillOpacity="0.72"
        stroke="var(--olive)"
        strokeOpacity="0.22"
        strokeWidth="1"
      />
      <circle cx="180" cy="118" r="76" fill={accent} fillOpacity="0.68" />
      <circle
        cx="180"
        cy="118"
        r="90"
        stroke="var(--olive)"
        strokeOpacity="0.2"
        strokeDasharray="3 4"
        strokeWidth="1"
      />
      {/* Delicate corner celestial & botanical dots */}
      <path
        d="M36 38L38 43L43 45L38 47L36 52L34 47L29 45L34 43L36 38Z"
        fill="var(--butter)"
        stroke="var(--forest)"
        strokeWidth="0.9"
      />
      <path
        d="M324 38L325.6 42L329.6 43.6L325.6 45.2L324 49.2L322.4 45.2L318.4 43.6L322.4 42L324 38Z"
        fill="var(--butter)"
        stroke="var(--forest)"
        strokeWidth="0.9"
      />
      <path
        d="M34 198C44 196 52 188 54 178C44 180 36 188 34 198Z"
        fill="var(--bg-sage-soft)"
        stroke="var(--olive)"
        strokeWidth="1"
      />
      <path
        d="M326 198C316 196 308 188 306 178C316 180 324 188 326 198Z"
        fill="var(--bg-sage-soft)"
        stroke="var(--olive)"
        strokeWidth="1"
      />
      {children}
      {!compact && label && (
        <text
          x="180"
          y="224"
          textAnchor="middle"
          fill="var(--ink-muted)"
          fontSize="9"
          letterSpacing="2.1"
          fontFamily="Georgia, serif"
        >
          {label}
        </text>
      )}
    </svg>
  );
}

function renderTopicArt(key: string): { label: string; accent: string; node: React.ReactNode } {
  switch (key) {
    case "flamingo-pigment":
      return {
        label: "ORNITHOLOGY · PIGMENTATION",
        accent: "var(--bg-butter-soft)",
        node: (
          <g>
            {/* Graceful Flamingo Standing on One Leg in Lagoon */}
            <path d="M110 194H250" stroke="var(--olive)" strokeOpacity="0.6" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M132 199H228" stroke="var(--olive)" strokeOpacity="0.3" strokeWidth="1.1" strokeLinecap="round" />
            {/* Standing leg & tucked leg */}
            <path d="M180 144V194M173 194H187" stroke="var(--forest)" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M188 144L174 166L186 168" stroke="var(--forest)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            {/* Plump feathered body */}
            <path
              d="M148 122C148 102 174 96 198 106C218 114 224 134 206 144C186 154 148 144 148 122Z"
              fill="var(--terracotta)"
              fillOpacity="0.34"
              stroke="var(--forest)"
              strokeWidth="1.8"
            />
            <path d="M164 122C176 116 190 120 198 130" stroke="var(--forest)" strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round" />
            {/* S-curved neck & head */}
            <path
              d="M158 116C136 96 144 62 172 58C184 56 192 64 190 74"
              stroke="var(--forest)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="187" cy="64" r="8" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="1.6" />
            <path d="M194 64C204 65 206 72 200 77L193 69" fill="var(--forest)" />
            <circle cx="189" cy="62" r="1.4" fill="var(--forest)" />
            {/* Tiny carotenoid droplets */}
            <circle cx="240" cy="88" r="4" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1" />
            <circle cx="252" cy="104" r="3" fill="var(--terracotta)" fillOpacity="0.65" stroke="var(--forest)" strokeWidth="1" />
          </g>
        ),
      };

    case "honeybee-botanical":
      return {
        label: "ENTOMOLOGY · CONFIGURAL VISION",
        accent: "var(--bg-butter-soft)",
        node: (
          <g>
            {/* Wildflower + Honeybee + Geometry Grid */}
            <circle cx="180" cy="116" r="52" stroke="var(--olive)" strokeOpacity="0.26" strokeDasharray="3 3" strokeWidth="1" />
            {/* Botanical blossoms */}
            <path d="M110 188C118 164 124 146 130 132" stroke="var(--olive)" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="132" cy="124" r="10" fill="var(--butter)" fillOpacity="0.8" stroke="var(--forest)" strokeWidth="1.3" />
            <path d="M250 188C242 164 236 146 230 132" stroke="var(--olive)" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="228" cy="124" r="10" fill="var(--butter)" fillOpacity="0.8" stroke="var(--forest)" strokeWidth="1.3" />
            {/* Honeybee Wings */}
            <ellipse cx="164" cy="90" rx="22" ry="12" transform="rotate(-24 164 90)" fill="var(--bg-cream)" fillOpacity="0.85" stroke="var(--forest)" strokeWidth="1.4" />
            <ellipse cx="196" cy="90" rx="22" ry="12" transform="rotate(24 196 90)" fill="var(--bg-cream)" fillOpacity="0.85" stroke="var(--forest)" strokeWidth="1.4" />
            {/* Bee Abdomen & Thorax */}
            <ellipse cx="180" cy="134" rx="18" ry="24" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1.8" />
            <path d="M164 126H196M163 136H197M166 146H194" stroke="var(--forest)" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="180" cy="105" r="11" fill="var(--forest)" />
            <circle cx="180" cy="91" r="8" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="1.6" />
            <path d="M175 84C170 74 163 72 158 75M185 84C190 74 197 72 202 75" stroke="var(--forest)" strokeWidth="1.3" strokeLinecap="round" />
            {/* Compound Eye Triangle */}
            <circle cx="176" cy="90" r="2" fill="var(--forest)" />
            <circle cx="184" cy="90" r="2" fill="var(--forest)" />
          </g>
        ),
      };

    case "wombat-cubes":
      return {
        label: "MARSUPIALIA · CUBIC GEOMETRY",
        accent: "var(--bg-sage-soft)",
        node: (
          <g>
            {/* Friendly Vintage Wombat + Stacked Geometric Cubes */}
            <path d="M88 178H272" stroke="var(--olive)" strokeOpacity="0.6" strokeWidth="1.4" strokeLinecap="round" />
            {/* Wombat Body */}
            <path
              d="M108 156C106 122 132 104 168 106C194 108 212 124 212 148C212 162 204 172 194 176H122C112 176 108 168 108 156Z"
              fill="var(--bg-cream)"
              stroke="var(--forest)"
              strokeWidth="1.8"
            />
            {/* Head & Round Ears */}
            <circle cx="204" cy="136" r="22" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="1.8" />
            <path d="M190 118C186 108 196 104 202 114" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="1.5" />
            <ellipse cx="218" cy="138" rx="6" ry="4.5" fill="var(--forest)" />
            <circle cx="206" cy="130" r="2.2" fill="var(--forest)" />
            {/* Sturdy legs */}
            <path d="M128 174V182M144 174V182M180 174V182M194 174V182" stroke="var(--forest)" strokeWidth="2.4" strokeLinecap="round" />
            {/* Two Isometric Cubes */}
            <g transform="translate(234, 134)">
              <polygon points="16,0 32,9 16,18 0,9" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1.3" />
              <polygon points="0,9 16,18 16,36 0,27" fill="var(--bg-butter-soft)" stroke="var(--forest)" strokeWidth="1.3" />
              <polygon points="16,18 32,9 32,27 16,36" fill="var(--olive)" fillOpacity="0.35" stroke="var(--forest)" strokeWidth="1.3" />
            </g>
            <g transform="translate(248, 108) scale(0.76)">
              <polygon points="16,0 32,9 16,18 0,9" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1.5" />
              <polygon points="0,9 16,18 16,36 0,27" fill="var(--bg-butter-soft)" stroke="var(--forest)" strokeWidth="1.5" />
              <polygon points="16,18 32,9 32,27 16,36" fill="var(--olive)" fillOpacity="0.35" stroke="var(--forest)" strokeWidth="1.5" />
            </g>
          </g>
        ),
      };

    case "venus-retrograde":
      return {
        label: "ASTRONOMY · RETROGRADE ORBIT",
        accent: "var(--bg-butter-soft)",
        node: (
          <g>
            {/* Orbital ring & Venus */}
            <ellipse cx="180" cy="122" rx="96" ry="38" stroke="var(--olive)" strokeOpacity="0.5" strokeDasharray="5 4" strokeWidth="1.3" />
            <circle cx="180" cy="122" r="46" fill="var(--butter)" fillOpacity="0.72" stroke="var(--forest)" strokeWidth="1.8" />
            {/* Swirled Sulfuric Cloud Bands */}
            <path d="M144 108C164 100 196 102 216 112" stroke="var(--forest)" strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M138 126C162 134 198 134 222 122" stroke="var(--forest)" strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M150 144C172 150 198 148 214 140" stroke="var(--forest)" strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round" />
            {/* Retrograde Circular Arrow */}
            <path d="M126 94C138 72 162 62 188 64" stroke="var(--terracotta)" strokeWidth="2" strokeLinecap="round" />
            <path d="M123 86L125 96L135 93" stroke="var(--terracotta)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="268" cy="108" r="8" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="1.4" />
          </g>
        ),
      };

    case "saturn-hexagon":
      return {
        label: "CASSINI ARCHIVE · POLAR HEXAGON",
        accent: "var(--bg-butter-soft)",
        node: (
          <g>
            {/* Saturn Rings & Polar Hexagon Focus */}
            <ellipse cx="180" cy="128" rx="116" ry="34" transform="rotate(-14 180 128)" stroke="var(--forest)" strokeWidth="1.6" />
            <ellipse cx="180" cy="128" rx="98" ry="26" transform="rotate(-14 180 128)" stroke="var(--olive)" strokeWidth="1.2" />
            <circle cx="180" cy="122" r="48" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="1.8" />
            {/* Crisp North Pole Hexagon */}
            <polygon
              points="180,78 202,91 202,116 180,129 158,116 158,91"
              fill="var(--butter)"
              fillOpacity="0.82"
              stroke="var(--forest)"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <polygon
              points="180,88 193,96 193,111 180,119 167,111 167,96"
              fill="none"
              stroke="var(--terracotta)"
              strokeWidth="1.2"
              strokeDasharray="3 2"
            />
            <circle cx="180" cy="103.5" r="4" fill="var(--forest)" />
          </g>
        ),
      };

    case "neutron-star":
      return {
        label: "ASTROPHYSICS · PULSAR CORE",
        accent: "var(--bg-sage-soft)",
        node: (
          <g>
            {/* Pulsar magnetic field lines & lighthouse beams */}
            <ellipse cx="148" cy="118" rx="44" ry="28" stroke="var(--olive)" strokeOpacity="0.48" strokeWidth="1.2" />
            <ellipse cx="212" cy="118" rx="44" ry="28" stroke="var(--olive)" strokeOpacity="0.48" strokeWidth="1.2" />
            <path d="M180 118L108 42M180 118L252 194" stroke="var(--butter)" strokeWidth="6" strokeOpacity="0.65" strokeLinecap="round" />
            <path d="M180 118L108 42M180 118L252 194" stroke="var(--forest)" strokeWidth="1.2" strokeDasharray="4 3" strokeLinecap="round" />
            <circle cx="180" cy="118" r="19" fill="var(--butter)" stroke="var(--forest)" strokeWidth="2" />
            <circle cx="180" cy="118" r="7" fill="var(--forest)" />
            {/* Sugar cube comparison icon */}
            <g transform="translate(248, 72)">
              <polygon points="12,0 24,6 12,12 0,6" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="1.2" />
              <polygon points="0,6 12,12 12,24 0,18" fill="var(--bg-parchment)" stroke="var(--forest)" strokeWidth="1.2" />
              <polygon points="12,12 24,6 24,18 12,24" fill="var(--butter)" fillOpacity="0.65" stroke="var(--forest)" strokeWidth="1.2" />
            </g>
          </g>
        ),
      };

    case "voyager-record":
      return {
        label: "INTERSTELLAR · GOLDEN RECORD",
        accent: "var(--bg-butter-soft)",
        node: (
          <g>
            {/* Voyager Golden Phonograph Disc */}
            <circle cx="180" cy="120" r="62" fill="var(--butter)" fillOpacity="0.82" stroke="var(--forest)" strokeWidth="2" />
            <circle cx="180" cy="120" r="50" stroke="var(--forest)" strokeOpacity="0.35" strokeWidth="1" />
            <circle cx="180" cy="120" r="39" stroke="var(--forest)" strokeOpacity="0.35" strokeWidth="1" />
            <circle cx="180" cy="120" r="28" stroke="var(--forest)" strokeOpacity="0.35" strokeWidth="1" />
            <circle cx="180" cy="120" r="14" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="1.6" />
            <circle cx="180" cy="120" r="4" fill="var(--forest)" />
            {/* Pulsar map starburst beside disc */}
            <g transform="translate(88, 120)">
              <path d="M0 -18V18M-18 0H18M-12 -12L12 12M-12 12L12 -12" stroke="var(--forest)" strokeWidth="1.1" />
              <circle cx="0" cy="0" r="2.5" fill="var(--forest)" />
            </g>
            {/* Phonograph stylus needle arm */}
            <path d="M262 66L230 112" stroke="var(--forest)" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="262" cy="66" r="6" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="1.5" />
          </g>
        ),
      };

    case "oxford-spire":
      return {
        label: "CHRONICLE · 1096 CE",
        accent: "var(--bg-sage-soft)",
        node: (
          <g>
            {/* Historic Oxford Gothic Spire & Open Book */}
            <path d="M116 178H244" stroke="var(--forest)" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M150 178V114L180 54L210 114V178" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M168 178V142C168 134 192 134 192 142V178" fill="var(--butter)" fillOpacity="0.65" stroke="var(--forest)" strokeWidth="1.5" />
            <circle cx="180" cy="112" r="9" fill="var(--bg-butter-soft)" stroke="var(--forest)" strokeWidth="1.3" />
            <path d="M130 178V134L142 122L150 134" fill="var(--bg-parchment)" stroke="var(--forest)" strokeWidth="1.4" />
            <path d="M210 134L218 122L230 134V178" fill="var(--bg-parchment)" stroke="var(--forest)" strokeWidth="1.4" />
            <line x1="180" y1="42" x2="180" y2="54" stroke="var(--forest)" strokeWidth="1.6" />
          </g>
        ),
      };

    case "cleopatra-moon":
      return {
        label: "TIMELINE · GIZA TO APOLLO",
        accent: "var(--bg-butter-soft)",
        node: (
          <g>
            {/* Great Pyramid + Crescent Moon & Apollo Orbital Arc */}
            <path d="M90 178H270" stroke="var(--forest)" strokeWidth="1.6" strokeLinecap="round" />
            <polygon points="104,178 164,96 224,178" fill="var(--bg-butter-soft)" stroke="var(--forest)" strokeWidth="1.8" strokeLinejoin="round" />
            <line x1="164" y1="96" x2="186" y2="178" stroke="var(--olive)" strokeOpacity="0.6" strokeWidth="1.2" />
            {/* Moon & Rocket Arc */}
            <path d="M164 84C198 52 246 58 260 88" stroke="var(--olive)" strokeDasharray="4 4" strokeWidth="1.3" />
            <circle cx="256" cy="84" r="22" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1.6" />
            <circle cx="249" cy="79" r="3" fill="var(--olive)" fillOpacity="0.35" />
            <circle cx="262" cy="91" r="4" fill="var(--olive)" fillOpacity="0.3" />
          </g>
        ),
      };

    case "roman-concrete":
      return {
        label: "ENGINEERING · POZZOLANA",
        accent: "var(--bg-sage-soft)",
        node: (
          <g>
            {/* Roman Aqueduct Arch Standing in Waves */}
            <rect x="108" y="80" width="144" height="86" rx="4" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="1.8" />
            <path d="M126 166V122C126 105 154 105 154 122V166" fill="var(--bg-parchment)" stroke="var(--forest)" strokeWidth="1.6" />
            <path d="M166 166V122C166 105 194 105 194 122V166" fill="var(--bg-parchment)" stroke="var(--forest)" strokeWidth="1.6" />
            <path d="M206 166V122C206 105 234 105 234 122V166" fill="var(--bg-parchment)" stroke="var(--forest)" strokeWidth="1.6" />
            {/* Sea waves */}
            <path d="M88 170C106 162 122 178 140 170C158 162 174 178 192 170C210 162 226 178 244 170C260 164 270 172 276 172" stroke="var(--olive)" strokeWidth="2" strokeLinecap="round" />
            {/* Crystal healing nodes */}
            <polygon points="159,94 164,89 169,94 164,99" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1" />
            <polygon points="199,94 204,89 209,94 204,99" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1" />
          </g>
        ),
      };

    case "knocker-upper-lantern":
      return {
        label: "SOCIAL HISTORY · DAWN PATROL",
        accent: "var(--bg-butter-soft)",
        node: (
          <g>
            {/* Victorian Street Lantern + Long Bamboo Tapping Rod */}
            <path d="M124 186L236 62" stroke="var(--olive)" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M236 62L244 54M236 62L247 64M236 62L233 50" stroke="var(--forest)" strokeWidth="1.3" strokeLinecap="round" />
            {/* Glowing Lantern */}
            <path d="M158 76H202L194 90H166L158 76Z" fill="var(--forest)" />
            <path d="M164 90H196L190 144H170L164 90Z" fill="var(--butter)" fillOpacity="0.72" stroke="var(--forest)" strokeWidth="1.8" />
            <circle cx="180" cy="117" r="7" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="1.2" />
            <path d="M170 144H190L186 154H174L170 144Z" fill="var(--forest)" />
            <line x1="180" y1="154" x2="180" y2="188" stroke="var(--forest)" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        ),
      };

    case "stomach-botanical":
      return {
        label: "PHYSIOLOGY · CELL RENEWAL",
        accent: "var(--bg-sage-soft)",
        node: (
          <g>
            {/* Stylized Vintage Anatomical Stomach & Renewal Leaves */}
            <path
              d="M168 62V86C168 96 142 104 142 134C142 162 174 176 202 164C224 154 226 124 208 112C194 102 184 96 184 82V62"
              fill="var(--bg-cream)"
              stroke="var(--forest)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path d="M160 124C166 142 186 150 202 140" stroke="var(--butter-deep)" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />
            {/* Protective barrier rings */}
            <circle cx="180" cy="124" r="56" stroke="var(--olive)" strokeOpacity="0.32" strokeWidth="1.4" strokeDasharray="4 4" />
            <path d="M236 86C244 76 258 78 258 88C252 96 240 94 236 86Z" fill="var(--bg-sage-soft)" stroke="var(--olive)" strokeWidth="1.2" />
          </g>
        ),
      };

    case "brain-constellation":
      return {
        label: "NEUROSCIENCE · 20 WATTS",
        accent: "var(--bg-butter-soft)",
        node: (
          <g>
            {/* Botanical Brain Silhouette Illuminated with Spark Nodes */}
            <path
              d="M142 134C128 124 128 96 146 88C152 72 176 68 188 78C204 68 228 76 232 94C248 102 246 132 226 140C220 156 196 160 182 152C168 162 146 152 142 134Z"
              fill="var(--bg-cream)"
              stroke="var(--forest)"
              strokeWidth="2"
            />
            {/* Neural constellation links */}
            <path d="M156 106L180 94L206 108L188 134L162 126Z" stroke="var(--olive)" strokeWidth="1.2" />
            <circle cx="156" cy="106" r="4" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1.2" />
            <circle cx="180" cy="94" r="4.5" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1.2" />
            <circle cx="206" cy="108" r="4" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1.2" />
            <circle cx="188" cy="134" r="3.8" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1.2" />
            <circle cx="162" cy="126" r="3.8" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1.2" />
            {/* Bulb filament glow */}
            <path d="M180 54V44M150 62L144 54M210 62L216 54" stroke="var(--butter-deep)" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        ),
      };

    case "cornea-lens":
      return {
        label: "OPHTHALMOLOGY · CLEAR LENS",
        accent: "var(--bg-sage-soft)",
        node: (
          <g>
            {/* Vintage Botanical Eye Engraving */}
            <path
              d="M94 118C124 76 236 76 266 118C236 160 124 160 94 118Z"
              fill="var(--bg-cream)"
              stroke="var(--forest)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="180" cy="118" r="28" fill="var(--bg-sage-soft)" stroke="var(--forest)" strokeWidth="1.7" />
            <circle cx="180" cy="118" r="12" fill="var(--forest)" />
            <circle cx="175" cy="113" r="4" fill="var(--butter)" />
            {/* Oxygen airflow ripples */}
            <path d="M138 66C158 58 202 58 222 66" stroke="var(--olive)" strokeOpacity="0.6" strokeWidth="1.3" strokeDasharray="3 3" strokeLinecap="round" />
            <path d="M148 56C166 50 194 50 212 56" stroke="var(--olive)" strokeOpacity="0.45" strokeWidth="1.1" strokeLinecap="round" />
          </g>
        ),
      };

    case "skeleton-botanical":
      return {
        label: "ANATOMY · 270 TO 206 BONES",
        accent: "var(--bg-butter-soft)",
        node: (
          <g>
            {/* Symmetrical Rib & Spine Botanical Emblem */}
            <line x1="180" y1="62" x2="180" y2="178" stroke="var(--forest)" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M180 78C152 78 138 92 146 106C154 116 172 110 180 106" stroke="var(--forest)" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M180 78C208 78 222 92 214 106C206 116 188 110 180 106" stroke="var(--forest)" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M180 102C146 104 134 122 144 134C154 144 170 136 180 132" stroke="var(--forest)" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M180 102C214 104 226 122 216 134C206 144 190 136 180 132" stroke="var(--forest)" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M180 128C154 130 144 146 154 156C162 164 174 156 180 152" stroke="var(--forest)" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M180 128C206 130 216 146 206 156C198 164 186 156 180 152" stroke="var(--forest)" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="180" cy="78" r="4" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1.1" />
            <circle cx="180" cy="102" r="4" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1.1" />
            <circle cx="180" cy="128" r="4" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1.1" />
          </g>
        ),
      };

    case "banana-atom":
      return {
        label: "PHYSICS · POTASSIUM-40",
        accent: "var(--bg-butter-soft)",
        node: (
          <g>
            {/* Botanical Banana + Atomic Orbital Rings */}
            <ellipse cx="180" cy="118" rx="68" ry="22" transform="rotate(-30 180 118)" stroke="var(--olive)" strokeOpacity="0.48" strokeWidth="1.2" />
            <ellipse cx="180" cy="118" rx="68" ry="22" transform="rotate(30 180 118)" stroke="var(--olive)" strokeOpacity="0.48" strokeWidth="1.2" />
            <path
              d="M142 146C174 156 212 132 222 86C224 76 218 72 214 78C202 108 176 130 140 134C134 136 136 144 142 146Z"
              fill="var(--butter)"
              stroke="var(--forest)"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <circle cx="222" cy="78" r="4" fill="var(--forest)" />
            <circle cx="122" cy="96" r="3.5" fill="var(--terracotta)" />
            <circle cx="238" cy="142" r="3.5" fill="var(--terracotta)" />
          </g>
        ),
      };

    case "mpemba-frost":
      return {
        label: "THERMODYNAMICS · MPEMBA EFFECT",
        accent: "var(--bg-sage-soft)",
        node: (
          <g>
            {/* Geometric Snowflake Crystal beside Steaming Cup */}
            <path d="M180 58V178M128 88L232 148M232 88L128 148" stroke="var(--forest)" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M168 70L180 82L192 70M168 166L180 154L192 166" stroke="var(--olive)" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M140 82L144 98L128 102M220 82L216 98L232 102" stroke="var(--olive)" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M140 154L144 138L128 134M220 154L216 138L232 134" stroke="var(--olive)" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="180" cy="118" r="14" fill="var(--butter)" fillOpacity="0.82" stroke="var(--forest)" strokeWidth="1.6" />
          </g>
        ),
      };

    case "petrichor-rain":
      return {
        label: "CHEMISTRY · GEOSMIN & RAIN",
        accent: "var(--bg-sage-soft)",
        node: (
          <g>
            {/* Raindrop & Botanical Leaf Rising Mist */}
            <path
              d="M180 58C180 58 214 104 214 130C214 150 198 164 180 164C162 164 146 150 146 130C146 104 180 58 180 58Z"
              fill="var(--bg-cream)"
              stroke="var(--forest)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Botanical sprig inside droplet */}
            <path d="M180 150V104" stroke="var(--olive)" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M180 132C168 128 166 116 176 114C182 118 182 126 180 132Z" fill="var(--bg-sage-soft)" stroke="var(--olive)" strokeWidth="1.2" />
            <path d="M180 124C192 120 194 108 184 106C178 110 178 118 180 124Z" fill="var(--butter)" fillOpacity="0.7" stroke="var(--olive)" strokeWidth="1.2" />
            {/* Ripples below */}
            <ellipse cx="180" cy="176" rx="46" ry="7" stroke="var(--olive)" strokeOpacity="0.55" strokeWidth="1.2" />
            <ellipse cx="180" cy="176" rx="68" ry="11" stroke="var(--olive)" strokeOpacity="0.3" strokeWidth="1" />
          </g>
        ),
      };

    case "cumulus-cloud":
      return {
        label: "ATMOSPHERE · 500 METRIC TONS",
        accent: "var(--bg-butter-soft)",
        node: (
          <g>
            {/* Fluffy Cloud Balanced on Vintage Scale */}
            <path
              d="M124 132C110 132 102 120 108 108C112 98 124 94 134 98C140 80 162 72 180 78C194 70 218 78 224 96C238 96 248 108 244 122C242 129 234 132 226 132H124Z"
              fill="var(--bg-cream)"
              stroke="var(--forest)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <line x1="180" y1="132" x2="180" y2="176" stroke="var(--forest)" strokeWidth="1.6" />
            <path d="M148 176H212" stroke="var(--forest)" strokeWidth="2" strokeLinecap="round" />
            <circle cx="152" cy="150" r="3" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1" />
            <circle cx="180" cy="156" r="3" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1" />
            <circle cx="208" cy="150" r="3" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1" />
          </g>
        ),
      };

    case "botanical-berry":
      return {
        label: "BOTANY · ACCESSORY FRUITS",
        accent: "var(--bg-butter-soft)",
        node: (
          <g>
            {/* Banana + Strawberry Botanical Specimen Plate */}
            <path
              d="M116 148C144 156 172 136 178 96C174 88 168 90 166 96C156 120 138 134 114 138C108 140 110 146 116 148Z"
              fill="var(--butter)"
              stroke="var(--forest)"
              strokeWidth="1.8"
            />
            {/* Strawberry on right */}
            <path
              d="M214 96C232 96 246 110 240 132C235 150 222 162 214 162C206 162 193 150 188 132C182 110 196 96 214 96Z"
              fill="var(--terracotta)"
              fillOpacity="0.65"
              stroke="var(--forest)"
              strokeWidth="1.8"
            />
            <path d="M200 94L214 102L228 94L220 86L214 94L208 86L200 94Z" fill="var(--olive)" stroke="var(--forest)" strokeWidth="1.2" />
            <circle cx="206" cy="118" r="1.4" fill="var(--butter)" />
            <circle cx="222" cy="118" r="1.4" fill="var(--butter)" />
            <circle cx="214" cy="130" r="1.4" fill="var(--butter)" />
            <circle cx="206" cy="142" r="1.4" fill="var(--butter)" />
            <circle cx="222" cy="142" r="1.4" fill="var(--butter)" />
          </g>
        ),
      };

    case "cathedral-window":
      return {
        label: "MATERIALS · AMORPHOUS SOLID",
        accent: "var(--bg-sage-soft)",
        node: (
          <g>
            {/* Gothic Stained Glass Rose & Lancet Window */}
            <path
              d="M132 178V108C132 76 154 58 180 58C206 58 228 76 228 108V178H132Z"
              fill="var(--bg-cream)"
              stroke="var(--forest)"
              strokeWidth="2"
            />
            <circle cx="180" cy="96" r="22" fill="var(--butter)" fillOpacity="0.65" stroke="var(--forest)" strokeWidth="1.4" />
            <path d="M180 74V178M158 96H202M156 122V178M204 122V178" stroke="var(--forest)" strokeWidth="1.3" />
            <rect x="132" y="148" width="96" height="30" fill="var(--olive)" fillOpacity="0.16" />
          </g>
        ),
      };

    case "heraldic-unicorn":
      return {
        label: "HERALDRY · SCOTLAND",
        accent: "var(--bg-butter-soft)",
        node: (
          <g>
            {/* Noble Heraldic Unicorn Profile & Shield */}
            <path
              d="M142 162C146 130 162 110 180 96C192 88 214 90 222 104C224 114 214 120 202 120C194 120 190 128 190 144V162H142Z"
              fill="var(--bg-cream)"
              stroke="var(--forest)"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            {/* Spiral Unicorn Horn */}
            <path d="M204 91L246 58L212 98" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1.5" strokeLinejoin="round" />
            {/* Flowing mane */}
            <path d="M174 96C162 96 152 106 152 118M166 108C156 112 148 122 148 134" stroke="var(--olive)" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="204" cy="103" r="2" fill="var(--forest)" />
            {/* Crown collar */}
            <path d="M168 134H194" stroke="var(--butter-deep)" strokeWidth="3" strokeLinecap="round" />
          </g>
        ),
      };

    case "emu-expedition":
      return {
        label: "ARCHIVE · WESTERN AUSTRALIA 1932",
        accent: "var(--bg-sage-soft)",
        node: (
          <g>
            {/* Striding Emu Silhouette & Wheat Stalks */}
            <path d="M100 176H260" stroke="var(--olive)" strokeWidth="1.4" strokeLinecap="round" />
            {/* Emu body & long legs */}
            <ellipse cx="174" cy="128" rx="34" ry="22" fill="var(--bg-parchment)" stroke="var(--forest)" strokeWidth="1.9" />
            <path d="M196 116C208 98 206 76 218 68" stroke="var(--forest)" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="220" cy="68" r="6" fill="var(--forest)" />
            <path d="M225 68L236 71" stroke="var(--forest)" strokeWidth="2" strokeLinecap="round" />
            <path d="M166 148L152 176M184 148L198 176" stroke="var(--forest)" strokeWidth="2.4" strokeLinecap="round" />
            {/* Wheat stalks */}
            <path d="M116 176V124M244 176V128" stroke="var(--butter-deep)" strokeWidth="1.4" />
            <ellipse cx="116" cy="132" rx="4" ry="7" fill="var(--butter)" stroke="var(--forest)" strokeWidth="0.9" />
            <ellipse cx="244" cy="136" rx="4" ry="7" fill="var(--butter)" stroke="var(--forest)" strokeWidth="0.9" />
          </g>
        ),
      };

    case "mirror-symmetry":
      return {
        label: "OPTICS · Z-AXIS REVERSAL",
        accent: "var(--bg-butter-soft)",
        node: (
          <g>
            {/* Ornate Vintage Oval Mirror & Axis */}
            <ellipse cx="180" cy="118" rx="46" ry="62" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="2.2" />
            <ellipse cx="180" cy="118" rx="38" ry="54" fill="var(--bg-butter-soft)" fillOpacity="0.65" stroke="var(--olive)" strokeWidth="1.1" />
            <line x1="180" y1="68" x2="180" y2="168" stroke="var(--forest)" strokeOpacity="0.45" strokeDasharray="3 3" strokeWidth="1.2" />
            {/* Symmetrical arrows */}
            <path d="M150 118H172M188 118H210" stroke="var(--forest)" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M156 112L150 118L156 124M204 112L210 118L204 124" stroke="var(--forest)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ),
      };

    case "birthday-paradox":
      return {
        label: "PROBABILITY · 253 PAIRS",
        accent: "var(--bg-butter-soft)",
        node: (
          <g>
            {/* Vintage Cake with Lit Candles & Probability Arc */}
            <rect x="134" y="122" width="92" height="44" rx="8" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="1.8" />
            <path d="M134 138C146 146 160 134 172 142C184 150 198 134 210 142C218 147 222 142 226 138" stroke="var(--terracotta)" strokeWidth="1.8" strokeLinecap="round" />
            {/* Candles */}
            <line x1="158" y1="98" x2="158" y2="122" stroke="var(--forest)" strokeWidth="2.4" />
            <line x1="180" y1="92" x2="180" y2="122" stroke="var(--forest)" strokeWidth="2.4" />
            <line x1="202" y1="98" x2="202" y2="122" stroke="var(--forest)" strokeWidth="2.4" />
            <ellipse cx="158" cy="91" rx="4" ry="6" fill="var(--butter)" stroke="var(--terracotta)" strokeWidth="1" />
            <ellipse cx="180" cy="85" rx="4.5" ry="7" fill="var(--butter)" stroke="var(--terracotta)" strokeWidth="1" />
            <ellipse cx="202" cy="91" rx="4" ry="6" fill="var(--butter)" stroke="var(--terracotta)" strokeWidth="1" />
            <text x="180" y="186" textAnchor="middle" fill="var(--forest)" fontSize="11" fontFamily="Georgia, serif">
              n = 23 → 50.73%
            </text>
          </g>
        ),
      };

    case "doorway-arch":
      return {
        label: "COGNITION · EVENT BOUNDARY",
        accent: "var(--bg-sage-soft)",
        node: (
          <g>
            {/* Arched Botanical Doorway Stepping into Soft Light */}
            <path
              d="M136 178V104C136 74 156 58 180 58C204 58 224 74 224 104V178"
              fill="var(--bg-butter-soft)"
              stroke="var(--forest)"
              strokeWidth="2"
            />
            <path d="M148 178V106C148 82 162 70 180 70C198 70 212 82 212 106V178" stroke="var(--olive)" strokeWidth="1.2" />
            <rect x="156" y="82" width="48" height="96" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="1.4" />
            <circle cx="195" cy="132" r="2.8" fill="var(--butter-deep)" />
            <path d="M114 178H246" stroke="var(--forest)" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        ),
      };

    case "tetris-geometry":
      return {
        label: "PERCEPTION · HYPNAGOGIC",
        accent: "var(--bg-butter-soft)",
        node: (
          <g>
            {/* Geometric Tetromino Mosaic Tiles */}
            <g stroke="var(--forest)" strokeWidth="1.5" strokeLinejoin="round">
              <rect x="134" y="138" width="24" height="24" fill="var(--butter)" />
              <rect x="158" y="138" width="24" height="24" fill="var(--butter)" />
              <rect x="182" y="138" width="24" height="24" fill="var(--butter)" />
              <rect x="158" y="114" width="24" height="24" fill="var(--butter)" />

              <rect x="182" y="90" width="24" height="24" fill="var(--bg-sage-soft)" />
              <rect x="206" y="90" width="24" height="24" fill="var(--bg-sage-soft)" />
              <rect x="206" y="114" width="24" height="24" fill="var(--bg-sage-soft)" />
              <rect x="206" y="138" width="24" height="24" fill="var(--bg-sage-soft)" />

              <rect x="134" y="74" width="24" height="24" fill="var(--terracotta)" fillOpacity="0.65" />
              <rect x="158" y="74" width="24" height="24" fill="var(--terracotta)" fillOpacity="0.65" />
            </g>
          </g>
        ),
      };

    case "earth-whirlwind":
      return {
        label: "HYPOTHETICAL · 1,670 KM/H",
        accent: "var(--bg-sage-soft)",
        node: (
          <g>
            {/* Rotating Earth Globe & Wind Streamlines */}
            <circle cx="180" cy="118" r="46" fill="var(--bg-sage-soft)" stroke="var(--forest)" strokeWidth="2" />
            <path d="M150 96C166 90 176 102 170 116C164 128 148 124 146 110Z" fill="var(--olive)" fillOpacity="0.45" />
            <path d="M188 104C202 98 214 108 210 128C204 144 188 146 184 130Z" fill="var(--olive)" fillOpacity="0.45" />
            {/* Wind swooshes */}
            <path d="M108 102C146 92 214 92 252 102" stroke="var(--butter-deep)" strokeWidth="2" strokeLinecap="round" />
            <path d="M102 126C146 138 214 138 258 126" stroke="var(--forest)" strokeWidth="1.6" strokeDasharray="5 3" strokeLinecap="round" />
            <path d="M245 96L254 102L244 108" stroke="var(--butter-deep)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ),
      };

    case "moon-tides":
      return {
        label: "TIDAL DYNAMICS · AXIAL TILT",
        accent: "var(--bg-butter-soft)",
        node: (
          <g>
            {/* Crescent Moon Guiding Ocean Tides */}
            <path
              d="M188 64C168 64 152 80 152 100C152 120 168 136 188 136C195 136 202 134 207 130C192 128 180 116 180 100C180 84 192 72 207 70C202 66 195 64 188 64Z"
              fill="var(--butter)"
              stroke="var(--forest)"
              strokeWidth="1.8"
            />
            <path d="M98 158C118 146 138 170 158 158C178 146 198 170 218 158C238 146 254 166 264 158" stroke="var(--forest)" strokeWidth="2" strokeLinecap="round" />
            <path d="M112 174C132 164 150 182 170 172C190 162 208 182 228 172C242 165 250 172 254 174" stroke="var(--olive)" strokeWidth="1.4" strokeLinecap="round" />
          </g>
        ),
      };

    case "pollinator-meadow":
      return {
        label: "ECOLOGY · POLLINATOR WEB",
        accent: "var(--bg-sage-soft)",
        node: (
          <g>
            {/* Monarch Butterfly Visiting Meadow Flower */}
            <path d="M180 176V122" stroke="var(--olive)" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="180" cy="118" r="14" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1.5" />
            <circle cx="164" cy="116" r="8" fill="var(--bg-cream)" stroke="var(--olive)" strokeWidth="1.2" />
            <circle cx="196" cy="116" r="8" fill="var(--bg-cream)" stroke="var(--olive)" strokeWidth="1.2" />
            <circle cx="180" cy="100" r="8" fill="var(--bg-cream)" stroke="var(--olive)" strokeWidth="1.2" />
            {/* Butterfly hovering above */}
            <path d="M180 80C162 58 134 64 142 86C148 96 168 92 180 84Z" fill="var(--terracotta)" fillOpacity="0.65" stroke="var(--forest)" strokeWidth="1.5" />
            <path d="M180 80C198 58 226 64 218 86C212 96 192 92 180 84Z" fill="var(--terracotta)" fillOpacity="0.65" stroke="var(--forest)" strokeWidth="1.5" />
            <line x1="180" y1="70" x2="180" y2="92" stroke="var(--forest)" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        ),
      };

    case "black-hole-horizon":
      return {
        label: "RELATIVITY · EVENT HORIZON",
        accent: "var(--bg-butter-soft)",
        node: (
          <g>
            {/* Gravitational Accretion Ring & Event Horizon */}
            <ellipse cx="180" cy="118" rx="88" ry="26" transform="rotate(-12 180 118)" stroke="var(--butter)" strokeWidth="5" />
            <ellipse cx="180" cy="118" rx="88" ry="26" transform="rotate(-12 180 118)" stroke="var(--forest)" strokeWidth="1.4" />
            <circle cx="180" cy="118" r="32" fill="var(--ink-primary)" stroke="var(--butter)" strokeWidth="2.2" />
            <circle cx="180" cy="118" r="46" stroke="var(--olive)" strokeOpacity="0.4" strokeDasharray="3 4" strokeWidth="1" />
          </g>
        ),
      };

    case "tardigrade":
      return {
        label: "CRYPTOBIOSIS · WATER BEAR",
        accent: "var(--bg-sage-soft)",
        node: (
          <g>
            {/* Charming Vintage Micrograph Tardigrade */}
            <ellipse cx="180" cy="116" rx="52" ry="30" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="2" />
            <path d="M150 92C152 110 152 122 150 140M176 86C178 108 178 126 176 146M202 88C204 108 204 124 202 144" stroke="var(--olive)" strokeOpacity="0.5" strokeWidth="1.4" />
            <path d="M144 142L138 158M166 145L162 162M190 145L188 162M212 140L214 156" stroke="var(--forest)" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="130" cy="116" r="6" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1.5" />
          </g>
        ),
      };

    case "platypus":
      return {
        label: "MONOTREME · ELECTRORECEPTION",
        accent: "var(--bg-butter-soft)",
        node: (
          <g>
            <path d="M108 148C128 118 178 112 208 128C222 136 226 150 206 154H122L108 148Z" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="2" />
            <ellipse cx="226" cy="142" rx="18" ry="8" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1.6" />
            <path d="M108 148C94 144 86 154 96 162C108 168 120 158 120 152" fill="var(--olive)" fillOpacity="0.35" stroke="var(--forest)" strokeWidth="1.6" />
            <circle cx="204" cy="134" r="2" fill="var(--forest)" />
            <path d="M238 124C246 130 246 154 238 160M248 118C258 128 258 156 248 166" stroke="var(--olive)" strokeOpacity="0.6" strokeWidth="1.2" strokeDasharray="3 2" />
          </g>
        ),
      };

    case "mantis-shrimp":
      return {
        label: "STOMATOPODA · 16 COLOR CONES",
        accent: "var(--bg-butter-soft)",
        node: (
          <g>
            <path d="M126 144C144 106 196 102 224 128C236 138 228 156 208 156H146" fill="var(--bg-sage-soft)" stroke="var(--forest)" strokeWidth="2" />
            <circle cx="216" cy="100" r="8" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1.6" />
            <circle cx="232" cy="104" r="8" fill="var(--terracotta)" fillOpacity="0.7" stroke="var(--forest)" strokeWidth="1.6" />
            <line x1="212" y1="118" x2="216" y2="108" stroke="var(--forest)" strokeWidth="1.6" />
            <line x1="220" y1="120" x2="229" y2="112" stroke="var(--forest)" strokeWidth="1.6" />
            <circle cx="236" cy="144" r="10" fill="var(--butter)" fillOpacity="0.7" stroke="var(--forest)" strokeWidth="1.6" />
          </g>
        ),
      };

    case "lyrebird":
      return {
        label: "ACOUSTICS · LYRE TAIL MIMIC",
        accent: "var(--bg-sage-soft)",
        node: (
          <g>
            {/* Lyre-shaped Tail Feathers */}
            <path d="M174 148C144 134 134 90 154 64" stroke="var(--forest)" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M186 148C216 134 226 90 206 64" stroke="var(--forest)" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M166 78V134M180 72V138M194 78V134" stroke="var(--butter-deep)" strokeWidth="1.2" strokeDasharray="3 2" />
            <ellipse cx="180" cy="154" rx="16" ry="12" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="1.8" />
          </g>
        ),
      };

    case "axolotl":
      return {
        label: "NEOTENY · REGENERATION",
        accent: "var(--bg-butter-soft)",
        node: (
          <g>
            {/* Smiling Axolotl with Feathery Gills */}
            <path d="M142 126C142 106 160 96 180 96C200 96 218 106 218 126C218 144 202 154 180 154C158 154 142 144 142 126Z" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="2" />
            <path d="M144 114L118 102M142 124L114 124M144 134L120 144" stroke="var(--terracotta)" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M216 114L242 102M218 124L246 124M216 134L240 144" stroke="var(--terracotta)" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="164" cy="122" r="3" fill="var(--forest)" />
            <circle cx="196" cy="122" r="3" fill="var(--forest)" />
            <path d="M170 134C176 139 184 139 190 134" stroke="var(--forest)" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        ),
      };

    case "narwhal":
    default:
      return {
        label: "ARCTIC SEA · SPIRAL TUSK",
        accent: "var(--bg-sage-soft)",
        node: (
          <g>
            <path d="M118 134C128 106 166 102 192 120C202 128 202 144 186 148H132L118 134Z" fill="var(--bg-cream)" stroke="var(--forest)" strokeWidth="2" />
            <path d="M196 126L264 96L200 132Z" fill="var(--butter)" stroke="var(--forest)" strokeWidth="1.5" strokeLinejoin="round" />
            <circle cx="182" cy="124" r="2.2" fill="var(--forest)" />
            <path d="M98 164C124 156 152 172 178 164C204 156 232 172 258 164" stroke="var(--olive)" strokeOpacity="0.65" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        ),
      };
  }
}

export function FactIllustration({
  illustrationKey,
  compact = false,
  className = "",
}: FactIllustrationProps) {
  if (illustrationKey === "octopus-three-hearts" && !compact) {
    return <OctopusIllustration className={className} />;
  }

  if (illustrationKey === "octopus-three-hearts" && compact) {
    return (
      <div className={className}>
        <OctopusIllustration />
      </div>
    );
  }

  const art = renderTopicArt(illustrationKey);
  return (
    <div className={className}>
      <PlateFrame accent={art.accent} label={art.label} compact={compact}>
        {art.node}
      </PlateFrame>
    </div>
  );
}
