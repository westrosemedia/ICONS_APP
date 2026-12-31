import { APPLY_URL, TERMS_URL, filledUrl } from "@/lib/millionClub";

export default function GuaranteeActions({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const showApply = filledUrl(APPLY_URL);
  const showTerms = filledUrl(TERMS_URL);

  if (!showApply && !showTerms) return null;

  const buttonClass =
    tone === "light"
      ? "inline-flex items-center justify-center rounded-full border border-[var(--accent-maroon)] px-10 py-[18px] text-center text-[13px] font-normal uppercase tracking-[0.2em] text-[#141414] hover:text-[var(--accent-maroon)]"
      : "inline-flex items-center justify-center rounded-full border border-[var(--accent-orange)] px-10 py-[18px] text-center text-[13px] font-normal uppercase tracking-[0.2em] text-[#F4F4F4] hover:text-[var(--accent-orange)]";

  const linkClass =
    tone === "light"
      ? "text-[16px] font-light leading-[1.6] text-[#141414] underline underline-offset-4 hover:text-[var(--accent-maroon)]"
      : "text-[16px] font-light leading-[1.6] text-[#CCCCCE] underline underline-offset-4 hover:text-[#F4F4F4]";

  return (
    <div className="mt-8 flex flex-col items-start gap-4">
      {showApply ? (
        <a href={APPLY_URL} target="_blank" rel="noopener noreferrer" className={buttonClass}>
          Apply for the Guarantee
        </a>
      ) : null}
      {showTerms ? (
        <a href={TERMS_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
          See the terms
        </a>
      ) : null}
    </div>
  );
}
