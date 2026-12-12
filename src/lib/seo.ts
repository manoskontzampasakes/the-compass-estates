import type { Metadata } from "next";
import { company } from "@/data/company";
import { images } from "@/data/images";

export function createMetadata({
  title,
  description,
  path = "/",
  image,
  absolute = false,
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  absolute?: boolean;
}): Metadata {
  const url = `${company.siteUrl}${path}`;
  const ogImage = image ?? images.hero;

  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: company.name,
      locale: "el_GR",
      type: "website",
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
