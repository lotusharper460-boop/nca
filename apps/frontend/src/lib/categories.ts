import type { IconName } from "@/components/ui/Icon";

export type CategoryArt =
  | "phone"
  | "fashion"
  | "food"
  | "books"
  | "accommodation"
  | "appliances"
  | "beauty"
  | "services";

export interface CategoryTheme {
  text: string;
  bg: string;
  border: string;
  ring: string;
  bar: string;
  glow: string;
  hoverBorder: string;
}

export interface MarketplaceCategory {
  name: string;
  short: string;
  blurb: string;
  description: string;
  icon: IconName;
  art: CategoryArt;
  theme: CategoryTheme;
}

/**
 * One source of truth for the marketplace taxonomy. The header, hero,
 * category grid, browse filters and category index all read from this list.
 *
 * Each category carries a distinct accent theme so the landing page can
 * communicate "food", "fashion", "books" and so on at a glance instead of
 * rendering every card in the same blue.
 */
export const CATEGORIES: MarketplaceCategory[] = [
  {
    name: "Books & Educational",
    short: "Books",
    blurb: "Textbooks, past questions, study gear",
    description: "Textbooks, past questions, stationery and study materials.",
    icon: "book",
    art: "books",
    theme: {
      text: "text-sky-300",
      bg: "bg-sky-400/10",
      border: "border-sky-400/25",
      ring: "ring-sky-400/20",
      bar: "bg-sky-400",
      glow: "bg-sky-400/10",
      hoverBorder: "hover:border-sky-400/40",
    },
  },
  {
    name: "Phones & Electronics",
    short: "Electronics",
    blurb: "Phones, laptops, chargers & gadgets",
    description: "Phones, laptops, audio, chargers and other gadgets.",
    icon: "laptop",
    art: "phone",
    theme: {
      text: "text-cyan-300",
      bg: "bg-cyan-400/10",
      border: "border-cyan-400/25",
      ring: "ring-cyan-400/20",
      bar: "bg-cyan-400",
      glow: "bg-cyan-400/10",
      hoverBorder: "hover:border-cyan-400/40",
    },
  },
  {
    name: "Accommodation",
    short: "Housing",
    blurb: "Hostels, rooms, furniture & appliances",
    description: "Hostel spaces, rooms, furniture and shared accommodation.",
    icon: "home",
    art: "accommodation",
    theme: {
      text: "text-amber-300",
      bg: "bg-amber-400/10",
      border: "border-amber-400/25",
      ring: "ring-amber-400/20",
      bar: "bg-amber-400",
      glow: "bg-amber-400/10",
      hoverBorder: "hover:border-amber-400/40",
    },
  },
  {
    name: "Fashion & Bags",
    short: "Fashion",
    blurb: "Thrift, sneakers, bags & accessories",
    description: "Clothing, shoes, bags and everyday accessories.",
    icon: "shirt",
    art: "fashion",
    theme: {
      text: "text-pink-300",
      bg: "bg-pink-400/10",
      border: "border-pink-400/25",
      ring: "ring-pink-400/20",
      bar: "bg-pink-400",
      glow: "bg-pink-400/10",
      hoverBorder: "hover:border-pink-400/40",
    },
  },
  {
    name: "Student Services",
    short: "Services",
    blurb: "Printing, tutoring, repairs & design",
    description: "Printing, tutoring, repairs, design and campus services.",
    icon: "sparkles",
    art: "services",
    theme: {
      text: "text-emerald-300",
      bg: "bg-emerald-400/10",
      border: "border-emerald-400/25",
      ring: "ring-emerald-400/20",
      bar: "bg-emerald-400",
      glow: "bg-emerald-400/10",
      hoverBorder: "hover:border-emerald-400/40",
    },
  },
  {
    name: "Food & Groceries",
    short: "Food",
    blurb: "Meals, snacks, groceries & drinks",
    description: "Meals, snacks, groceries and drinks from campus vendors.",
    icon: "coffee",
    art: "food",
    theme: {
      text: "text-orange-300",
      bg: "bg-orange-400/10",
      border: "border-orange-400/25",
      ring: "ring-orange-400/20",
      bar: "bg-orange-400",
      glow: "bg-orange-400/10",
      hoverBorder: "hover:border-orange-400/40",
    },
  },
  {
    name: "Home Appliances",
    short: "Appliances",
    blurb: "Fridges, fans, kettles & essentials",
    description: "Fridges, fans, kettles and other hostel essentials.",
    icon: "box",
    art: "appliances",
    theme: {
      text: "text-violet-300",
      bg: "bg-violet-400/10",
      border: "border-violet-400/25",
      ring: "ring-violet-400/20",
      bar: "bg-violet-400",
      glow: "bg-violet-400/10",
      hoverBorder: "hover:border-violet-400/40",
    },
  },
  {
    name: "Beauty & Skincare",
    short: "Beauty",
    blurb: "Skincare, hair care & personal care",
    description: "Skincare, hair care, cosmetics and personal care.",
    icon: "heart",
    art: "beauty",
    theme: {
      text: "text-rose-300",
      bg: "bg-rose-400/10",
      border: "border-rose-400/25",
      ring: "ring-rose-400/20",
      bar: "bg-rose-400",
      glow: "bg-rose-400/10",
      hoverBorder: "hover:border-rose-400/40",
    },
  },
];

export const CATEGORY_NAMES = CATEGORIES.map((category) => category.name);

export function getCategory(name: string): MarketplaceCategory | undefined {
  return CATEGORIES.find(
    (category) => category.name.toLowerCase() === name.toLowerCase(),
  );
}
