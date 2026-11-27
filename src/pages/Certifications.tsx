import { CertificationsHeader } from "../components/certifications/CertificationsHeader";
import { CertStats } from "../components/certifications/CertStats";
import { CertificationsGrid } from "../components/certifications/CertificationsGrid";

export const Certifications = () => {
  return (
    <main className="flex-grow pt-32 pb-24 page-shell">
      <CertificationsHeader />
      <CertStats />
      <CertificationsGrid />
    </main>
  );
};
