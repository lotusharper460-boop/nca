import type { Metadata } from "next";
import CategoryDirectory from "@/components/ui/CategoryDirectory";

export const metadata: Metadata = {
  title: "Categories | NCA Campus Market",
  description: "Browse textbooks, electronics, accommodation, fashion, services, food, appliances and beauty across Nigerian campuses.",
};

export default function CategoriesPage() {
  return <CategoryDirectory />;
}
