"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  Bookmark,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { useCuriosity } from "@/context/CuriosityProvider";
import { getAllCategories, searchFacts } from "@/lib/content";
import { PeekingCatTop } from "@/components/illustrations/PlayfulCats";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { hydrated, theme, toggleTheme, state } = useCuriosity();

  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");

  const categories = useMemo(() => getAllCategories(), []);
  const categoryNameMap = useMemo(
    () => new Map(categories.map((c) => [c.slug, c.name])),
    [categories]
  );

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    return searchFacts(query).slice(0, 6);
  }, [query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setSearchOpen(false);
  }

  const savedCount = hydrated ? state.savedFactSlugs.length : 0;

  const navLinks = [
    { href: "/", label: "Today" },
    { href: "/discover", label: "Discover" },
    { href: "/play", label: "Play" },
    { href: "/quiz", label: "Quiz" },
    { href: "/saved", label: "Saved", badge: savedCount },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    if (trimmed) {
      router.push(`/discover?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/discover");
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-ivory)]/92 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-butter-soft)] shadow-xs transition-transform group-hover:scale-105">
              <svg
                viewBox="0 0 36 36"
                className="h-6 w-6"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M21 7C14.9 7 10 11.9 10 18C10 24.1 14.9 29 21 29C23.2 29 25.3 28.3 27 27.1C22.4 26.5 18.8 22.6 18.8 17.8C18.8 13 22.4 9.1 27 8.5C25.3 7.5 23.2 7 21 7Z"
                  fill="var(--butter)"
                  stroke="var(--forest)"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M27.5 9.5L28.5 12L31 13L28.5 14L27.5 16.5L26.5 14L24 13L26.5 12L27.5 9.5Z"
                  fill="var(--forest)"
                />
              </svg>
            </span>
            <div className="flex flex-col">
              <span className="font-display text-xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-[1.35rem]">
                UhKnowNothin
              </span>
              <span className="hidden text-[10px] font-medium tracking-[0.14em] text-[var(--ink-muted)] uppercase sm:block">
                A little wonder for your day
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[var(--bg-sage-soft)] text-[var(--forest)] font-semibold"
                      : "text-[var(--ink-secondary)] hover:bg-[var(--bg-parchment)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  <span>{link.label}</span>
                  {typeof link.badge === "number" && link.badge > 0 && (
                    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--butter)] px-1.5 text-[11px] font-bold text-[#1F2D23]">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions: Search + Theme Toggle + Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search curiosities"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-cream)] px-3.5 py-2 text-sm text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            >
              <Search className="h-4 w-4" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded border border-[var(--border-subtle)] bg-[var(--bg-parchment)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--ink-muted)] lg:inline">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to warm daylight mode"
                  : "Switch to nocturnal observatory mode"
              }
              title={
                theme === "dark"
                  ? "Warm Daylight Theme"
                  : "Midnight Observatory Theme"
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-cream)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-parchment)]"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-[var(--butter)]" />
              ) : (
                <Moon className="h-4 w-4 text-[var(--forest)]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-cream)] text-[var(--ink-primary)] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-cream)] px-4 py-4 md:hidden">
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-1.5"
            >
              {navLinks.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                      active
                        ? "bg-[var(--bg-sage-soft)] text-[var(--forest)] font-semibold"
                        : "text-[var(--ink-secondary)] hover:bg-[var(--bg-parchment)]"
                    }`}
                  >
                    <span>{link.label}</span>
                    {typeof link.badge === "number" && link.badge > 0 && (
                      <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--butter)] px-1.5 text-xs font-bold text-[#1F2D23]">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      {/* Instant Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4 pt-16 backdrop-blur-xs sm:pt-24"
          onClick={() => setSearchOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Search UhKnowNothin curiosities"
        >
          <div
            className="relative w-full max-w-2xl rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-cream)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Playful Cat sitting on top of the search box */}
            <div className="absolute -top-[52px] right-8 z-10 hidden sm:block">
              <PeekingCatTop mood="curious" />
            </div>
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-5 py-4"
            >
              <Search className="h-5 w-5 text-[var(--forest)]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search octopus hearts, Venus, Cleopatra, brain teasers..."
                className="w-full bg-transparent text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="rounded-full p-1 text-[var(--ink-muted)] hover:bg-[var(--bg-parchment)]"
              >
                <X className="h-5 w-5" />
              </button>
            </form>

            <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-5">
              {!query.trim() ? (
                <div>
                  <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
                    <Sparkles className="h-3.5 w-3.5 text-[var(--butter-deep)]" />
                    Explore a Curiosity Category
                  </p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/category/${cat.slug}`}
                        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-ivory)] px-3 py-2.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--forest)] hover:bg-[var(--bg-sage-soft)]"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : searchResults.length > 0 ? (
                <div className="space-y-2">
                  {searchResults.map((fact) => (
                    <Link
                      key={fact.id}
                      href={`/fact/${fact.slug}`}
                      className="flex items-start justify-between gap-3 rounded-2xl border border-transparent p-3 transition-colors hover:border-[var(--border-subtle)] hover:bg-[var(--bg-parchment)]"
                    >
                      <div>
                        <span className="text-[11px] font-semibold tracking-wide text-[var(--olive)] uppercase">
                          {categoryNameMap.get(fact.category) ?? fact.category}
                        </span>
                        <h4 className="font-display text-base font-semibold text-[var(--ink-primary)]">
                          {fact.title}
                        </h4>
                        <p className="mt-0.5 line-clamp-1 text-xs text-[var(--ink-secondary)]">
                          {fact.shortDescription}
                        </p>
                      </div>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[var(--forest)]" />
                    </Link>
                  ))}
                  <div className="pt-2 text-right">
                    <button
                      type="button"
                      onClick={handleSearchSubmit}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--forest)] px-4 py-2 text-xs font-semibold text-[#FAF6EE] dark:text-[#121814]"
                    >
                      <span>View all matches in Discover</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-8 text-center">
                  <Bookmark className="mx-auto mb-2 h-6 w-6 text-[var(--ink-muted)]" />
                  <p className="font-display text-lg font-medium text-[var(--ink-primary)]">
                    No curiosities matched &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-sm text-[var(--ink-muted)]">
                    Try searching for space, animals, history, rain, or mirrors.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
