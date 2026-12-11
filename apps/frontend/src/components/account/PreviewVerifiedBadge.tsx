import Icon from "@/components/ui/Icon";

export default function PreviewVerifiedBadge() {
  return <span title="Verification is a preview; no identity check was performed" className="inline-flex items-center gap-1 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-semibold leading-4 text-emerald-200"><Icon name="check" className="h-3 w-3" />Verified · preview</span>;
}
