/** Central colour and type tokens. Swap these when the new brand arrives. */

export const theme = {
  bg: "var(--theme-bg)",
  text: "var(--theme-text)",
  textStrong: "var(--theme-text-strong)",
  ink: "var(--theme-ink)",
  paper: "var(--theme-paper)",
  display: "var(--theme-font-display)",
  sans: "var(--theme-font-sans)",
} as const;

export const eyebrowClass =
  "mb-4 text-[13px] font-normal uppercase tracking-[0.25em] text-[var(--theme-text)]";

export const headlineClass =
  "font-[family-name:var(--theme-font-display)] text-[length:var(--theme-headline)] leading-none tracking-[-0.015em] text-[#F4F4F4]";

export const bodyClass =
  "mx-auto max-w-[680px] text-center text-[20px] font-light leading-[1.6] text-[var(--theme-text)]";

export const pillClass =
  "inline-flex items-center justify-center rounded-full border border-[#F4F4F4] bg-transparent px-10 py-[18px] text-center text-[13px] uppercase tracking-[0.2em] text-[#F4F4F4]";

export const solidClass =
  "inline-flex items-center justify-center rounded-lg bg-[#141414] px-8 py-5 text-center text-[13px] uppercase tracking-[0.15em] text-[#f4f1eb]";

export const statNumberClass =
  "font-[family-name:var(--theme-font-display)] text-[72px] leading-none text-[#F4F4F4]";

export const statLabelClass =
  "mt-3 text-[13px] uppercase tracking-[0.2em] text-[var(--theme-text)]";
