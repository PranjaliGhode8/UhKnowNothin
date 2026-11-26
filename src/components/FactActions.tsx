"use client";

import React, { useState } from "react";
import { Bookmark, Check, Share2 } from "lucide-react";
import { useCuriosity } from "@/context/CuriosityProvider";

export function BookmarkButton({
  slug,
  title,
  variant = "pill",
  className = "",
}: {
  slug: string;
  title?: string;
  variant?: "pill" | "icon";
  className?: string;
}) {
  const { hydrated, isBookmarked, toggleBookmark } = useCuriosity();
  const saved = hydrated ? isBookmarked(slug) : false;

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleBookmark(slug);
  };

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={saved ? `Remove ${title ?? "fact"} from saved` : `Save ${title ?? "fact"}`}
        aria-pressed={saved}
        className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
          saved
            ? "border-[var(--forest)] bg-[var(--bg-butter-soft)] text-[var(--forest)]"
            : "border-[var(--border-subtle)] bg-[var(--bg-cream)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--forest)]"
        } ${className}`}
      >
        <Bookmark className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={saved}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
        saved
          ? "border-[var(--forest)] bg-[var(--bg-butter-soft)] text-[var(--forest)]"
          : "border-[var(--border-subtle)] bg-[var(--bg-cream)] text-[var(--ink-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-parchment)]"
      } ${className}`}
    >
      <Bookmark className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
      <span>{saved ? "Saved" : "Save Fact"}</span>
    </button>
  );
}

export function ShareButton({
  title,
  text,
  path,
  variant = "pill",
  className = "",
}: {
  title: string;
  text: string;
  path: string;
  variant?: "pill" | "icon";
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const origin =
      typeof window !== "undefined" ? window.location.origin : "";
    const fullUrl = path.startsWith("http") ? path : `${origin}${path}`;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `${title} — UhKnowNothin`,
          text: `${text} (via UhKnowNothin)`,
          url: fullUrl,
        });
        return;
      } catch {
        // User cancelled or share failed; fall back to clipboard
      }
    }

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(fullUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      } catch {
        // Ignore clipboard denial
      }
    }
  };

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={handleShare}
        aria-label={`Share ${title}`}
        className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-cream)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--forest)] ${className}`}
      >
        {copied ? (
          <Check className="h-4 w-4 text-[var(--forest)]" />
        ) : (
          <Share2 className="h-4 w-4" />
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className={`inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-cream)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-parchment)] ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-[var(--forest)]" />
          <span>Link Copied</span>
        </>
      ) : (
        <>
          <Share2 className="h-4 w-4" />
          <span>Share</span>
        </>
      )}
    </button>
  );
}
