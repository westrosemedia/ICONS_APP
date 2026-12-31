import { TERMS_URL, filledUrl } from "@/lib/millionClub";
import GuaranteeLeadForm from "@/components/million-club/GuaranteeLeadForm";

export default function GuaranteeActions({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const showTerms = filledUrl(TERMS_URL);

  const linkClass =
    tone === "light"
      ? "text-[16px] font-light leading-[1.6] text-[#141414] underline underline-offset-4 hover:text-[var(--accent-maroon)]"
      : "text-[16px] font-light leading-[1.6] text-[#CCCCCE] underline underline-offset-4 hover:text-[#F4F4F4]";

  return (
    <div className="mt-8 flex flex-col items-start gap-4">
      <GuaranteeLeadForm />
      {showTerms ? (
        <a href={TERMS_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
          See the terms
        </a>
      ) : null}
    </div>
  );
}
