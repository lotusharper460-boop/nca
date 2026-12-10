import type { Metadata } from "next";
import NotificationsCenter from "@/components/notifications/NotificationsCenter";

export const metadata: Metadata = {
  title: "Notifications | NCA Campus Market",
  description:
    "Preview price drops, advert approvals, and new replies from buyers and sellers.",
  robots: { index: false },
};

export default function NotificationsPage() {
  return <NotificationsCenter />;
}
