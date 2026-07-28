import React from "react";
import { PublicLayout, UniversityDetail } from "@/components/public";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const uniTitle = slug ? slug.toUpperCase() : "JAIN";

  return {
    title: `${uniTitle} Online & Distance Education 2026: Courses, Fees & Admission`,
    description: `Complete guide for ${uniTitle} Online University. Check approved courses, semester fee structure, UGC-DEB accreditation, and online admission process.`,
  };
}

export default async function UniversityDetailPage({ params }) {
  const { slug } = await params;

  return (
    <PublicLayout>
      <UniversityDetail slug={slug} />
    </PublicLayout>
  );
}
