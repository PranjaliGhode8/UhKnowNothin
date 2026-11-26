import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  getAllCategories,
  getCategoryBySlug,
  getFactsByCategory,
} from "@/lib/content";
import { CategoryIcon } from "@/components/CategoryIcon";
import { FactCard } from "@/components/FactCard";

export function generateStaticParams() {
  return getAllCategories().map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return { title: "Category Not Found" };
  }
  return {
    title: `${category.name} — Curiosities & Verified Facts`,
    description: category.description,
    openGraph: {
      title: `${category.name} | UhKnowNothin`,
      description: category.description,
      type: "website",
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    notFound();
  }

  const allCategories = getAllCategories();
  const facts = getFactsByCategory(category.slug);

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-[var(--ink-muted)]">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-[var(--forest)]">
              Today
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link href="/discover" className="hover:text-[var(--forest)]">
              Discover
            </Link>
          </li>
          <li>/</li>
          <li className="font-medium text-[var(--ink-primary)]">
            {category.name}
          </li>
        </ol>
      </nav>

      {/* Category Editorial Banner */}
      <header className="editorial-card rounded-[2rem] p-6 sm:p-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-butter-soft)] text-[var(--forest)]">
                <CategoryIcon name={category.icon} className="h-6 w-6" />
              </span>
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-sage-soft)] px-3 py-1 text-xs font-semibold text-[var(--forest)]">
                {facts.length} Curated {facts.length === 1 ? "Fact" : "Facts"}
              </span>
            </div>

            <h1 className="font-display mt-4 text-4xl font-bold text-[var(--ink-primary)] sm:text-5xl">
              {category.name}
            </h1>
            <p className="font-italic-quote mt-2 text-xl text-[var(--forest)] sm:text-2xl">
              {category.tagline}
            </p>
            <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
              {category.description}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2.5">
            <Link
              href="/quiz"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--forest)] px-5 py-2.5 text-sm font-semibold text-[#FAF6EE] dark:text-[#121814]"
            >
              <span>Test Yourself in Quiz</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Category Switcher Pills */}
        <div className="mt-7 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-5">
          {allCategories.map((cat) => {
            const isCurrent = cat.slug === category.slug;
            return (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isCurrent
                    ? "border-[var(--forest)] bg-[var(--forest)] text-[#FAF6EE] font-semibold dark:text-[#121814]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-ivory)] text-[var(--ink-secondary)] hover:border-[var(--forest)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {cat.name}
              </Link>
            );
          })}
        </div>
      </header>

      {/* Facts Grid */}
      <section aria-label={`${category.name} articles`}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {facts.map((fact) => (
            <FactCard key={fact.id} fact={fact} category={category} />
          ))}
        </div>
      </section>

      <div className="pt-2">
        <Link
          href="/discover"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--forest)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Explore all categories in Discover</span>
        </Link>
      </div>
    </div>
  );
}
