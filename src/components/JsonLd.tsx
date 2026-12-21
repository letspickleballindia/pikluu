export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Safe static structured data built from internal academy constants
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
