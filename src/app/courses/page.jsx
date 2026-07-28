import React from "react";
import { PublicLayout, CourseDetail } from "@/components/public";

export const metadata = {
  title: "Distance Education Courses 2026 | Distance Education School",
  description:
    "Explore UGC-DEB approved BA, BBA, BCA, BCOM, MBA, MCA, MCOM, MA distance education courses across top universities.",
};

export default function CoursesPage() {
  return (
    <PublicLayout>
      <CourseDetail slug="ba" />
    </PublicLayout>
  );
}
