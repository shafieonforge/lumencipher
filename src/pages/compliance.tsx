import { Seo } from '@/components/Seo';

export default function CompliancePage() {
  return (
    <>
      <Seo
        title="Compliance | LumenCipher"
        description="Compliance posture, certifications, and data handling for LumenCipher."
        path="/compliance"
      />
      <main style={{ maxWidth: 960, margin: '0 auto', padding: '64px 0' }}>
        <h1>Compliance</h1>
        <p>Content goes here.</p>
      </main>
    </>
  );
}
