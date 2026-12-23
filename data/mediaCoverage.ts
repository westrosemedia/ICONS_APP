export type MediaCoverageItem = {
  outlet: string;
  date: string;
  title: string;
  preview: string;
  href: string;
  image: string;
  imageAlt: string;
};

/** Newest pieces go at the end, so later coverage appears below the earlier stories. */
export const mediaCoverage: MediaCoverageItem[] = [
  {
    outlet: "Yahoo",
    date: "December 22, 2026",
    title:
      "These women were once trad wives. Now they’re telling Gen Z the truth about the 'soft life.'",
    preview:
      "Former trad wives are using social media to warn Gen Z about the financial vulnerability behind the “soft life.” Stephanie Rose is one of the women interviewed, and she talks about leaving that life and building a business of her own.",
    href: "https://www.yahoo.com/lifestyle/family-relationships/article/these-women-were-once-trad-wives-now-theyre-telling-gen-z-the-truth-about-the-soft-life-201938530.html",
    image: "/media-coverage/yahoo-trad-wives.webp",
    imageAlt:
      "Yahoo photo illustration of former trad wives sharing their stories on TikTok and Instagram",
  },
];
