type SeoProps = {
  title: string;
  description: string;
  path: string;
  jsonLd?: object | object[];
};

export function Seo({ title, description, path, jsonLd }: SeoProps) {
  const blocks = Array.isArray(jsonLd) ? jsonLd : (jsonLd ? [jsonLd] : []);
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={path} />
      {blocks.map((ld, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
      ))}
    </>
  );
}
