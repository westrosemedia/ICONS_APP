import type { MillionClubMember } from "@/data/millionClub";

function filled(value: string): boolean {
  return value.trim().length > 0;
}

export default function Leaderboard({ members }: { members: MillionClubMember[] }) {
  return (
    <ol className="mt-10 border-y-2 border-[#4C1114]">
      {members.map((member, index) => {
        const name = filled(member.name) ? (
          filled(member.reelLink) ? (
            <a
              href={member.reelLink}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-[#E56B45]"
            >
              {member.name}
            </a>
          ) : (
            member.name
          )
        ) : null;

        return (
          <li
            key={member.number}
            className={`grid grid-cols-[4.25rem_minmax(0,1fr)] items-start gap-x-3 border-[#4C1114] px-3 py-5 sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:gap-x-5 sm:px-4 md:grid-cols-[6.5rem_minmax(0,0.9fr)_minmax(0,1.3fr)] md:items-center md:gap-x-6 ${
              index === 0 ? "bg-[#4C1114] text-white" : "bg-[#020405] text-[#F4F4F4]"
            } ${index > 0 ? "border-t" : ""}`}
          >
            <p
              className={`font-[family-name:var(--theme-font-display)] text-[clamp(2.75rem,12vw,4.5rem)] font-medium leading-none tracking-[-0.04em] ${
                index === 0 ? "text-[#E56B45]" : "text-[#E56B45]"
              }`}
            >
              {member.number}
            </p>
            <div className="min-w-0 pt-1 md:pt-0">
              {filled(member.photo) ? (
                <img src={member.photo} alt={member.name} className="mb-3 h-auto w-full max-w-[160px]" />
              ) : null}
              {name ? (
                <h3 className="font-[family-name:var(--theme-font-display)] text-[clamp(1.5rem,5vw,2.25rem)] font-medium leading-[1.05] tracking-[-0.03em] text-inherit">
                  {name}
                </h3>
              ) : null}
              {filled(member.handle) ? (
                <p className={`mt-2 text-[15px] font-light leading-[1.5] ${index === 0 ? "text-white" : "text-[#CCCCCE]"}`}>
                  {member.handle}
                </p>
              ) : null}
              {filled(member.program) ? (
                <p className={`mt-2 text-[12px] font-normal uppercase tracking-[0.16em] ${index === 0 ? "text-white" : "text-[#F4F4F4]"}`}>
                  Program: {member.program}
                </p>
              ) : null}
            </div>
            {filled(member.result) ? (
              <p
                className={`col-start-2 mt-3 text-[16px] font-light leading-[1.45] sm:text-[18px] md:col-start-3 md:mt-0 md:text-right md:text-[20px] ${
                  index === 0 ? "text-white" : "text-[#CCCCCE]"
                }`}
              >
                {member.result}
              </p>
            ) : (
              <span className="hidden md:block" />
            )}
          </li>
        );
      })}
    </ol>
  );
}
