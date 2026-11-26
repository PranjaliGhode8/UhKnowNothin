import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <div className="editorial-card rounded-[2rem] p-8 sm:p-12">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-butter-soft)] text-[var(--forest)]">
          <Compass className="h-6 w-6" />
        </span>
        <p className="mt-4 text-xs font-semibold tracking-[0.16em] text-[var(--olive)] uppercase">
          404 · Uncharted Page
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl">
          This curiosity hasn&apos;t been cataloged yet.
        </h1>
        <p className="mt-3 text-base text-[var(--ink-secondary)]">
          You know nothing about this missing path—until you wander back to
          today&apos;s edition or explore our verified discovery archive.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--forest)] px-5 py-2.5 text-sm font-semibold text-[#FAF6EE] dark:text-[#121814]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Today</span>
          </Link>
          <Link
            href="/discover"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-cream)] px-5 py-2.5 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--forest)]"
          >
            <span>Browse Discover</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
