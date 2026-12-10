import type { Metadata } from "next";
import CityFounderPage, { cityMetadata } from "@/components/CityFounderPage";

const title = "Social Media Agency and Brand Photographer for Vancouver Founders | West Rose Media";
const description =
  "West Rose Media runs social media and brand photography for women founders in Vancouver, with regular shoot dates in the city. Founded by Stephanie Rose.";

export const metadata: Metadata = cityMetadata(title, description, "/vancouver");

export default function VancouverPage() {
  return <CityFounderPage h1="Social media and brand photography for Vancouver founders." />;
}
