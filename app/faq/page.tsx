import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/defaultShare";

const title = "FAQ | West Rose Media";
const description =
  "Answers about West Rose Media, the social media agency for women founders: ICON, 1:1 coaching, programs, pricing and brand shoots.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { title, description, images: [defaultShareImage] },
  twitter: { card: "summary_large_image", title, description, images: [defaultShareImage.url] },
};

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <section className="section-padding">
        <div className="container-elegant">
          <div className="max-w-3xl">
            <h1 className="text-hero text-black mb-6">Frequently Asked Questions</h1>
            <p className="text-editorial text-gray-700 mb-12">
              This page answers common questions about working with West Rose Media, the ICON Brand Partnership, and one-time editorial shoots for entrepreneurs, consultants, and business owners.
            </p>
          </div>

          <div className="space-y-16">
            <section>
              <h2 className="text-display text-black mb-8">Working Together</h2>
              <div className="space-y-10">
                <div>
                  <h3 className="text-2xl font-semibold text-black mb-3">What does West Rose Media do?</h3>
                  <p className="text-editorial text-gray-700">
                    West Rose Media provides high-end photography, video, and done-for-you content execution for established entrepreneurs and business owners. The focus is on authority, trust, and inbound demand rather than trends or volume posting.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-black mb-3">Who is the ICON Brand Partnership for?</h3>
                  <p className="text-editorial text-gray-700">
                    The ICON Brand Partnership is designed for founders who already have a business and need a strong online presence that reflects their level. Strategy, production, and execution are handled end to end.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-black mb-3">How is this different from hiring a photographer or social media manager?</h3>
                  <p className="text-editorial text-gray-700">
                    West Rose Media combines strategy, photography, video, and publishing into a single system. Clients are not coordinating freelancers or managing content logistics.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-black mb-3">Do clients still have control over their message?</h3>
                  <p className="text-editorial text-gray-700">
                    Yes. Clients stay close to the message and direction while execution is handled professionally.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-black mb-3">How involved does the founder need to be?</h3>
                  <p className="text-editorial text-gray-700">
                    Founders are involved in strategy and approvals, not daily posting or production management.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-display text-black mb-8">One-Time Shoots and Cities</h2>
              <div className="space-y-10">
                <div>
                  <h3 className="text-2xl font-semibold text-black mb-3">Does West Rose Media only work in Calgary?</h3>
                  <p className="text-editorial text-gray-700">
                    West Rose Media is based in Calgary and works regularly with clients in Calgary, Vancouver, and Toronto. Travel to other cities is available depending on schedule.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-black mb-3">How do one-time editorial shoots work?</h3>
                  <p className="text-editorial text-gray-700">
                    One-time shoots provide professional photography and video without an ongoing partnership. Availability depends on location and travel schedule.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-black mb-3">Can founders outside Calgary work with West Rose Media?</h3>
                  <p className="text-editorial text-gray-700">
                    Yes. Clients frequently work from Vancouver and Toronto or schedule shoots during planned travel dates.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-display text-black mb-8">Results and Trust</h2>
              <div className="space-y-10">
                <div>
                  <h3 className="text-2xl font-semibold text-black mb-3">What kind of results do clients typically see?</h3>
                  <p className="text-editorial text-gray-700">
                    Clients often see increased inbound inquiries, stronger brand perception, and higher trust from potential clients and organizations.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-black mb-3">Is this about visibility or revenue?</h3>
                  <p className="text-editorial text-gray-700">
                    Visibility supports trust. Trust supports opportunities, clients, and revenue.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-black mb-3">Can this work for consultants, speakers, and non-profits?</h3>
                  <p className="text-editorial text-gray-700">
                    Yes. Many clients work with institutions, organizations, and non-profits where credibility and professionalism matter.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-display text-black mb-8">Fit and Next Steps</h2>
              <div className="space-y-10">
                <div>
                  <h3 className="text-2xl font-semibold text-black mb-3">Is West Rose Media a good fit for early-stage businesses?</h3>
                  <p className="text-editorial text-gray-700">
                    West Rose Media is best suited for established businesses rather than early-stage startups.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-black mb-3">What if someone is not approved for the ICON Brand Partnership?</h3>
                  <p className="text-editorial text-gray-700">
                    One-time editorial shoots may still be available depending on fit and availability.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-black mb-3">How does the application process work?</h3>
                  <p className="text-editorial text-gray-700">
                    Founders apply through the website. Applications are reviewed to ensure alignment.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-black mb-3">What is the best way to get started?</h3>
                  <p className="text-editorial text-gray-700">
                    The best place to start is applying for the ICON Brand Partnership or reviewing one-time shoot options.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
