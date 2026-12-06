import type { Metadata } from "next";
import { Certs } from "@/components/certs";
import { SectionHeader } from "@/components/about";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "Course completions, role certifications and competition certificates, each linking to its verification page or to the certificate itself.",
};

export default function CertificationsPage() {
  return (
    <div className="container-wide pt-28 pb-24">
      <SectionHeader
        immediate

        level="h1"
        index="01"
        label="Certifications"
        title="Courses, roles and competitions"
        description="Course completions, role certifications and competition certificates, each card linking to its verification page or to the certificate itself."
      />
      <div className="mt-10">
        <Certs />
      </div>
    </div>
  );
}

