import React from "react";
import { PublicLayout, UniversityDetail } from "@/components/public";

export const metadata = {
  title: "Top Online & Distance Universities in India 2026 | Distance Education School",
  description:
    "Explore UGC-DEB approved distance and online universities in India for 2026 admissions.",
};

export default function UniversitiesPage() {
  return (
    <PublicLayout>
      <UniversityDetail slug="jain" />
    </PublicLayout>
  );
}
