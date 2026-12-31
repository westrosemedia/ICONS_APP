import { CADENCE_STARTING_MONTHLY_USD } from "@/lib/cadence";
import { copy } from "@/lib/hotAndViral";

/**
 * Prices already published on the offer pages.
 * Hot & Viral: the monthly line in the closing offer, "$250 CAD/month."
 * Hot & Rich: the pricing section, "$6,000 CAD for four months."
 * Cadence: the sales page line "Plans from $29 USD/month."
 * Guarantee: the investment line on /guarantee, "$5,000 CAD/month + GST".
 * Wildly Wealthy Woman LIVE has no price on this site.
 */
const hotAndViralMonthly = copy.close.offer.find((line) =>
  line.text.startsWith(`${copy.pricing.monthly.amount} `),
);

if (!hotAndViralMonthly) {
  throw new Error("Hot & Viral monthly price is missing from the page copy");
}

export const HOT_AND_VIRAL_PRICE = hotAndViralMonthly.text.replace(/\.$/, "");

export const HOT_AND_RICH_PRICE = "$6,000 CAD for four months";

export const CADENCE_PRICE = `From $${CADENCE_STARTING_MONTHLY_USD} USD/month`;

export const GUARANTEE_PRICE = "$5,000 CAD/month + GST";

export const WILDLY_WEALTHY_LIVE_URL = "https://www.jackiemcdonald.ca/wildly-wealthy-woman-live";

export type ProgramOffer = {
  name: string;
  line: string;
  price: string | null;
  button: string;
  href: string;
  external: boolean;
};

export const programOffers: readonly ProgramOffer[] = [
  {
    name: "Guarantee",
    line: "One Instagram Reel or TikTok video that reaches 1 million views. Or 1 million combined views across Instagram and TikTok in seven days.",
    price: GUARANTEE_PRICE,
    button: "Apply for the Guarantee",
    href: "/guarantee",
    external: false,
  },
  {
    name: "Hot & Viral",
    line: "Our group program for founders who want their content seen by millions.",
    price: HOT_AND_VIRAL_PRICE,
    button: "Join Hot & Viral",
    href: "/hot-and-viral",
    external: false,
  },
  {
    name: "Hot & Rich Mastermind",
    line: "Four months of strategy, accountability and growth with Stephanie.",
    price: HOT_AND_RICH_PRICE,
    button: "Join the Mastermind",
    href: "/hot-and-rich",
    external: false,
  },
  {
    name: "1:1 Coaching",
    line: "Stephanie's strategy, applied to your account and your next launch.",
    price: null,
    button: "Book 1:1 Coaching",
    href: "/coaching",
    external: false,
  },
  {
    name: "Cadence",
    line: "Our social media scheduling app. Plan, post and manage every account in one place.",
    price: CADENCE_PRICE,
    button: "Start Cadence",
    href: "/cadence",
    external: false,
  },
  {
    name: "Wildly Wealthy Woman LIVE",
    line: "March 4 to 6, 2027. Fairmont Banff Springs.",
    price: null,
    button: "Get your tickets",
    href: WILDLY_WEALTHY_LIVE_URL,
    external: true,
  },
];
