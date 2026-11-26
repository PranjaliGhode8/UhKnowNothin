import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  ExternalLink,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  getAllFacts,
  getCategoryBySlug,
  getFactBySlug,
  getRelatedFacts,
} from "@/lib/content";
import { FactIllustration } from "@/components/illustrations/FactIllustration";
import {
  FactDetailActions,
  FactReadTracker,
} from "@/components/FactDetailWidgets";
import { FactCard } from "@/components/FactCard";

export function generateStaticParams() {
  return getAllFacts().map((fact) => ({ slug: fact.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const fact = getFactBySlug(slug);
  if (!fact) {
    return { title: "Curiosity Not Found" };
  }
  const category = getCategoryBySlug(fact.category);
  return {
    title: fact.title,
    description: fact.shortDescription,
    keywords: [
      category?.name ?? fact.category,
      "UhKnowNothin",
      "verified fact",
      fact.difficulty,
    ],
    openGraph: {
      title: `${fact.title} | UhKnowNothin`,
      description: fact.shortDescription,
      type: "article",
      publishedTime: fact.publishedDate,
    },
    twitter: {
      card: "summary_large_image",
      title: fact.title,
      description: fact.shortDescription,
    },
  };
}

export default async function FactDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const fact = getFactBySlug(slug);
  if (!fact) {
    notFound();
  }

  const category = getCategoryBySlug(fact.category);
  const related = getRelatedFacts(fact);
  const paragraphs = fact.fullExplanation
    .split("\n\n")
    .map((p) => p.trim())
    .filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: fact.title,
    description: fact.shortDescription,
    datePublished: fact.publishedDate,
    articleSection: category?.name ?? fact.category,
    publisher: {
      "@type": "Organization",
      name: "UhKnowNothin",
    },
    citation: fact.sourceUrl,
  };

  return (
    <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <FactReadTracker slug={fact.slug} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]"
      >
        <Link href="/" className="hover:text-[var(--forest)]">
          Today
        </Link>
        <span>/</span>
        <Link
          href={`/category/${fact.category}`}
          className="hover:text-[var(--forest)]"
        >
          {category?.name ?? fact.category}
        </Link>
        <span>/</span>
        <span className="line-clamp-1 font-medium text-[var(--ink-primary)]">
          {fact.title}
        </span>
      </nav>

      {/* Main Article Shell */}
      <div className="editorial-card rounded-[2.25rem] p-6 sm:p-10 lg:p-12">
        <header className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href={`/category/${fact.category}`}
              className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-butter-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--forest)] hover:bg-[var(--butter)]/60"
            >
              {category?.name ?? fact.category}
            </Link>
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-parchment)] px-3 py-1 text-xs font-medium text-[var(--ink-secondary)]">
              <BookOpen className="h-3.5 w-3.5" />
              {fact.difficulty} · {fact.readTimeMinutes} min read
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-[var(--ink-muted)]">
              <Calendar className="h-3.5 w-3.5" />
              {fact.publishedDate}
            </span>
          </div>

          <h1 className="font-display mt-5 text-3xl leading-[1.12] font-bold text-[var(--ink-primary)] sm:text-4xl lg:text-[3rem]">
            {fact.title}
          </h1>

          <p className="font-italic-quote mt-4 text-xl leading-relaxed text-[var(--forest)] sm:text-2xl">
            {fact.shortDescription}
          </p>

          <div className="mt-6">
            <FactDetailActions
              slug={fact.slug}
              title={fact.title}
              shortDescription={fact.shortDescription}
            />
          </div>
        </header>

        {/* Framed Vintage Plate Illustration */}
        <div className="my-8 max-w-2xl">
          <FactIllustration
            illustrationKey={fact.image}
            category={fact.category}
          />
        </div>

        {/* Full Explanation Body */}
        <div className="max-w-3xl space-y-5 text-base leading-[1.8] text-[var(--ink-primary)] sm:text-[1.08rem]">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="text-[var(--ink-secondary)]">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Deeper Wonder Callout */}
        <aside className="mt-8 max-w-3xl rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-butter-soft)]/55 p-6">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.15em] text-[var(--forest)] uppercase">
            <Sparkles className="h-4 w-4 text-[var(--butter-deep)]" />
            <span>The Deeper Wonder</span>
          </p>
          <p className="mt-2 text-base leading-relaxed text-[var(--ink-primary)]">
            {fact.deepWonder}
          </p>
        </aside>

        {/* Verified Source Card */}
        <div className="mt-8 max-w-3xl rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-parchment)]/75 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--forest)]" />
              <div>
                <p className="text-xs font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
                  Verified Reference &amp; Source
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
                  {fact.source}
                </p>
              </div>
            </div>

            <a
              href={fact.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-cream)] px-4 py-2 text-xs font-semibold text-[var(--forest)] transition-colors hover:bg-[var(--bg-sage-soft)]"
            >
              <span>Inspect Source</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Related Facts */}
      <section aria-labelledby="related-facts-heading" className="mt-14">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.15em] text-[var(--olive)] uppercase">
              Keep Pulling the Thread
            </p>
            <h2
              id="related-facts-heading"
              className="font-display mt-1 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
            >
              Related Curiosities
            </h2>
          </div>

          <Link
            href={`/category/${fact.category}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--forest)] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to {category?.name ?? "Category"}</span>
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {related.map((item) => (
            <FactCard
              key={item.id}
              fact={item}
              category={getCategoryBySlug(item.category)}
            />
          ))}
        </div>
      </section>
    </article>
  );
}
