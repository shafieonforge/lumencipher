import Hero from '@/sections/Hero';
import ApiModulesHighlights from '@/sections/ApiModulesHighlights';
import Deployment from '@/sections/Deployment';
import ComplianceSection from '@/sections/ComplianceSection';
import CaseStudyTeasers from '@/sections/CaseStudyTeasers';
import BlogTeasers from '@/sections/BlogTeasers';
import Contact from '@/sections/Contact';

export default function Landing() {
  return (
    <>
      <Hero />
      <ApiModulesHighlights />
      <Deployment />
      <ComplianceSection />
      <CaseStudyTeasers />
      <BlogTeasers />
      <Contact />
    </>
  );
}
