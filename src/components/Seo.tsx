import { useEffect } from "react";

type Props = {
  title: string;
  description: string;
  path?: string;
};

const setMeta = (name: string, content: string, property = false) => {
  const attr = property ? "property" : "name";
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, name);
    document.head.appendChild(tag);
  }
  tag.content = content;
};

export default function Seo({ title, description, path = "/" }: Props) {
  useEffect(() => {
    const url = `https://www.v-insure.in${path}`;
    document.title = title;
    setMeta("description", description);
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:type", "website", true);
    setMeta("og:url", url, true);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);

    const existing = document.getElementById("structured-data");
    existing?.remove();
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "structured-data";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "InsuranceAgency",
      name: "VInsure",
      url: "https://www.v-insure.in",
      telephone: "+91 9128891988",
      email: "info@v-insure.in",
      slogan: "Healthy Villages, Secure Families - VInsure by Your Side",
      areaServed: "India"
    });
    document.head.appendChild(script);
  }, [title, description, path]);

  return null;
}
