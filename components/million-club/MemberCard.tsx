import type { MillionClubMember, MillionClubUpNext } from "@/data/millionClub";

function filled(value: string): boolean {
  return value.trim().length > 0;
}

export default function MemberCard({
  member,
  label,
}: {
  member: MillionClubMember | (MillionClubUpNext & { number?: number });
  label?: string;
}) {
  const numberLabel =
    label ?? (typeof member.number === "number" ? `No. ${member.number}` : "");
  const name = filled(member.name) ? (
    filled(member.reelLink) ? (
      <a
        href={member.reelLink}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-4 hover:text-[var(--accent-orange)]"
      >
        {member.name}
      </a>
    ) : (
      member.name
    )
  ) : null;

  return (
    <article className="border-t border-[var(--accent-orange)] pt-8">
      {filled(member.photo) ? (
        <img src={member.photo} alt={member.name} className="mb-6 h-auto w-full max-w-[280px]" />
      ) : null}
      {numberLabel ? (
        <p className="text-[13px] font-normal uppercase tracking-[0.25em] text-[var(--accent-orange)]">
          {numberLabel}
        </p>
      ) : null}
      {name ? (
        <h3 className="mt-3 font-[family-name:var(--theme-font-display)] text-[clamp(1.75rem,3.8vw,48px)] font-medium leading-[1.05] tracking-[-0.03em] text-[#F4F4F4]">
          {name}
        </h3>
      ) : null}
      {filled(member.handle) ? (
        <p className="mt-3 text-[16px] font-light leading-[1.6] text-[#CCCCCE]">{member.handle}</p>
      ) : null}
      {filled(member.result) ? (
        <p className="mt-4 max-w-[680px] text-[20px] font-light leading-[1.6] text-[#CCCCCE] md:text-[22px]">
          {member.result}
        </p>
      ) : null}
      {filled(member.program) ? (
        <p className="mt-3 text-[13px] font-normal uppercase tracking-[0.2em] text-[#F4F4F4]">
          Program: {member.program}
        </p>
      ) : null}
    </article>
  );
}
