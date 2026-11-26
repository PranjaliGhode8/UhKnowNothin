import type { Metadata } from "next";
import "@fontsource-variable/fraunces/wght.css";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource-variable/plus-jakarta-sans/wght.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import "./globals.css";
import { CuriosityProvider } from "@/context/CuriosityProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingCuriosityCat } from "@/components/illustrations/PlayfulCats";

export const metadata: Metadata = {
  title: {
    default: "UhKnowNothin — A Little Wonder for Your Day",
    template: "%s | UhKnowNothin",
  },
  description:
    "You know nothing. Until today. Five minutes of daily curiosity featuring verified science discoveries, hidden history, animal wonders, brain teasers, and interactive games.",
  keywords: [
    "daily curiosity",
    "interesting facts",
    "science discoveries",
    "strange history",
    "brain teasers",
    "animal kingdom facts",
    "space mysteries",
    "daily quiz",
  ],
  openGraph: {
    title: "UhKnowNothin — A Little Wonder for Your Day",
    description:
      "You know nothing. Until today. Discover verified facts, daily challenges, and interactive curiosity games.",
    type: "website",
    siteName: "UhKnowNothin",
  },
  twitter: {
    card: "summary_large_image",
    title: "UhKnowNothin — A Little Wonder for Your Day",
    description:
      "Five minutes of curiosity, every day. Verified science, history, animal facts & interactive games.",
  },
};

const themeScript = `
(function() {
  try {
    var saved = localStorage.getItem('uhknownothin_theme');
    var dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (dark) document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="paper-surface flex min-h-full flex-col">
        <CuriosityProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingCuriosityCat />
        </CuriosityProvider>
      </body>
    </html>
  );
}
