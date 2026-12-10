"use client";

import Icon from "@/components/ui/Icon";
import { recordContactClick } from "@/lib/api-client";

interface ContactSellerActionsProps {
  advertId: string;
  sellerName: string;
  whatsappHref: string | null;
  phone: string;
}

export default function ContactSellerActions({
  advertId,
  sellerName,
  whatsappHref,
  phone,
}: ContactSellerActionsProps) {
  const trackContact = () => {
    void recordContactClick(advertId);
  };

  return (
    <div className="space-y-2">
      {whatsappHref ? (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={trackContact}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-nca-red px-4 py-2.5 text-[12.5px] font-bold text-white transition-colors hover:bg-nca-red-dark"
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4 shrink-0"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.149-.197.297-.768.966-.941 1.164-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.496.099-.198.05-.372-.025-.521-.074-.149-.669-1.611-.916-2.206-.241-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479s1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.889-9.884 2.641 0 5.124 1.03 6.993 2.9a9.825 9.825 0 0 1 2.895 6.996c-.003 5.45-4.437 9.88-9.894 9.88m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.333.157 11.892c0 2.096.547 4.142 1.588 5.946L0 24l6.335-1.662a11.92 11.92 0 0 0 5.707 1.455h.005c6.554 0 11.89-5.334 11.893-11.893a11.82 11.82 0 0 0-3.48-8.412z" />
          </svg>
          Chat with {sellerName.split(" ")[0]} on WhatsApp
        </a>
      ) : (
        <p className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-center text-[12px] text-slate-400">
          WhatsApp contact unavailable
        </p>
      )}

      {phone && (
        <a
          href={`tel:+${phone}`}
          onClick={trackContact}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-[12.5px] font-semibold text-slate-100 transition-colors hover:bg-white/[0.08]"
        >
          <Icon name="phone" className="h-4 w-4" />
          Call seller
        </a>
      )}

      <p className="pt-1 text-center text-[10.5px] leading-relaxed text-slate-500">
        Ask questions, agree on a public meet-up, and inspect before paying.
      </p>
    </div>
  );
}
