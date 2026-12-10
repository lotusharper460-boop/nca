"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Icon from "@/components/ui/Icon";
import { submitAdvertReport } from "@/lib/api-client";

interface ReportAdvertDialogProps {
  advertId: string;
  advertTitle: string;
}

type Status = "idle" | "sending" | "sent" | "error";

export default function ReportAdvertDialog({
  advertId,
  advertTitle,
}: ReportAdvertDialogProps) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      dialogRef.current
        ?.querySelector<HTMLElement>("[data-autofocus]")
        ?.focus();
    }, 0);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], input:not([disabled])',
        ) ?? [],
      ).filter((element) => element.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previous?.focus();
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    setStatus("idle");
    setError("");
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const reason = String(formData.get("reason") ?? "").trim();
    const details = String(formData.get("details") ?? "").trim();

    if (!reason) {
      setStatus("error");
      setError("Choose a reason so the moderation team can review this advert.");
      return;
    }

    setStatus("sending");
    setError("");

    try {
      await submitAdvertReport({ advertId, reason, details: details || undefined });
      setStatus("sent");
    } catch {
      setStatus("error");
      setError(
        "We could not send the report right now. Please try again, or email support@ncacampus.com.ng.",
      );
    }
  };

  const supportHref = `mailto:support@ncacampus.com.ng?subject=${encodeURIComponent(
    `Report advert: ${advertTitle}`,
  )}`;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-red-300 transition-colors hover:text-red-200"
      >
        <Icon name="shield" className="h-3.5 w-3.5" />
        Report this advert
      </button>

      {open && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-4">
          <div
            aria-hidden="true"
            onClick={close}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="report-dialog-title"
            className="relative w-full max-w-md overflow-hidden rounded-t-2xl border border-white/10 bg-nca-card p-5 shadow-2xl shadow-black/50 sm:rounded-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="report-dialog-title" className="text-base font-semibold text-white">
                  Report this advert
                </h2>
                <p className="mt-1 text-[12px] leading-relaxed text-slate-400">
                  Reports go to the NCA moderation team. They are not shown to the
                  seller.
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close report dialog"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <Icon name="close" className="h-4 w-4" />
              </button>
            </div>

            {status === "sent" ? (
              <div className="mt-5" role="status">
                <div className="flex items-start gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-3.5">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                  <div>
                    <p className="text-[12.5px] font-semibold text-emerald-200">
                      Report received
                    </p>
                    <p className="mt-0.5 text-[11.5px] leading-relaxed text-slate-300">
                      Thank you. The moderation team will review this listing.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={close}
                  className="mt-4 w-full rounded-xl bg-white/10 px-4 py-2.5 text-[12.5px] font-semibold text-white hover:bg-white/15"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-5 space-y-4">
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-semibold text-slate-300">
                    What is wrong with this listing?
                  </span>
                  <select
                    name="reason"
                    required
                    defaultValue=""
                    data-autofocus
                    className="h-10 w-full rounded-xl border border-white/10 bg-[#0A1020] px-3 text-[12.5px] text-slate-100 focus:border-blue-400/60 focus:outline-none"
                  >
                    <option value="" disabled>
                      Choose a reason
                    </option>
                    <option value="Suspected scam or fraud">Suspected scam or fraud</option>
                    <option value="Prohibited or unsafe item">Prohibited or unsafe item</option>
                    <option value="Misleading listing">Misleading listing</option>
                    <option value="Harassment or abusive behaviour">
                      Harassment or abusive behaviour
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-semibold text-slate-300">
                    Details <span className="font-normal text-slate-500">(optional)</span>
                  </span>
                  <textarea
                    name="details"
                    rows={3}
                    maxLength={1000}
                    placeholder="Tell the moderation team what you noticed."
                    className="w-full resize-y rounded-xl border border-white/10 bg-[#0A1020] px-3 py-2.5 text-[12.5px] leading-relaxed text-white placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none"
                  />
                </label>

                {status === "error" && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-400/20 bg-red-400/5 px-3 py-2.5 text-[11.5px] leading-relaxed text-red-200"
                  >
                    {error}{" "}
                    <a href={supportHref} className="font-semibold underline underline-offset-2">
                      Email support
                    </a>
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={close}
                    className="flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-[12.5px] font-semibold text-slate-200 hover:bg-white/[0.08] hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="flex-1 rounded-xl bg-nca-red px-4 py-2.5 text-[12.5px] font-bold text-white transition-colors hover:bg-nca-red-dark disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending…" : "Send report"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
