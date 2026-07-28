import React from "react";
import { PublicLayout, LandingPage } from "@/components/public";

export const metadata = {
  metadataBase: new URL("https://distanceeducationschool.com"),
  title: {
    default: "Distance Education Universities | MBA MCA BBA BCA BCOM BA Courses",
    template: "%s | Distance Education School",
  },
  description: "Find the best distance education universities and online courses. Compare fees, syllabus, and admissions.",
};

export default function Home() {
  return (
    <PublicLayout>
      <LandingPage />
    </PublicLayout>
  );
}
