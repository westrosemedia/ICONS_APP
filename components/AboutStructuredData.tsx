import { aboutFaqJsonLd, founderPersonJsonLd, organizationJsonLd } from "@/lib/founderProfile";

export default function AboutStructuredData() {
  return null;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://westrosemedia.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "About",
            item: "https://westrosemedia.com/about",
          },
        ],
      },
      {
        "@type": "ProfilePage",
        url: "https://westrosemedia.com/about",
        mainEntity: { "@id": "https://westrosemedia.com/#stephanie-rose" },
      },
      founderPersonJsonLd(),
      organizationJsonLd(),
      aboutFaqJsonLd(),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph),
      }}
    />
  );
}
