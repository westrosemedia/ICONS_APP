import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/defaultShare";
import SocialMediaLinks from "@/components/SocialMediaLinks";
import SproutStudioLeadForm from "@/components/SproutStudioLeadForm";

const title = "Contact | West Rose Media";
const description = "Contact West Rose Media.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, images: [defaultShareImage] },
  twitter: { card: "summary_large_image", title, description, images: [defaultShareImage.url] },
};

export default function ContactPage() {
  return (
    <div className="bg-[#020405] text-[#CCCCCE]">
      <div className="grid min-h-[80vh] w-full grid-cols-1 md:grid-cols-2">
        <div className="flex items-center px-6 py-[120px] md:px-16">
          <div className="mx-auto w-full max-w-[680px] text-center">
          <p className="text-[13px] uppercase tracking-[0.25em]">Contact</p>
          <h1 className="mt-4 font-[family-name:var(--theme-font-display)] text-[length:var(--theme-headline)] leading-none tracking-[-0.015em] text-[#F4F4F4]">
            Contact
          </h1>
          <p className="mt-8">
            <a href="mailto:admin@westrosemedia.com" className="border-b border-[#CCCCCE]/40 text-[#F4F4F4]">
              admin@westrosemedia.com
            </a>
          </p>
          <div className="mt-8">
            <SocialMediaLinks variant="contact" />
          </div>
          <a
            href="/apply"
            className="mt-10 inline-flex rounded-full border border-[#F4F4F4] px-10 py-[18px] text-[13px] uppercase tracking-[0.2em] text-[#F4F4F4]"
          >
            Apply for ICON
          </a>
          </div>
        </div>
        <div className="flex items-center bg-[#111315] px-6 py-[120px] md:px-16">
          <div className="w-full">
          <h2 className="text-center font-[family-name:var(--theme-font-display)] text-5xl text-[#F4F4F4]">ICON application</h2>
          <div className="mt-8 bg-[#F4F4F4] p-4 text-[#020405] sm:p-8">
            <SproutStudioLeadForm leadFormId="1860679" className="flex w-full justify-center" />
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}
