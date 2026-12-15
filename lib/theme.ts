/** Central colour and type tokens. */

export const accentOrange = "#E56B45";
export const accentMaroon = "#4C1114";

export const theme = {
  bg: "var(--theme-bg)",
  text: "var(--theme-text)",
  textStrong: "var(--theme-text-strong)",
  ink: "var(--theme-ink)",
  paper: "var(--theme-paper)",
  display: "var(--theme-font-display)",
  sans: "var(--theme-font-sans)",
  accentOrange: "var(--accent-orange)",
  accentMaroon: "var(--accent-maroon)",
} as const;

export const eyebrowClass =
  "is-eyebrow mb-4 text-[13px] font-normal uppercase tracking-[0.25em] text-[var(--accent-orange)]";

export const headlineClass =
  "font-[family-name:var(--theme-font-display)] font-medium leading-none tracking-[-0.03em] text-[#F4F4F4]";

export const bodyClass =
  "mx-auto max-w-[680px] text-center text-[22px] font-normal leading-[1.6] tracking-[-0.02em] text-[var(--theme-text)] md:text-[24px]";

export const pillClass =
  "is-outline inline-flex items-center justify-center rounded-full border border-[var(--accent-orange)] bg-transparent px-10 py-[18px] text-center text-[13px] font-normal uppercase tracking-[0.2em] text-[#F4F4F4] hover:text-[var(--accent-orange)]";

export const solidClass =
  "inline-flex items-center justify-center rounded-lg bg-[#141414] px-8 py-5 text-center text-[13px] font-normal uppercase tracking-[0.15em] text-[#FFFFFF]";

export const statNumberClass =
  "font-[family-name:var(--theme-font-display)] text-[72px] font-medium leading-none tracking-[-0.03em] text-[var(--accent-orange)]";

export const statLabelClass =
  "mt-3 text-[18px] font-normal uppercase tracking-[0.2em] text-[var(--theme-text)] md:text-[20px]";
