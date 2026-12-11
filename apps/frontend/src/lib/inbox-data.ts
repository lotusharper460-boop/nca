import type { IconName } from "@/components/ui/Icon";

export interface InboxMessage {
  from: "me" | "them";
  text: string;
  time: string;
}

export interface InboxConversation {
  id: string;
  name: string;
  initials: string;
  avatarUrl?: string;
  tone: string;
  item: string;
  price: string;
  campus: string;
  slug: string;
  time: string;
  unread: number;
  messages: InboxMessage[];
}

export interface CampusNotification {
  id: string;
  title: string;
  body: string;
  time: string;
  group: "today" | "earlier";
  icon: IconName;
  tone: string;
  unread: boolean;
  href: string;
}

/**
 * Preview fixtures for the unconnected inbox. They are shared by the header
 * and the pages so unread counts and previews cannot drift apart.
 */
export const INBOX_CONVERSATIONS: InboxConversation[] = [
  {
    id: "tunde",
    name: "Tunde Adeyemi",
    initials: "TA",
    tone: "bg-blue-500/20 text-blue-200",
    item: "iPhone 13 128GB",
    price: "₦485,000",
    campus: "UNILAG, Lagos",
    slug: "iphone-13-128gb-uk-used-unilag",
    time: "2m",
    unread: 2,
    messages: [
      { from: "them", text: "Hey! Is the iPhone still available?", time: "10:42" },
      {
        from: "me",
        text: "Yes it is. Battery health is 91%, Face ID works perfectly.",
        time: "10:44",
      },
      { from: "them", text: "Nice. Can I inspect it at New Hall tomorrow?", time: "10:45" },
      { from: "me", text: "Sure — 12pm works. I'll bring the charger too.", time: "10:46" },
    ],
  },
  {
    id: "kemi",
    name: "Kemi Balogun",
    initials: "KB",
    tone: "bg-rose-500/20 text-rose-200",
    item: "Nike Dunk Low (Size 43)",
    price: "₦45,000",
    campus: "UI, Ibadan",
    slug: "nike-dunk-low-panda-sneakers-ui",
    time: "1h",
    unread: 0,
    messages: [
      { from: "them", text: "I can meet at Mellanby by 4pm.", time: "09:15" },
      { from: "me", text: "Perfect. I'll be at the common room entrance.", time: "09:20" },
    ],
  },
  {
    id: "chisom",
    name: "Chisom Okafor",
    initials: "CO",
    tone: "bg-emerald-500/20 text-emerald-200",
    item: "HP EliteBook 840 G6",
    price: "₦360,000",
    campus: "OAU, Ife",
    slug: "hp-elitebook-840-g6-core-i5-oau",
    time: "3h",
    unread: 1,
    messages: [
      { from: "me", text: "Please send clearer photos of the keyboard.", time: "08:02" },
      { from: "them", text: "Sent you the laptop photos.", time: "08:10" },
    ],
  },
];

export const UNREAD_MESSAGE_COUNT = INBOX_CONVERSATIONS.reduce(
  (total, conversation) => total + conversation.unread,
  0,
);

export const NOTIFICATIONS: CampusNotification[] = [
  {
    id: "price-drop",
    title: "Price drop on a saved item",
    body: "HP EliteBook 840 G6 is now ₦18,000 cheaper. Still available at OAU.",
    time: "2m ago",
    group: "today",
    icon: "tag",
    tone: "bg-blue-500/15 text-blue-300",
    unread: true,
    href: "/adverts/hp-elitebook-840-g6-core-i5-oau",
  },
  {
    id: "advert-live",
    title: "Your advert is live 🎉",
    body: "“Nike Dunk Low” was approved and is now visible to students at UI.",
    time: "1h ago",
    group: "today",
    icon: "check",
    tone: "bg-emerald-500/15 text-emerald-300",
    unread: true,
    href: "/seller",
  },
  {
    id: "iso-reply",
    title: "New reply to your ISO",
    body: "Someone has a MTH101 textbook for ₦7,000. Open the request to respond.",
    time: "5h ago",
    group: "today",
    icon: "chat",
    tone: "bg-amber-500/15 text-amber-300",
    unread: true,
    href: "/requests",
  },
  {
    id: "message",
    title: "Tunde sent you a message",
    body: "“Can I inspect the iPhone at New Hall tomorrow?”",
    time: "Yesterday",
    group: "earlier",
    icon: "chat",
    tone: "bg-indigo-500/15 text-indigo-300",
    unread: false,
    href: "/messages?chat=tunde",
  },
  {
    id: "saved-search",
    title: "Saved search alert",
    body: "3 new mini fridges were listed within 10km of UNILAG.",
    time: "Yesterday",
    group: "earlier",
    icon: "search",
    tone: "bg-sky-500/15 text-sky-300",
    unread: false,
    href: "/browse?q=mini%20fridge",
  },
  {
    id: "safety",
    title: "Safety reminder",
    body: "Always inspect items before paying and meet in busy campus spots.",
    time: "3 days ago",
    group: "earlier",
    icon: "shield",
    tone: "bg-rose-500/15 text-rose-300",
    unread: false,
    href: "/help#safety",
  },
];

export const UNREAD_NOTIFICATION_COUNT = NOTIFICATIONS.filter(
  (notification) => notification.unread,
).length;
