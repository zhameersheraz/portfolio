import type { Metadata } from "next";
import { Writeups } from "@/components/writeups";
import { SectionHeader } from "@/components/about";

export const metadata: Metadata = {
  title: "Write-ups",
  description:
    "CTF write-ups: the background, the solve step by step, the terminal session and what went wrong on the way.",
};

export default function WriteupsPage() {
  return (
    <div className="container-wide pt-28 pb-24">
      <SectionHeader
        immediate

        level="h1"
        index="01"
        label="Write-ups"
        title="Every solve, written down"
        description="A write-up is not a screenshot and a flag. It is the background you need to understand the challenge, the solve step by step, the commands with their real output, and the mistakes made on the way there. Read one and you can do the next one yourself."
      />
      <div className="mt-10">
        <Writeups bare />
      </div>
    </div>
  );
}

