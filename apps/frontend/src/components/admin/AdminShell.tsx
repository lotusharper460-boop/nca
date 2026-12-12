"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { sections } from "./admin-data";

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const links = [{ slug:"", title:"Overview", icon:"home" as const }, ...sections];
  return <div className="seller-page mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
    <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-red-300">NCA workspace</p><h1 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Admin control centre</h1><p className="mt-2 text-sm text-slate-300">A considered view of your marketplace, people and operations.</p></div><Link href="/" className="inline-flex min-h-11 items-center text-sm font-semibold text-red-300 hover:text-red-200">View marketplace →</Link></div>
    <div role="note" className="mt-5 rounded-xl border border-amber-300/20 bg-amber-400/[.06] px-4 py-3 text-sm leading-6 text-amber-100"><strong>Preview only.</strong> This public prototype has no admin authentication or live controls. Example decisions stay in this browser tab and do not affect users, listings or platform settings.</div>
    <details className="seller-neo-surface mt-5 rounded-xl p-3 lg:hidden"><summary className="cursor-pointer px-2 py-1 text-sm font-bold text-white">Admin navigation · {links.find(l => path === `/admin${l.slug ? `/${l.slug}` : ""}`)?.title || "Overview"}</summary><nav aria-label="Admin navigation" className="mt-2 grid gap-1 sm:grid-cols-2">{links.map(link => <Link key={link.slug} href={`/admin${link.slug ? `/${link.slug}` : ""}`} aria-current={path === `/admin${link.slug ? `/${link.slug}` : ""}` ? "page" : undefined} className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm ${path === `/admin${link.slug ? `/${link.slug}` : ""}` ? "seller-neo-selected border-l-2 border-red-400 font-bold text-white" : "text-slate-300 hover:bg-white/5"}`}><Icon name={link.icon} className="h-4 w-4" />{link.title}</Link>)}</nav></details>
    <div className="mt-5 grid items-start gap-5 lg:grid-cols-[235px_minmax(0,1fr)]"><aside className="seller-neo-surface hidden rounded-2xl p-3 lg:sticky lg:top-[86px] lg:block lg:max-h-[calc(100vh-102px)] lg:overflow-y-auto"><nav aria-label="Admin navigation" className="space-y-1">{links.map(link => <Link key={link.slug} href={`/admin${link.slug ? `/${link.slug}` : ""}`} aria-current={path === `/admin${link.slug ? `/${link.slug}` : ""}` ? "page" : undefined} className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm ${path === `/admin${link.slug ? `/${link.slug}` : ""}` ? "seller-neo-selected border-l-2 border-red-400 font-bold text-white" : "text-slate-400 hover:bg-white/5 hover:text-white"}`}><Icon name={link.icon} className="h-4 w-4 shrink-0" />{link.title}</Link>)}</nav></aside><div className="min-w-0">{children}</div></div>
  </div>;
}
