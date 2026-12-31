import type { MillionClubMember, MillionClubUpNext } from "@/data/millionClub";
import { CADENCE_IMAGES } from "@/lib/cadence";
import { formatClubCount } from "@/lib/millionClub";

function filled(value: string): boolean {
  return value.trim().length > 0;
}

function Name({
  name,
  reelLink,
  bold,
}: {
  name: string;
  reelLink: string;
  bold: boolean;
}) {
  if (!filled(name)) return null;
  const className = `font-[family-name:var(--theme-font-display)] text-[clamp(1.35rem,4.6vw,2rem)] leading-[1.05] tracking-[-0.03em] text-inherit ${
    bold ? "font-bold" : "font-medium"
  }`;
  if (filled(reelLink)) {
    return (
      <a href={reelLink} target="_blank" rel="noopener noreferrer" className={`${className} underline underline-offset-4 hover:text-[#E56B45]`}>
        {name}
      </a>
    );
  }
  return <h3 className={className}>{name}</h3>;
}

function StandingRow({
  spot,
  name,
  reelLink,
  handle,
  program,
  result,
  photo,
  bold,
  tone,
  note,
}: {
  spot: string;
  name: string;
  reelLink: string;
  handle: string;
  program: string;
  result: string;
  photo: string;
  bold: boolean;
  tone: "lead" | "member" | "open" | "upcoming";
  note?: string;
}) {
  const row =
    tone === "lead"
      ? "bg-[#4C1114] text-white"
      : tone === "upcoming"
        ? "bg-[#1a0c0d] text-[#F4F4F4]"
        : "bg-[#020405] text-[#F4F4F4]";
  const bar = tone === "lead" || tone === "upcoming" ? "bg-[#E56B45]" : "bg-[#4C1114]";

  return (
    <li className={`grid grid-cols-[3.25rem_minmax(0,1fr)] items-stretch border-t border-[#4C1114] sm:grid-cols-[4.5rem_minmax(0,1fr)] md:grid-cols-[4.5rem_minmax(0,0.95fr)_minmax(0,1.15fr)] ${row}`}>
      <div className="flex">
        <span className={`w-1.5 shrink-0 ${bar}`} aria-hidden="true" />
        <p className="flex flex-1 items-center justify-center font-[family-name:var(--theme-font-display)] text-[clamp(1.6rem,6vw,2.4rem)] font-bold leading-none tracking-[-0.04em] text-[#E56B45]">
          {spot}
        </p>
      </div>
      <div className="min-w-0 px-3 py-4 sm:px-4">
        {filled(photo) ? <img src={photo} alt={name} className="mb-3 h-auto w-full max-w-[140px]" /> : null}
        {note ? (
          <p className="mb-1 text-[11px] font-normal uppercase tracking-[0.18em] text-[#E56B45]">{note}</p>
        ) : null}
        <Name name={name} reelLink={reelLink} bold={bold} />
        {filled(handle) ? <p className="mt-2 text-[15px] font-light leading-[1.5] text-[#CCCCCE]">{handle}</p> : null}
        {filled(program) ? (
          <p className="mt-2 text-[12px] font-normal uppercase tracking-[0.16em] text-[#F4F4F4]">Program: {program}</p>
        ) : null}
        {filled(result) ? (
          <p className="mt-2 text-[16px] font-light leading-[1.45] text-[#CCCCCE] md:hidden">{result}</p>
        ) : null}
      </div>
      <div className="hidden items-center justify-end px-4 py-4 text-right md:flex">
        {filled(result) ? <p className="text-[18px] font-light leading-[1.45] text-[#F4F4F4]">{result}</p> : null}
      </div>
    </li>
  );
}

export default function Leaderboard({
  members,
  upNext,
  showUpNext,
  count,
  goal,
}: {
  members: MillionClubMember[];
  upNext: MillionClubUpNext[];
  showUpNext: boolean;
  count: number;
  goal: number;
}) {
  const progress = goal > 0 ? Math.min(100, (count / goal) * 100) : 0;
  const nextSpot = members.reduce((max, member) => Math.max(max, member.number), 0);

  return (
    <div className="mt-10 overflow-hidden border-2 border-[#4C1114] bg-[#020405]">
      <div className="hidden grid-cols-[4.5rem_minmax(0,0.95fr)_minmax(0,1.15fr)] border-b border-[#4C1114] bg-[#4C1114] px-0 py-3 text-[11px] font-normal uppercase tracking-[0.18em] text-white md:grid">
        <p className="pl-4">No.</p>
        <p className="px-4">Name</p>
        <p className="px-4 text-right">Result</p>
      </div>

      <ol>
        {members.map((member, index) => (
          <StandingRow
            key={member.number}
            spot={String(member.number)}
            name={member.name}
            reelLink={member.reelLink}
            handle={member.handle}
            program={member.program}
            result={member.result}
            photo={member.photo}
            bold={filled(member.result)}
            tone={index === 0 ? "lead" : filled(member.result) ? "member" : "open"}
          />
        ))}
        {showUpNext
          ? upNext.map((person, index) => (
              <StandingRow
                key={person.name}
                spot={String(nextSpot + index + 1)}
                name={person.name}
                reelLink={person.reelLink}
                handle={person.handle}
                program={person.program}
                result={person.result}
                photo={person.photo}
                bold={false}
                tone="upcoming"
                note="Up Next"
              />
            ))
          : null}
      </ol>

      <div className="border-t-2 border-[#4C1114] bg-[#4C1114] px-4 py-8 sm:px-6">
        <p className="font-[family-name:var(--theme-font-display)] text-[clamp(2.4rem,8vw,4.5rem)] font-bold leading-none tracking-[-0.04em] text-white">
          {formatClubCount(count)} of {formatClubCount(goal)}
        </p>
        <div
          className="mt-5 h-3 w-full bg-[#020405]"
          role="meter"
          aria-valuemin={0}
          aria-valuemax={goal}
          aria-valuenow={count}
          aria-label={`${formatClubCount(count)} of ${formatClubCount(goal)}`}
        >
          <div className="h-full bg-[#E56B45]" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="flex flex-col items-center gap-3 border-t border-[#4C1114] bg-[#020405] px-4 py-6">
        <p className="text-[11px] font-normal uppercase tracking-[0.22em] text-[#CCCCCE]">Presented by</p>
        <a href="/cadence" className="block w-[160px] sm:w-[190px]">
          <img src={CADENCE_IMAGES.logoLight} alt="Cadence" className="h-auto w-full" />
        </a>
      </div>
    </div>
  );
}
