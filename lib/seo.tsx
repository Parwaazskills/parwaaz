import type { Metadata } from "next";

export const SITE_URL = "https://www.parwaaz.co";

export function pageMeta(path: string, title: string, description: string): Metadata {
  const images = [{ url: "/parwaaz-logo.png", alt: "Parwaaz" }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "Parwaaz", url: path, title, description, images },
    twitter: { card: "summary", title, description, images },
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function Breadcrumbs({ trail }: { trail: [name: string, path: string][] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [["Home", "/"], ...trail].map(([name, path], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item: SITE_URL + path,
        })),
      }}
    />
  );
}
