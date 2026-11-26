"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy, ExternalLink, Share2 } from "lucide-react";
import { useCuriosity } from "@/context/CuriosityProvider";
import { BookmarkButton } from "@/components/FactActions";

export function FactReadTracker({ slug }: { slug: string }) {
  const { hydrated, markFactRead } = useCuriosity();

  useEffect(() => {
    if (hydrated) {
      markFactRead(slug);
    }
  }, [hydrated, markFactRead, slug]);

  return null;
}

export function FactDetailActions({
  slug,
  title,
  shortDescription,
}: {
  slug: string;
  title: string;
  shortDescription: string;
}) {
  const [copied, setCopied] = useState(false);

  const getUrl = () => {
    if (typeof window === "undefined") {
      return `https://uhknownothin.com/fact/${slug}`;
    }
    return `${window.location.origin}/fact/${slug}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleNativeShare = async () => {
    const url = getUrl();
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `${title} — UhKnowNothin`,
          text: shortDescription,
          url,
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    await handleCopy();
  };

  const shareText = encodeURIComponent(
    `${title} — ${shortDescription} (via UhKnowNothin)`
  );
  const shareUrlEncoded = encodeURIComponent(
    `https://uhknownothin.com/fact/${slug}`
  );

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <BookmarkButton slug={slug} title={title} />

      <button
        type="button"
        onClick={handleNativeShare}
        className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-cream)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-parchment)]"
      >
        <Share2 className="h-4 w-4" />
        <span>Share</span>
      </button>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-cream)] px-4 py-2 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-[var(--forest)]" />
            <span className="text-[var(--forest)]">Copied!</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" />
            <span>Copy Link</span>
          </>
        )}
      </button>

      <a
        href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrlEncoded}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-cream)] px-3.5 py-2 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--forest)] hover:text-[var(--forest)]"
      >
        <span>Post on X</span>
        <ExternalLink className="h-3 w-3" />
      </a>
    </div>
  );
}
