import type { Metadata } from "next";
import { SITE_URL, company, pages } from "./site";

const keywords = [
  "임포트",
  "IMPORT",
  "Prism",
  "엑셀 자동화",
  "업무 자동화",
  "문서 자동화",
  "ERP 자동화",
  "자동화",
  "시스템통합",
  "소프트웨어 개발",
];

const siteName = `${company.name}(${company.englishName})`;

export function pageMetadata(path: string): Metadata {
  const { title, description, noindex } = pages[path];
  const fullTitle = path === "/" ? title : `${title} | ${siteName}`;
  const image = { url: "/og.png", width: 1200, height: 630, alt: pages["/"].title };
  return {
    title: { absolute: fullTitle },
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName,
      url: path,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
    robots: noindex
      ? { index: false, follow: true }
      : { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  };
}

const organizationId = `${SITE_URL}/#organization`;

export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: company.name,
      alternateName: [company.englishName, company.legalName, "IMPORT Co., Ltd."],
      legalName: "임포트 주식회사",
      foundingDate: "2023-02-15",
      knowsAbout: [
        "업무 자동화",
        "문서 자동화",
        "엑셀 자동화",
        "ERP 자동화",
        "시스템 통합",
        "소프트웨어 개발",
      ],
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      description: pages["/"].description,
      telephone: `+82-${company.phone.slice(1)}`,
      email: company.email,
      address: {
        "@type": "PostalAddress",
        addressCountry: "KR",
        addressRegion: "서울특별시",
        addressLocality: "강남구",
        streetAddress: "영동대로 602, 6층 티211",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: company.name,
      alternateName: [company.englishName, siteName],
      inLanguage: "ko-KR",
      publisher: { "@id": organizationId },
    },
  ],
};

export function breadcrumbJsonLd(path: string) {
  const trail: string[] = [];
  for (let at: string | undefined = path; at && at !== "/"; at = pages[at].parent)
    trail.unshift(at);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: ["/", ...trail].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: pages[item].label,
      item: new URL(item, SITE_URL).href,
    })),
  };
}

export const prismJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Prism",
  applicationCategory: "BusinessApplication",
  url: `${SITE_URL}/prism`,
  description: pages["/prism"].description,
  publisher: { "@id": organizationId },
};
