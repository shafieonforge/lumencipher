import { Seo } from '@/components/Seo';

export default function ApiModulesPage() {
  return (
    <>
      <Seo
        title="Insurance AI API Modules | LumenCipher"
        description="Overview of LumenCipher API modules for insurance automation and analytics."
        path="/api-modules"
        jsonLd={{ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'LumenCipher API Modules' }}
      />
      <main style={{ maxWidth: 960, margin: '0 auto', padding: '64px 0' }}>
        <h1>API Modules</h1>
        <p>Content goes here.</p>
      </main>
    </>
  );
}
