import Link from "next/link";
import { programOffers, type ProgramOffer } from "@/lib/programOffers";

const buttonClass =
  "mt-6 inline-flex w-fit items-center justify-center bg-[#F4F4F4] text-[#020405] hover:bg-[#CCCCCE]";

function OfferLink({ offer, className }: { offer: ProgramOffer; className: string }) {
  if (offer.external) {
    return (
      <a href={offer.href} target="_blank" rel="noopener noreferrer" className={className}>
        {offer.button}
      </a>
    );
  }

  return (
    <Link href={offer.href} className={className}>
      {offer.button}
    </Link>
  );
}

export default function ProgramCards({
  size,
  buttonTone,
}: {
  size: "page" | "strip";
  buttonTone?: "maroon";
}) {
  const compact = size === "strip";
  const offerButtonClass =
    buttonTone === "maroon" ? buttonClass.replace("text-[#020405]", "text-[#4C1114]") : buttonClass;

  return (
    <ul className={`grid grid-cols-1 gap-4 md:grid-cols-2 ${compact ? "md:gap-4" : "md:gap-6"}`}>
      {programOffers.map((offer) => (
        <li key={offer.name} className="flex">
          <article
            className={`flex w-full flex-col border border-[#CCCCCE]/20 bg-[#111315] ${
              compact ? "p-5" : "p-8"
            }`}
          >
            <h2
              className={`font-[family-name:var(--font-wrm-display)] leading-none tracking-[-0.03em] text-[#F4F4F4] ${
                compact ? "text-2xl" : "text-[2rem]"
              }`}
            >
              {offer.name}
            </h2>
            <p className={`leading-relaxed text-[#CCCCCE] ${compact ? "mt-3 text-sm" : "mt-4 text-base"}`}>
              {offer.line}
            </p>
            {offer.price ? (
              <p
                className={`font-[family-name:var(--font-wrm-display)] tracking-[-0.03em] text-[#F4F4F4] ${
                  compact ? "mt-4 text-xl" : "mt-6 text-2xl"
                }`}
              >
                {offer.price}
              </p>
            ) : null}
            <OfferLink
              offer={offer}
              className={`${offerButtonClass} ${compact ? "px-4 py-2.5 text-sm" : "px-5 py-3 text-base"}`}
            />
          </article>
        </li>
      ))}
    </ul>
  );
}
