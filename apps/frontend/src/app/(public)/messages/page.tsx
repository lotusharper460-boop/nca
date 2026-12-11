import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { MOCK_ADVERTS } from "@/lib/mock-data";
import DemoMessageComposer from "@/components/adverts/DemoMessageComposer";
import {
  INBOX_CONVERSATIONS,
  UNREAD_MESSAGE_COUNT,
} from "@/lib/inbox-data";

export const metadata: Metadata = {
  title: "Messages | NCA Campus Market",
  description:
    "Preview buyer and seller conversations from your campus marketplace inbox.",
  robots: { index: false },
};

interface MessagesPageProps {
  searchParams: Promise<{ chat?: string; listing?: string }>;
}

export default async function MessagesPage({ searchParams }: MessagesPageProps) {
  const params = await searchParams;
  const demoAdvert = params.listing ? MOCK_ADVERTS.find((advert) => advert.slug === params.listing) : undefined;
  const demoConversation = demoAdvert ? {
    id: `listing-${demoAdvert.id}`,
    name: demoAdvert.sellerName,
    initials: demoAdvert.sellerName.split(" ").filter(Boolean).map((part) => part[0]).join("").slice(0, 2).toUpperCase(),
    tone: "bg-blue-500/20 text-blue-200",
    item: demoAdvert.title,
    price: `₦${demoAdvert.priceNgn.toLocaleString("en-NG")}`,
    campus: demoAdvert.campusName,
    slug: demoAdvert.slug,
    time: "Demo",
    unread: 0,
    messages: [],
  } : null;
  const active = demoConversation ?? INBOX_CONVERSATIONS.find((conversation) => conversation.id === params.chat) ?? INBOX_CONVERSATIONS[0];
  const hasChat = Boolean(demoConversation || params.chat);

  return (
    <div className="min-h-screen bg-nca-canvas">
      <section className="border-b border-white/[0.06] bg-nca-canvas">
        <div className="mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-300">
                <Icon name="chat" className="h-3.5 w-3.5 text-nca-red" />
                Preview inbox
              </div>
              <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Messages
              </h1>
              <p className="mt-1.5 max-w-xl text-[13px] leading-relaxed text-slate-400">
                Negotiate prices, share photos, and agree on a safe campus meet-up.
              </p>
            </div>
            <Link
              href="/browse"
              className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[12px] font-semibold text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white"
            >
              <Icon name="grid" className="h-3.5 w-3.5" />
              Browse listings
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-4 lg:grid-cols-[330px_minmax(0,1fr)]">
          <aside
            className={`overflow-hidden rounded-2xl border border-white/10 bg-nca-card ${
              hasChat ? "hidden lg:block" : "block"
            }`}
          >
            <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
              <p className="text-[12px] font-semibold text-white">Conversations</p>
              <span className="rounded-full bg-nca-red/10 px-2 py-0.5 text-[10px] font-semibold text-red-300 ring-1 ring-nca-red/20">
                {UNREAD_MESSAGE_COUNT} unread
              </span>
            </div>
            <div className="p-1.5">
              {[...(demoConversation ? [demoConversation] : []), ...INBOX_CONVERSATIONS].map((conversation) => {
                const isActive = conversation.id === active.id;
                const last = conversation.messages[conversation.messages.length - 1];
                return (
                  <Link
                    key={conversation.id}
                    href={demoConversation && conversation.id === demoConversation.id ? `/messages?listing=${encodeURIComponent(demoConversation.slug)}` : `/messages?chat=${conversation.id}`}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-start gap-3 rounded-xl p-2.5 transition-colors ${
                      isActive ? "bg-white/[0.07]" : "hover:bg-white/[0.04]"
                    }`}
                  >
                    <span
                      className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${conversation.tone}`}
                    >
                      {conversation.initials}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="truncate text-[12.5px] font-semibold text-slate-100">
                          {conversation.name}
                        </span>
                        <span className="shrink-0 text-[10px] text-slate-400">
                          {conversation.time}
                        </span>
                      </span>
                      <span className="mt-0.5 block truncate text-[11px] text-slate-400">
                        {conversation.item}
                      </span>
                      <span className="mt-1 flex items-center gap-1.5">
                        <span className="truncate text-[11.5px] text-slate-400">
                          {last?.text}
                        </span>
                        {conversation.unread > 0 && (
                          <span className="ml-auto flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full bg-nca-red px-1 text-[9px] font-bold text-white">
                            {conversation.unread}
                          </span>
                        )}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>
            <p className="border-t border-white/[0.06] px-4 py-2.5 text-[10.5px] text-slate-500">
              Conversations are linked to a specific listing.
            </p>
          </aside>

          <section
            className={`min-h-[520px] min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-nca-card ${
              hasChat ? "flex" : "hidden lg:flex"
            }`}
          >
            <div className="border-b border-white/[0.06] px-4 py-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <Link
                    href="/messages"
                    aria-label="Back to inbox"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] hover:text-white lg:hidden"
                  >
                    <Icon name="chevronRight" className="h-4 w-4 rotate-180" />
                  </Link>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${active.tone}`}
                  >
                    {active.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] font-semibold text-white">
                      {active.name}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-[10.5px] text-slate-400">
                      <Icon name="pin" className="h-2.5 w-2.5" />
                      {active.campus}
                    </p>
                  </div>
                </div>
                <Link
                  href={`/adverts/${active.slug}`}
                  className="flex min-w-0 shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[10.5px] font-semibold text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white"
                >
                  <span className="hidden max-w-[140px] truncate sm:inline">
                    {active.item}
                  </span>
                  <span className="font-bold text-white">{active.price}</span>
                  <Icon name="chevronRight" className="h-3 w-3" />
                </Link>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              <p className="text-center text-[10px] text-slate-500">
                Today · {active.campus}
              </p>
              {active.messages.map((message, index) => (
                <div
                  key={`${active.id}-${index}`}
                  className={`flex ${
                    message.from === "me" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-relaxed ${
                      message.from === "me"
                        ? "rounded-br-md bg-nca-blue text-white"
                        : "rounded-bl-md bg-white/[0.07] text-slate-200"
                    }`}
                  >
                    {message.text}
                    <span
                      className={`mt-1 block text-right text-[9px] ${
                        message.from === "me" ? "text-blue-100/70" : "text-slate-500"
                      }`}
                    >
                      {message.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {demoAdvert ? <DemoMessageComposer key={demoAdvert.id} title={demoAdvert.title} /> : <div className="border-t border-white/[0.06] p-3">
              <div className="rounded-xl border border-amber-400/15 bg-amber-400/[0.04] p-3">
                <p className="text-[11.5px] font-semibold text-amber-200">
                  Live chat is not connected yet
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                  Open the listing to contact this seller on WhatsApp. In-app
                  messaging will appear when the messages API is available.
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <Link
                    href={`/adverts/${active.slug}`}
                    className="rounded-lg bg-nca-red px-3 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-nca-red-dark"
                  >
                    Open listing & contact seller
                  </Link>
                  <Link
                    href="/help"
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-semibold text-slate-200 hover:bg-white/[0.08] hover:text-white"
                  >
                    Help
                  </Link>
                </div>
              </div>
            </div>}
          </section>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
          <Icon name="shield" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          <p className="text-[11.5px] leading-relaxed text-slate-400">
            <span className="font-semibold text-slate-300">Stay safe:</span> keep
            conversations on the platform, meet in busy campus spots, and inspect
            items before paying. Never send money to someone you haven&apos;t met.
          </p>
        </div>
      </div>
    </div>
  );
}
