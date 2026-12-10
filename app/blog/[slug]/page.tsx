import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/defaultShare";
import BlogPostTemplate from "@/components/blog/BlogPostTemplate";
import { getBlogPostBySlug, getAllBlogSlugs } from "@/data/blogPosts";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Post not found" };

  const title = `${post.title} | West Rose Media`;

  return {
    title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title,
      description: post.description,
      url: `https://westrosemedia.com/blog/${post.slug}`,
      type: "article",
      publishedTime: post.publishedAt,
      images: [defaultShareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.description,
      images: [defaultShareImage.url],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  return <BlogPostTemplate post={post} />;
}
