const siteUrl = "https://www.ceroliteindia.com";

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Cerolite Chem India Pvt. Ltd.",
    alternateName: "Cerolite",
    url: siteUrl,
    logo: `${siteUrl}/images/logo.png`,
    foundingDate: "2021",
    description:
      "Cerolite Chem India Pvt. Ltd. manufactures ISO 9001:2015 certified epoxy glues, stone densifiers, sealers, epoxy grouts, tile adhesives and cleaning chemicals for marble, granite, tiles and natural stone.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "No.01/84, Seegehalli, Kodigehalli (GP), Magadi Main Road",
      addressLocality: "Bangalore",
      addressRegion: "Karnataka",
      postalCode: "560091",
      addressCountry: "IN",
    },
    email: "info@ceroliteindia.com",
    sameAs: [],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "ISO 9001:2015 Quality Management System Certification",
    },
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

export function WebSiteJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Cerolite India",
    url: siteUrl,
    publisher: { "@type": "Organization", name: "Cerolite Chem India Pvt. Ltd." },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; url: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${siteUrl}${it.url}`,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function ProductListJsonLd({
  categoryTitle,
  products,
}: {
  categoryTitle: string;
  products: { name: string; description: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: categoryTitle,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: p.name,
        description: p.description,
        brand: { "@type": "Brand", name: "Cerolite" },
        manufacturer: { "@type": "Organization", name: "Cerolite Chem India Pvt. Ltd." },
      },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
