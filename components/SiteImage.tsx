import Image from "next/image";

export default function SiteImage({
  src,
  alt,
  className,
  sizes = "(max-width: 1600px) 100vw, 1600px",
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
}) {
  const webp = /\.(jpe?g|png)$/i.test(src) ? src.replace(/\.(jpe?g|png)$/i, ".webp") : src;
  return (
    <Image
      src={webp}
      alt={alt}
      width={1600}
      height={2000}
      sizes={sizes}
      className={className}
      style={className?.includes("object-contain") ? undefined : { width: "100%", height: "auto" }}
    />
  );
}
