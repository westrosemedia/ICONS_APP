import SproutStudioLeadForm from "@/components/SproutStudioLeadForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Apply | West Rose Media" },
};

export default function ApplyPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <section className="section-padding">
        <div className="container-elegant max-w-3xl">
          <SproutStudioLeadForm leadFormId="1860679" className="w-full flex justify-center" />
        </div>
      </section>
    </main>
  );
}
