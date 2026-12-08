/**
 * Identity used on the About page, Press page, and Person / Organization schema.
 * The name, headshot, and social URLs are the ones already published on the site.
 */

export const FOUNDER_NAME = "Stephanie Rose";

export const FOUNDER_ONE_LINE =
  "Founder of West Rose Media. I help women make more money so they never get trapped.";

export const FOUNDER_JOB_TITLE = "Founder, West Rose Media";

export const SITE_URL = "https://westrosemedia.com";

export const FOUNDER_ID = `${SITE_URL}/#stephanie-rose`;

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/** Main headshot already used for Open Graph and the About page. Adult only. */
export const HEADSHOT_URL =
  "https://firebasestorage.googleapis.com/v0/b/iconsapp-fa44c.firebasestorage.app/o/Selects_040.jpg?alt=media&token=74762637-c9c9-4191-8e9b-359b293c0cc7";

/** Same photo, saved for a same-origin press download. */
export const HEADSHOT_DOWNLOAD_PATH = "/press/stephanie-rose-headshot.jpg";

export const HOT_AND_VIRAL_URL = "https://westrosemedia.com/hot-and-viral";

/**
 * Social profiles already linked on the site:
 * footer Follow links, the About sameAs list (including Spotify),
 * and the personal Instagram on the Hot & Viral page.
 */
export const SOCIAL_PROFILES = [
  { name: "Instagram", href: "https://www.instagram.com/westrosemedia/" },
  {
    name: "Instagram (@stephanie.the.rose)",
    href: "https://www.instagram.com/stephanie.the.rose/",
  },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/stephanie-rose-7b007a22b/" },
  { name: "TikTok", href: "https://tiktok.com/@westrosemedia" },
  { name: "YouTube", href: "https://www.youtube.com/@westrosemedia" },
  {
    name: "Spotify",
    href: "https://open.spotify.com/show/4jQBGWzfyyYizEThs3BAeR?si=cc9eaa447dd7486a",
  },
] as const;

export const SOCIAL_PROFILE_URLS = SOCIAL_PROFILES.map((profile) => profile.href);

const followAnswer = SOCIAL_PROFILES.map((profile) => `${profile.name}: ${profile.href}`).join("\n");

export const aboutFaqItems = [
  {
    question: `Who is ${FOUNDER_NAME}?`,
    answer:
      "I'm the founder of West Rose Media. I help women grow on social media and make more money so they never get trapped.",
  },
  {
    question: "What is your story?",
    answer:
      "I was raised in a religious community where the only path was to be a stay-at-home wife and mother. After seven years of being pregnant or breastfeeding, I left with almost no income, came out as gay, and built my business to multi six figures.",
  },
  {
    question: "What does West Rose Media do?",
    answer:
      "West Rose Media offers social media management, brand photography, and Hot & Viral, my program that teaches women to grow and sell through social media.",
  },
  {
    question: "How can I work with you?",
    answer: `The best place to start is Hot & Viral: ${HOT_AND_VIRAL_URL}`,
  },
  {
    question: "Where can I follow you?",
    answer: followAnswer,
  },
] as const;

export const MEDIA_BIO =
  "Stephanie Rose is the founder of West Rose Media. She helps women make more money so they never get trapped. Raised in a religious community, she left with almost no income, came out, and built her business to multi six figures by sharing her story honestly.";

/** Visible placeholders until the Yahoo feature details are supplied. */
export const YAHOO_FEATURE = {
  headline: "[Placeholder] Yahoo article headline",
  quote: "[Placeholder] Short quote from the Yahoo article",
  linkLabel: "[Placeholder] Link to the Yahoo article",
  href: "#yahoo-article-link",
} as const;

if (FOUNDER_ONE_LINE.length > 160) {
  throw new Error(`Founder description is ${FOUNDER_ONE_LINE.length} characters`);
}

export function founderPersonJsonLd() {
  return {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: FOUNDER_NAME,
    jobTitle: FOUNDER_JOB_TITLE,
    url: SITE_URL,
    image: HEADSHOT_URL,
    description: FOUNDER_ONE_LINE,
    sameAs: SOCIAL_PROFILE_URLS,
    worksFor: { "@id": ORGANIZATION_ID },
  };
}

export function organizationJsonLd() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "West Rose Media",
    url: SITE_URL,
    founder: { "@id": FOUNDER_ID },
  };
}

export function aboutFaqJsonLd() {
  return {
    "@type": "FAQPage",
    mainEntity: aboutFaqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
