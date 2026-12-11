import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import NcaLogo from "@/components/ui/NcaLogo";
import SiteHeader from "@/components/layout/SiteHeader";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#070C18",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "NCA Campus Market — Buy. Sell. Connect. Across Nigerian Campuses.",
  description:
    "A student-to-student marketplace for buying, selling, and connecting across Nigerian campuses.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/images/nca-logo.png",
    apple: "/images/nca-logo.png",
  },
  openGraph: {
    title: "NCA Campus Market — Buy, Sell & Connect Across Campuses",
    description:
      "Trade with students in UNILAG, OAU, UI, ABU, UNN, UNIBEN and more.",
    siteName: "NCA Campus Market",
    type: "website",
  },
};

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm text-slate-400 transition-colors hover:text-white"
      >
        {children}
      </Link>
    </li>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} scroll-smooth dark`}>
      <body className="flex min-h-screen flex-col bg-nca-canvas font-sans text-slate-100 antialiased selection:bg-nca-red selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-900"
        >
          Skip to content
        </a>

        <SiteHeader />
        <div role="note" className="border-b border-blue-300/15 bg-[#101b2c] px-4 py-2 text-center text-xs leading-5 text-slate-200">Demo marketplace · Example data only. No real accounts, messages, reports or listings are created.</div>

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <footer className="relative mt-10 border-t border-white/[0.08] bg-nca-canvas">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-px left-1/2 h-px w-2/3 max-w-4xl -translate-x-1/2 bg-gradient-to-r from-transparent via-blue-500/25 to-transparent"
          />

          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
            <div className="grid grid-cols-2 gap-x-6 gap-y-7 md:grid-cols-3 lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))] lg:gap-8">
              <div className="col-span-2 md:col-span-3 lg:col-span-1">
                <Link
                  href="/"
                  className="group inline-flex items-center gap-3"
                  aria-label="NCA Campus Market home"
                >
                  <span className="relative flex h-12 w-12 items-center justify-center">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.32),transparent_68%)] blur-[2px]"
                    />
                    <NcaLogo
                      alt=""
                      className="relative h-full w-full object-contain drop-shadow-[0_2px_10px_rgba(37,99,235,0.4)]"
                      width={48}
                      height={48}
                    />
                  </span>
                  <span className="text-lg font-semibold tracking-tight text-white">
                    NCA Campus <span className="text-nca-red">Market</span>
                  </span>
                </Link>

                <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
                  A student-to-student marketplace for buying, selling, and
                  connecting across Nigerian campuses.
                </p>
              </div>

              <nav aria-label="Marketplace">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">
                  Marketplace
                </h2>
                <ul className="mt-3 space-y-2">
                  <FooterLink href="/browse">Browse listings</FooterLink>
                  <FooterLink href="/categories">Categories</FooterLink>
                  <FooterLink href="/requests">Requests / ISO</FooterLink>
                  <FooterLink href="/saved">Saved items</FooterLink>
                </ul>
              </nav>

              <nav aria-label="Support">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">
                  Support
                </h2>
                <ul className="mt-3 space-y-2">
                  <FooterLink href="/help">Help centre</FooterLink>
                  <FooterLink href="/help#safety">Safety tips</FooterLink>
                  <FooterLink href="/safety">Trust &amp; safety</FooterLink>
                  <FooterLink href="/safety#report">Report a concern</FooterLink>
                  <li>
                    <a
                      href="mailto:support@ncacampus.com.ng"
                      className="text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      Contact support
                    </a>
                  </li>
                </ul>
              </nav>

              <nav aria-label="For sellers">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">
                  For sellers
                </h2>
                <ul className="mt-3 space-y-2">
                  <FooterLink href="/seller">Seller dashboard</FooterLink>
                  <FooterLink href="/help#selling">Selling safely</FooterLink>
                  <FooterLink href="/requests">Buyer requests</FooterLink>
                </ul>
              </nav>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-white/[0.06] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-400">
                © {new Date().getFullYear()} NCA Campus Market. All rights reserved.
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <Link href="/legal" className="text-xs text-slate-400 hover:text-white">
                  Policies
                </Link>
                <Link href="/legal#privacy" className="text-xs text-slate-400 hover:text-white">
                  Privacy
                </Link>
                <Link href="/legal#terms" className="text-xs text-slate-400 hover:text-white">
                  Terms
                </Link>
                <span className="text-xs text-slate-500">Built for Nigerian campuses</span>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
