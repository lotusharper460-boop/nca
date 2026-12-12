import type { IconName } from "@/components/ui/Icon";
import { CATEGORIES } from "@/lib/categories";
import { CAMPUSES } from "@/lib/campuses";

export const sections = [
  { slug: "listings", title: "Listings", icon: "tag", description: "Review listing quality and decide what belongs on the marketplace." },
  { slug: "users", title: "Users & sellers", icon: "users", description: "Review account concerns and manage access responsibly." },
  { slug: "verification", title: "Verification", icon: "shield", description: "Review verification exceptions and requests for manual assessment." },
  { slug: "reports", title: "Reports & safety", icon: "help", description: "Triage safety concerns and record a consistent outcome." },
  { slug: "requests", title: "Buyer requests", icon: "search", description: "Review requests and keep inappropriate content out of the marketplace." },
  { slug: "directory", title: "Categories & campuses", icon: "grid", description: "Review the marketplace directory and preview availability changes." },
  { slug: "support", title: "Support", icon: "chat", description: "Organise enquiries and follow up on outstanding issues." },
  { slug: "content", title: "Content & notifications", icon: "bell", description: "Review marketplace announcements and customer-facing content." },
  { slug: "payments", title: "Payments & monetization", icon: "star", description: "Review example commercial features and payment operations." },
  { slug: "analytics", title: "Analytics", icon: "clock", description: "Understand workload and activity across this example workspace." },
  { slug: "settings", title: "Settings", icon: "settings", description: "Preview platform-wide controls and operational policies." },
  { slug: "access", title: "Admin access & audit", icon: "user", description: "Review access responsibilities and the local action history." },
] satisfies { slug: string; title: string; icon: IconName; description: string }[];
export type Section = (typeof sections)[number]["slug"];
export type Item = { id: string; section: Section; title: string; detail: string; status: string; actions: { label: string; status: string }[] };
const action = (label: string, status: string) => ({ label, status });
export const seed: Item[] = [
  { id:"L-101", section:"listings", title:"Study desk with chair", detail:"Example seller · University of Lagos · Check the description and photos before deciding.", status:"Needs review", actions:[action("Approve", "Approved"), action("Request changes", "Changes requested"), action("Remove", "Removed")] },
  { id:"L-102", section:"listings", title:"Laptop listing", detail:"Example seller · Obafemi Awolowo University · Check the item details and price.", status:"Needs review", actions:[action("Approve", "Approved"), action("Request changes", "Changes requested"), action("Remove", "Removed")] },
  { id:"U-101", section:"users", title:"Example seller account", detail:"Account concern · Review the context before restricting access.", status:"Needs review", actions:[action("Clear concern", "Cleared"), action("Restrict account", "Restricted"), action("Suspend account", "Suspended")] },
  { id:"V-101", section:"verification", title:"Student status requires review", detail:"Example case · Confirm the institution and review the provider result. No identity documents are stored here.", status:"Needs review", actions:[action("Approve review", "Approved"), action("Request information", "Information requested"), action("Decline review", "Declined")] },
  { id:"V-102", section:"verification", title:"Identity provider result needs attention", detail:"Example case · Check the provider outcome and escalate discrepancies. Do not collect raw NIN or biometric data here.", status:"Needs review", actions:[action("Escalate", "Escalated"), action("Request information", "Information requested"), action("Close case", "Closed")] },
  { id:"R-101", section:"reports", title:"Potentially misleading advert", detail:"Example report · Assess the listing and the reporter’s concern before taking action.", status:"Open", actions:[action("Investigate", "Investigating"), action("Escalate", "Escalated"), action("Close report", "Closed")] },
  { id:"R-102", section:"reports", title:"Suspicious account behaviour", detail:"Example report · Review available evidence and consider user safety.", status:"Open", actions:[action("Investigate", "Investigating"), action("Escalate", "Escalated"), action("Close report", "Closed")] },
  { id:"B-101", section:"requests", title:"Looking for a second-hand textbook", detail:"Example request · University of Ibadan · Check relevance and safety.", status:"Needs review", actions:[action("Approve", "Approved"), action("Request changes", "Changes requested"), action("Remove", "Removed")] },
  { id:"S-101", section:"support", title:"Help updating a listing", detail:"Example enquiry · Review the issue and record the next step.", status:"Open", actions:[action("Start working", "In progress"), action("Escalate", "Escalated"), action("Resolve", "Resolved")] },
  ...CATEGORIES.map((c, i) => ({ id:`C-${i+1}`, section:"directory" as const, title:c.name, detail:`Category · ${c.blurb}`, status:"Available", actions:[action("Disable", "Disabled"), action("Enable", "Available")] })),
  ...CAMPUSES.slice(1).map((c, i) => ({ id:`I-${i+1}`, section:"directory" as const, title:c.name, detail:`Campus · ${c.state} · ${c.short}`, status:"Available", actions:[action("Disable", "Disabled"), action("Enable", "Available")] })),
  { id:"N-101", section:"content", title:"Marketplace announcement", detail:"Example announcement · Review wording and timing before publishing in a connected system.", status:"Draft", actions:[action("Approve", "Approved"), action("Archive", "Archived"), action("Return to draft", "Draft")] },
  { id:"N-102", section:"content", title:"Safety guidance", detail:"Example content · Keep public trading guidance clear and up to date.", status:"Published example", actions:[action("Flag for update", "Needs review"), action("Archive", "Archived"), action("Restore", "Published example")] },
  { id:"M-101", section:"payments", title:"Promoted listings", detail:"Example commercial feature · Review the proposed promotion setting and associated policy.", status:"Disabled", actions:[action("Enable", "Enabled"), action("Disable", "Disabled")] },
  { id:"M-102", section:"payments", title:"Payment provider", detail:"No payment provider is connected. Payment events, refunds and payouts require an integrated provider and financial controls.", status:"Not connected", actions:[] },
  { id:"P-101", section:"settings", title:"Listing submissions", detail:"Controls whether new listing submissions would be accepted when connected.", status:"Enabled", actions:[action("Disable", "Disabled"), action("Enable", "Enabled")] },
  { id:"P-102", section:"settings", title:"Buyer requests", detail:"Controls whether new buyer requests would be accepted when connected.", status:"Enabled", actions:[action("Disable", "Disabled"), action("Enable", "Enabled")] },
  { id:"P-103", section:"settings", title:"Manual verification review", detail:"Controls the manual review workflow; this does not configure an identity provider.", status:"Enabled", actions:[action("Disable", "Disabled"), action("Enable", "Enabled")] },
  { id:"A-101", section:"access", title:"Super admin", detail:"Full platform authority, including staff access and settings. Real access must be protected by server-side authorization and MFA.", status:"Full access", actions:[] },
  { id:"A-102", section:"access", title:"Moderator", detail:"Proposed scoped access to listings, reports and requests; not platform settings or staff permissions.", status:"Limited access", actions:[action("Disable role", "Disabled"), action("Restore role", "Limited access")] },
  { id:"A-103", section:"access", title:"Support reviewer", detail:"Proposed scoped access to enquiries; sensitive verification details require separate authorization.", status:"Limited access", actions:[action("Disable role", "Disabled"), action("Restore role", "Limited access")] },
];
