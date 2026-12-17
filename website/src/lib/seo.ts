import type { Metadata } from "next";

interface BuildMetadataInput {
  metaTitle?: string | null;
  metaDescription?: string | null;
  fallbackTitle: string;
  fallbackDescription: string;
}

export function buildMetadata({
  metaTitle,
  metaDescription,
  fallbackTitle,
  fallbackDescription,
}: BuildMetadataInput): Metadata {
  const title = metaTitle || fallbackTitle;
  const description = metaDescription || fallbackDescription;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: "tr_TR",
    },
  };
}
