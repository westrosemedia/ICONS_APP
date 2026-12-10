import type { Metadata } from "next";
import CityFounderPage, { cityMetadata } from "@/components/CityFounderPage";

const title = "Social Media Agency and Brand Photographer in Calgary | West Rose Media";
const description =
  "West Rose Media is a Calgary social media agency and brand photography studio for women founders. Content, strategy and shoots, founded by Stephanie Rose.";

export const metadata: Metadata = cityMetadata(title, description, "/calgary");

export default function CalgaryPage() {
  return <CityFounderPage h1="Calgary's social media agency for women founders." />;
}
