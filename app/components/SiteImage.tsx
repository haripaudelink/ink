import Image from "next/image";

type SiteImageProps = { src: string; alt: string; sizes: string; className?: string; preload?: boolean };

/** Serves local photos resized for the screen. Images on other sites load as they are. */
export default function SiteImage({ src, alt, sizes, className, preload }: SiteImageProps) {
  if (!src.startsWith("/") || src.startsWith("//")) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} className={className} loading="lazy" />;
  }
  return <Image src={src} alt={alt} width={1600} height={1200} sizes={sizes} className={className} preload={preload} />;
}
