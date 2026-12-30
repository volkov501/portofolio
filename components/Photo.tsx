import Image, { type ImageProps } from "next/image";

// Fills its (positioned) parent with a photo, resized and converted to WebP on the fly.
// Photos pasted into the admin panel as external links, and YouTube thumbnails, are served as they are.
export default function Photo({ src, alt, ...props }: Omit<ImageProps, "src" | "fill"> & { src: string }) {
  return <Image src={src} alt={alt} fill unoptimized={!src.startsWith("/")} {...props} />;
}
