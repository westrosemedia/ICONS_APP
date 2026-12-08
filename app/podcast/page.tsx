import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import Parser from "rss-parser";
import PodcastStructuredData from "@/components/PodcastStructuredData";

const RSS_FEED_URL = "https://api.riverside.fm/hosting/yYZmLPja.rss";

export const revalidate = 3600; // Revalidate every hour so new episodes appear

const FALLBACK_LINK = "https://podcasters.spotify.com/pod/show/westrosemedia";

const fallbackEpisodes = [
  { number: 10, title: "Hot and Rich in 2026", date: "March 20, 2026", url: FALLBACK_LINK },
  { number: 9, title: "Human Design and Marketing with Eden Carpenter.", date: "March 5, 2026", url: FALLBACK_LINK },
  { number: 8, title: "Why Most People Never Reach the Next Level", date: "January 8, 2026", url: FALLBACK_LINK },
  { number: 7, title: "The TEDx Mindset: How Small Habits Create Massive Success", date: "December 15, 2025", url: FALLBACK_LINK },
  { number: 6, title: "Build the Presence That Pays You: Authentic Branding and the Mastermind Advantage", date: "December 15, 2025", url: FALLBACK_LINK },
];

async function getEpisodesFromRss(): Promise<{ number: number; title: string; date: string; url: string }[]> {
  try {
    const parser = new Parser();
    const feed = await parser.parseURL(RSS_FEED_URL);
    if (!feed?.items?.length) return fallbackEpisodes;

    return feed.items.slice(0, 20).map((item, index) => {
      const pubDate = item.pubDate ? new Date(item.pubDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : "Unknown date";
      const link = item.link || item.enclosure?.url || FALLBACK_LINK;
      const episodeNum = item.itunes?.episode ? Number(item.itunes.episode) : feed.items!.length - index;
      return {
        number: episodeNum,
        title: item.title || "Untitled Episode",
        date: pubDate,
        url: link,
      };
    });
  } catch {
    return fallbackEpisodes;
  }
}

export const metadata: Metadata = {
  title: "ICONS by West Rose Media | Podcast for Entrepreneurs | Business & Branding",
  description: "ICONS is a podcast for women in business who are ready to elevate their brand, grow their income, and become unforgettable online. Hosted by Stephanie Rose, founder of West Rose Media. Learn real strategies for building a powerful personal brand that attracts high-paying clients, builds authority, and turns visibility into profit.",
  keywords: "ICONS podcast, business podcast, branding podcast, entrepreneur podcast, West Rose Media podcast, personal branding, business coaching, social media strategy, brand strategy, entrepreneur advice, business growth podcast, female entrepreneur podcast, Calgary business podcast, Canadian entrepreneur podcast",
  authors: [{ name: "Stephanie Rose", url: "https://westrosemedia.com" }],
  creator: "Stephanie Rose",
  publisher: "West Rose Media",
  metadataBase: new URL('https://westrosemedia.com'),
  alternates: {
    canonical: '/podcast',
  },
  openGraph: {
    title: "ICONS by West Rose Media | Podcast for Entrepreneurs",
    description: "Icons is the podcast where bold entrepreneurs learn to look like money, lead with power, and turn their brand into influence that pays. Hosted by Stephanie Rose.",
    url: 'https://westrosemedia.com/podcast',
    siteName: 'West Rose Media',
    type: "website",
    locale: "en_CA",
    images: [
      {
        url: 'https://firebasestorage.googleapis.com/v0/b/iconsapp-fa44c.firebasestorage.app/o/KR_SR_080.jpg?alt=media&token=d485b703-9e16-48e0-baeb-09c3e7dc0f35',
        width: 1200,
        height: 630,
        alt: 'ICONS by West Rose Media Podcast',
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ICONS by West Rose Media | Podcast for Entrepreneurs",
    description: "Icons is the podcast where bold entrepreneurs learn to look like money, lead with power, and turn their brand into influence that pays.",
    creator: '@westrosemedia',
    images: ['https://firebasestorage.googleapis.com/v0/b/iconsapp-fa44c.firebasestorage.app/o/KR_SR_080.jpg?alt=media&token=d485b703-9e16-48e0-baeb-09c3e7dc0f35'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default async function PodcastPage() {
  const episodes = await getEpisodesFromRss();
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Image */}
      <section className="relative min-h-[60vh] w-full flex items-center justify-center overflow-hidden">
        <Image
          src="https://firebasestorage.googleapis.com/v0/b/iconsapp-fa44c.firebasestorage.app/o/KR_SR_080.jpg?alt=media&token=d485b703-9e16-48e0-baeb-09c3e7dc0f35"
          alt="ICONS by West Rose Media Podcast"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            ICONS by West Rose Media
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
            Where bold entrepreneurs learn to look like money, lead with power, and turn their brand into influence that pays.
          </p>
        </div>
      </section>

      <img
        src="/about/pair.jpg"
        alt="Stephanie Rose and another woman against a black backdrop"
        className="mx-auto aspect-[2/3] w-full max-w-md object-cover object-center"
      />

      {/* Latest Episode Player */}
      <section className="section-padding border-b border-gray-200">
        <div className="container-elegant">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Latest Episode</h2>
            <div className="w-full mb-8 rounded-xl overflow-hidden shadow-sm" style={{ height: "232px" }}>
              <iframe
                style={{ width: "100%", height: "232px", border: "none" }}
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                src="https://open.spotify.com/embed/show/4jQBGWzfyyYizEThs3BAeR?utm_source=generator"
                title="ICONS by West Rose Media Podcast Player"
              />
            </div>
            
            {/* Listen on Platforms */}
            <div className="text-center">
              <h3 className="text-xl md:text-2xl font-bold mb-6">Listen on</h3>
              <div className="flex flex-wrap justify-center items-center gap-6">
                <a
                  href="https://open.spotify.com/show/4jQBGWzfyyYizEThs3BAeR?si=cc9eaa447dd7486a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-700 hover:text-black transition-colors"
                >
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.84-.179-.84-.66 0-.419.34-.66.719-.48 4.56 1.021 8.52 1.561 11.64 3.48.42.18.479.659.24 1.021zm1.44-3.3c-.3.42-.84.6-1.26.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.359.18.54.78.24 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.42 1.56-.299.421-1.02.599-1.559.3z"/>
                  </svg>
                  <span className="font-medium">Spotify</span>
                </a>
                <a
                  href="https://podcasts.apple.com/us/podcast/icons-by-west-rose-media/id1852912777"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-700 hover:text-black transition-colors"
                >
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.05 3.54c-.59-.59-1.54-.59-2.12 0L12 6.47 9.07 3.54c-.59-.59-1.54-.59-2.12 0L3.54 7.95c-.59.59-.59 1.54 0 2.12L6.47 13l-2.93 2.93c-.59.59-.59 1.54 0 2.12l3.41 3.41c.59.59 1.54.59 2.12 0L12 19.53l2.93 2.93c.59.59 1.54.59 2.12 0l3.41-3.41c.59-.59.59-1.54 0-2.12L17.53 13l2.93-2.93c.59-.59.59-1.54 0-2.12L17.05 3.54z"/>
                  </svg>
                  <span className="font-medium">Apple Podcasts</span>
                </a>
                <a
                  href="https://api.riverside.fm/hosting/yYZmLPja.rss"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-700 hover:text-black transition-colors"
                >
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="6.18" cy="17.82" r="2.18"/>
                    <path d="M4 4.44v2.83c7.03 0 12.73 5.7 12.73 12.73h2.83c0-8.59-6.97-15.56-15.56-15.56zm0 5.66v2.83c3.9 0 7.07 3.17 7.07 7.07h2.83c0-5.47-4.43-9.9-9.9-9.9z"/>
                  </svg>
                  <span className="font-medium">RSS Feed</span>
                </a>
              </div>
            </div>
            
            {/* Share Podcast */}
            <div className="mt-12 text-center">
              <h3 className="text-xl md:text-2xl font-bold mb-6">Share the Podcast</h3>
              <div className="flex flex-wrap justify-center items-center gap-4">
                <a
                  href="https://www.facebook.com/sharer/sharer.php?u=https://westrosemedia.com/podcast"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors border border-gray-300"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  <span className="font-medium">Share on Facebook</span>
                </a>
                <a
                  href="https://twitter.com/intent/tweet?url=https://westrosemedia.com/podcast&text=Check%20out%20ICONS%20by%20West%20Rose%20Media%20Podcast"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors border border-gray-300"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                  <span className="font-medium">Share on Twitter</span>
                </a>
                <a
                  href="https://www.linkedin.com/sharing/share-offsite/?url=https://westrosemedia.com/podcast"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors border border-gray-300"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  <span className="font-medium">Share on LinkedIn</span>
                </a>
                <a
                  href={`mailto:?subject=Check out ICONS Podcast&body=I thought you might like this podcast: https://westrosemedia.com/podcast`}
                  className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors border border-gray-300"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="font-medium">Email</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* About the Podcast */}
      <section className="section-padding border-b border-gray-200">
        <div className="container-elegant">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">About the Podcast</h2>
            <div className="text-editorial space-y-4">
              <p>
                Icons is the podcast where bold entrepreneurs learn to look like money, lead with power, and turn their brand into influence that pays.
              </p>
              <p>
                Icons is a podcast for women in business who are ready to elevate their brand, grow their income, and become unforgettable online. Hosted by Stephanie Rose, founder of West Rose Media, this show dives into the real strategies behind building a powerful personal brand that attracts high-paying clients, builds authority, and turns visibility into profit. Each episode gives you practical advice, confidence-building insights, and behind-the-scenes branding tips that help you look like money and get paid what you're worth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Previous Episodes */}
      <section className="section-padding border-b border-gray-200">
        <div className="container-elegant">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Previous Episodes</h2>
            <div className="space-y-6">
              {episodes.map((episode, index) => (
                <div key={index} className="border-b border-gray-200 pb-6 last:border-b-0 last:pb-0">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-bold mb-2">
                        Episode {episode.number}
                      </h3>
                      <h4 className="text-lg md:text-xl mb-2">
                        <a 
                          href={episode.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-800 hover:text-black underline transition-colors"
                        >
                          {episode.title}
                        </a>
                      </h4>
                      <p className="text-sm text-gray-600">
                        Published on: {episode.date}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Your Host */}
      <section className="section-padding">
        <div className="container-elegant">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">About Your Host</h2>
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="relative w-full md:w-64 h-64 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src="https://firebasestorage.googleapis.com/v0/b/iconsapp-fa44c.firebasestorage.app/o/Selects_040.jpg?alt=media&token=74762637-c9c9-4191-8e9b-359b293c0cc7"
                  alt="Stephanie Rose"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">Stephanie Rose</h3>
                <div className="text-editorial space-y-4">
                  <p>
                    Stephanie Rose is the founder of West Rose Media, an international branding and content agency that helps entrepreneurs look like money and get paid like icons. With over 15 years of experience in business and creative direction, she specializes in turning personal brands into high-earning powerhouses through strategy, storytelling, and visuals that convert.
                  </p>
                  <p>
                    Stephanie hosts the Icons podcast, where she teaches women in business how to build influence, attract premium clients, and grow their income with confidence.
                  </p>
                  <p>
                    <a href="https://westrosemedia.com" className="text-black underline hover:no-underline">
                      westrosemedia.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Structured Data for SEO */}
      <PodcastStructuredData />
    </div>
  );
}

