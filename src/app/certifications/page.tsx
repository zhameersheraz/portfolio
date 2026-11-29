import type { Metadata } from "next";
import { Certs } from "@/components/certs";
import { SectionHeader } from "@/components/about";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "Course completions, role certifications and competition certificates, each linking to its verification page.",
};

export default function CertificationsPage() {
  return (
    <div className="container-wide pt-28 pb-24">
      <SectionHeader
        immediate
        index="01"
        label="Certifications"
        title="Courses, roles and competitions"
        description="Course completions, role certifications and competition certificates. Zeraxis placed 182nd of 369 worldwide, and third in the No AI bracket at ESYA 2026."
      />
      <div className="mt-10">
        <Certs />
      </div>
    </div>
  );
}
