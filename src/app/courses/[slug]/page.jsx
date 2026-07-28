import React from "react";
import { PublicLayout, CourseDetail } from "@/components/public";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const courseTitle = slug ? slug.toUpperCase() : "BA";

  return {
    title: `${courseTitle} Distance Education 2026: Admission, Fees & Eligibility`,
    description: `Complete guide for ${courseTitle} Distance Education. Compare top UGC-DEB approved universities, syllabus, fees, eligibility, and career scope.`,
  };
}

export default async function CourseDetailPage({ params }) {
  const { slug } = await params;

  return (
    <PublicLayout>
      <CourseDetail slug={slug} />
    </PublicLayout>
  );
}
