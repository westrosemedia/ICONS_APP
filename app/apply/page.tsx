import SproutStudioLeadForm from "@/components/SproutStudioLeadForm";
import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/defaultShare";

const title = "Apply | West Rose Media";
const description =
  "Apply for the ICON Brand Partnership. Our team runs your social media, photo and video so you get your time back.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { title, description, images: [defaultShareImage] },
  twitter: { card: "summary_large_image", title, description, images: [defaultShareImage.url] },
};

export default function ApplyPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <section className="section-padding">
        <div className="container-elegant max-w-3xl">
          <img src="/brand/monogram-white.svg" alt="" className="mx-auto mb-10 h-10 w-auto" />
          <SproutStudioLeadForm leadFormId="1860679" className="w-full flex justify-center" />
        </div>
      </section>
    </main>
  );
}
