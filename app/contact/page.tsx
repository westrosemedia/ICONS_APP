import type { Metadata } from "next";
import SproutStudioLeadForm from "@/components/SproutStudioLeadForm";

export const metadata: Metadata = {
  title: "Contact | West Rose Media",
  description: "Contact West Rose Media.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-[#020405] text-[#CCCCCE]">
      <div className="mx-auto grid w-full max-w-[1440px] gap-16 px-6 py-16 lg:grid-cols-2 lg:px-14">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em]">Contact</p>
          <h1 className="mt-4 font-[family-name:var(--font-wrm-display)] text-[clamp(3rem,6vw,5rem)] leading-[0.95] text-[#F4F4F4]">
            Contact
          </h1>
          <p className="mt-8">
            <a href="mailto:admin@westrosemedia.com" className="border-b border-[#CCCCCE]/40 text-[#F4F4F4]">
              admin@westrosemedia.com
            </a>
          </p>
          <a
            href="/apply"
            className="mt-10 inline-flex bg-[#F4F4F4] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#020405]"
          >
            Apply for ICON
          </a>
        </div>
        <div>
          <h2 className="font-[family-name:var(--font-wrm-display)] text-4xl text-[#F4F4F4]">ICON application</h2>
          <div className="mt-8 bg-[#F4F4F4] p-4 text-[#020405] sm:p-8">
            <SproutStudioLeadForm leadFormId="1860679" className="flex w-full justify-center" />
          </div>
        </div>
      </div>
    </div>
  );
}
