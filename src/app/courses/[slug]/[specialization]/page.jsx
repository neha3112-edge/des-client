import React from "react";
import { PublicLayout, SpecializationDetail } from "@/components/public";

export async function generateMetadata({ params }) {
  const { slug, specialization } = await params;
  const parentTitle = slug ? slug.toUpperCase() : "MBA";
  const specTitle = specialization
    ? specialization.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")
    : "General";

  return {
    title: `${parentTitle} in ${specTitle} Distance Education 2026 | Distance Education School`,
    description: `Complete guide for ${parentTitle} in ${specTitle} via distance & online education. Check top universities, fees, eligibility, and syllabus.`,
  };
}

export default async function CourseSpecializationPage({ params }) {
  const { slug, specialization } = await params;

  return (
    <PublicLayout>
      <SpecializationDetail slug={specialization} parentSlug={slug} />
    </PublicLayout>
  );
}
