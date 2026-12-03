import PageLayout from "../components/layout/PageLayout";
import PageHero from "../components/legal/PageHero";
import LegalDocument from "../components/legal/LegalDocument";
import { companyLegal } from "../data/legal";

export default function CompanyPrivacy() {
  const doc = companyLegal.privacy;
  return (
    <PageLayout title={`${doc.title} — NuroAI`} description={doc.description}>
      <PageHero backTo="/" backLabel="Back to NuroAI" badge="NuroAI · Legal" title={doc.title} description={doc.description} />
      <LegalDocument page={doc} supportPath="/contact" />
    </PageLayout>
  );
}
