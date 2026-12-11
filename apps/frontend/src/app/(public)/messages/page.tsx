import type { Metadata } from "next";
import MessageCentre from "@/components/adverts/MessageCentre";
import { MOCK_ADVERTS } from "@/lib/mock-data";
import { INBOX_CONVERSATIONS, type InboxConversation } from "@/lib/inbox-data";

export const metadata: Metadata = {
  title: "Messages | NCA Campus Market",
  description: "Preview conversations in the campus marketplace inbox.",
  robots: { index: false },
};

export default async function MessagesPage({ searchParams }: { searchParams: Promise<{ chat?: string; listing?: string }> }) {
  const params = await searchParams;
  const advert = params.listing ? MOCK_ADVERTS.find((item) => item.slug === params.listing) : undefined;
  const demoConversation: InboxConversation | null = advert ? {
    id: `listing-${advert.id}`,
    name: advert.sellerName,
    initials: advert.sellerName.split(" ").filter(Boolean).map((part) => part[0]).join("").slice(0, 2).toUpperCase(),
    tone: "bg-blue-500/20 text-blue-200",
    avatarUrl: advert.sellerAvatarUrl,
    item: advert.title,
    price: `₦${advert.priceNgn.toLocaleString("en-NG")}`,
    campus: advert.campusName,
    slug: advert.slug,
    time: "Demo",
    unread: 0,
    messages: [],
  } : null;
  const selected = demoConversation ?? INBOX_CONVERSATIONS.find((item) => item.id === params.chat);
  const active = selected ?? INBOX_CONVERSATIONS[0];
  return <MessageCentre conversations={[...(demoConversation ? [demoConversation] : []), ...INBOX_CONVERSATIONS]} active={active} hasChat={Boolean(selected)} demoListingId={demoConversation?.id} />;
}
