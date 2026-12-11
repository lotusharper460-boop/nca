"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import DemoMessageTools from "./DemoMessageTools";
import Icon from "@/components/ui/Icon";
import type { InboxConversation, InboxMessage } from "@/lib/inbox-data";

type DemoMessage = InboxMessage & { attachment?: { url: string; name: string; type: string } };

function Avatar({ conversation }: { conversation: InboxConversation }) {
  const [failed, setFailed] = useState(false);
  const image = conversation.avatarUrl;
  const safeImage = image && (image.startsWith("https://") || (image.startsWith("/") && !image.startsWith("//")));
  return <span className={`relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full text-xs font-bold ${conversation.tone}`}>
    {safeImage && !failed ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={image} alt="" onError={() => setFailed(true)} className="h-full w-full object-cover" />
    ) : conversation.initials}
  </span>;
}

interface Props {
  conversations: InboxConversation[];
  active: InboxConversation;
  hasChat: boolean;
  demoListingId?: string;
}

export default function MessageCentre({ conversations, active, hasChat, demoListingId }: Props) {
  const [draft, setDraft] = useState("");
  const [localMessages, setLocalMessages] = useState<Record<string, DemoMessage[]>>({});
  const historyRef = useRef<HTMLDivElement>(null);
  const objectUrls = useRef<string[]>([]);
  useEffect(() => () => { objectUrls.current.forEach((url) => URL.revokeObjectURL(url)); }, []);
  const nearBottom = useRef(true);
  const messages: DemoMessage[] = [...active.messages, ...(localMessages[active.id] ?? [])];

  useLayoutEffect(() => {
    nearBottom.current = true;
    const history = historyRef.current;
    if (history) history.scrollTop = history.scrollHeight;
    setDraft("");
  }, [active.id]);

  useLayoutEffect(() => {
    const history = historyRef.current;
    if (history && nearBottom.current) history.scrollTop = history.scrollHeight;
  }, [active.id, messages.length]);

  return (
    <div className="message-centre mx-auto h-[calc(100dvh-4rem-1px)] max-w-7xl overflow-hidden bg-nca-canvas lg:h-[calc(100dvh-71px)] lg:px-6 lg:py-4">
      <div className="flex h-full min-h-0 overflow-hidden border-white/10 bg-nca-card lg:rounded-2xl lg:border">
        <aside aria-label="Conversations" className={`${hasChat ? "hidden lg:flex" : "flex"} min-h-0 w-full shrink-0 flex-col border-r border-white/10 lg:w-80`}>
          <div className="shrink-0 border-b border-white/10 px-4 py-4">
            <div className="flex items-center justify-between gap-3"><h1 className="text-xl font-bold text-white">Messages</h1><span className="rounded-full bg-red-400/10 px-2.5 py-1 text-xs font-semibold text-red-200">Demo inbox</span></div>
            <p className="mt-1 text-xs text-slate-400">Preview conversations on this device.</p>
          </div>
          <nav aria-label="Conversation list" className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2">
            {conversations.map((conversation) => {
              const isActive = active.id === conversation.id;
              const last = (localMessages[conversation.id] ?? []).at(-1) ?? conversation.messages.at(-1);
              const href = conversation.id === demoListingId ? `/messages?listing=${encodeURIComponent(conversation.slug)}` : `/messages?chat=${encodeURIComponent(conversation.id)}`;
              return <Link key={conversation.id} href={href} scroll={false} aria-current={isActive && hasChat ? "page" : undefined} className={`flex min-h-16 items-start gap-3 rounded-xl p-3 transition-colors ${isActive && hasChat ? "bg-white/[0.08]" : "hover:bg-white/[0.04]"}`}>
                <Avatar key={conversation.id} conversation={conversation} />
                <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-white">{conversation.name}</span><span className="mt-0.5 block truncate text-xs text-slate-300">{conversation.item}</span><span className="mt-1 block truncate text-xs text-slate-400">{last?.text ?? "Start a demo conversation"}</span></span>
                {conversation.unread > 0 && <span className="rounded-full bg-nca-red px-1.5 py-0.5 text-xs font-bold text-white">{conversation.unread}</span>}
              </Link>;
            })}
          </nav>
        </aside>

        <section aria-label={`Conversation with ${active.name}`} className={`${hasChat ? "flex" : "hidden lg:flex"} min-h-0 min-w-0 flex-1 flex-col`}>
          <header className="sticky top-0 z-10 flex shrink-0 items-center gap-3 border-b border-white/10 bg-nca-card px-3 py-3 sm:px-5">
            <Link href="/messages" scroll={false} aria-label="Back to conversations" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 text-slate-300 hover:bg-white/5 lg:hidden"><Icon name="chevronRight" className="h-5 w-5 rotate-180" /></Link>
            <span className="relative shrink-0"><Avatar key={active.id} conversation={active} /><span aria-hidden="true" className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-nca-card bg-emerald-400" /></span>
            <div className="min-w-0 flex-1"><h2 className="truncate text-sm font-bold text-white">{active.name}</h2><p className="truncate text-xs text-emerald-300">Online · demo</p></div>
            <Link href={`/adverts/${active.slug}`} className="max-w-[38%] truncate rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/5" aria-label={`View listing: ${active.item}`}><span className="hidden sm:inline">{active.item} · </span>{active.price}</Link>
          </header>

          <div ref={historyRef} onScroll={(event) => { const element = event.currentTarget; nearBottom.current = element.scrollHeight - element.scrollTop - element.clientHeight < 80; }} className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-5" aria-label="Message history" role="log" aria-live="polite" tabIndex={0}>
            <p className="text-center text-xs text-slate-400">Demo conversation · Messages are not sent or saved</p>
            {messages.length === 0 && <p className="mx-auto max-w-sm pt-6 text-center text-sm leading-relaxed text-slate-400">Start a demo conversation about {active.item}.</p>}
            {messages.map((message, index) => <div key={`${active.id}-${index}`} className={`flex ${message.from === "me" ? "justify-end" : "justify-start"}`}><div className={`max-w-[85%] break-words rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${message.from === "me" ? "rounded-br-md bg-nca-red text-white" : "rounded-bl-md bg-white/[0.07] text-slate-200"}`}>{message.attachment ? <div className="max-w-xs space-y-2">{message.attachment.type.startsWith("image/") && (/* eslint-disable-next-line @next/next/no-img-element */ <img src={message.attachment.url} alt={`Attachment: ${message.attachment.name}`} className="max-h-56 max-w-full rounded-lg object-contain" />)}{message.attachment.type.startsWith("video/") && <video src={message.attachment.url} controls preload="metadata" className="max-h-56 max-w-full rounded-lg" />}{message.attachment.type.startsWith("audio/") && <audio src={message.attachment.url} controls preload="metadata" className="max-w-full" />}<a href={message.attachment.url} download={message.attachment.name} className="block break-all text-sm font-semibold underline">{message.attachment.name}</a></div> : message.text}<span className="mt-1 flex items-center justify-end gap-1 text-[10px] text-slate-200">{message.time}{message.from === "me" && <span aria-label="Seen (demo)" title="Seen (demo)" className="inline-flex text-sky-200"><svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2 10 3.5 3.5L13 6"/><path d="m8 13.5 1.5 1.5L18 6"/></svg></span>}</span></div></div>)}
          </div>

          <div className="shrink-0 border-t border-white/10 bg-nca-card p-3 sm:px-5">
            <form onSubmit={(event) => { event.preventDefault(); const text = draft.trim(); if (!text) return; setLocalMessages((current) => ({ ...current, [active.id]: [...(current[active.id] ?? []), { from: "me", text, time: "Just now" }] })); setDraft(""); }} className="flex flex-wrap items-center gap-2">
              <DemoMessageTools key={active.id} onAdd={(file) => { const url = URL.createObjectURL(file); objectUrls.current.push(url); setLocalMessages((current) => ({ ...current, [active.id]: [...(current[active.id] ?? []), { from: "me", text: `Attachment: ${file.name}`, time: "Just now", attachment: { url, name: file.name, type: file.type } }] })); }} />
              <label htmlFor="demo-inbox-message" className="sr-only">Write a demo message</label>
              <input id="demo-inbox-message" value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={500} placeholder="Type a message…" className="min-h-11 min-w-0 flex-1 rounded-xl border border-white/15 bg-nca-canvas px-4 text-sm text-white placeholder:text-slate-400" />
              <button type="submit" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-nca-red px-4 text-sm font-bold text-white hover:bg-nca-red-dark"><Icon name="send" className="h-4 w-4" /><span className="hidden sm:inline">Send</span><span className="sr-only sm:hidden">Send demo message</span></button>
            </form>
            <p className="mt-2 text-xs text-slate-400">Demo only · Messages and attachments are not sent or saved.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
