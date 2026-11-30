import type { JsonLdObject } from "@/lib/seo/json-ld";

interface JsonLdProps {
  data: JsonLdObject;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Escape '<' to prevent closing the script tag prematurely in HTML.
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
