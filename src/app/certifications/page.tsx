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
        index="01"
        label="Certifications"
        title="Courses, roles and competitions"
        description="Course completions, role certifications and competition certificates, every card linking to its verification page. Two months after the second provincial run, RedReaper Qualification 2026 put Zeraxis 182nd of 369 teams worldwide, with 8 flags and 710 points. At ESYA 2026 the team took third place in the No AI bracket."
      />
      <div className="mt-10">
        <Certs />
      </div>
    </div>
  );
}
