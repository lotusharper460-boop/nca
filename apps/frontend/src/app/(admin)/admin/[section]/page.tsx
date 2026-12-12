import { notFound } from "next/navigation";
import AdminWorkspace from "@/components/admin/AdminWorkspace";
import { sections, type Section } from "@/components/admin/admin-data";
export default async function AdminSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!sections.some(item => item.slug === section)) notFound();
  return <AdminWorkspace section={section as Section} />;
}
