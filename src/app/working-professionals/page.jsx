import React from "react";
import { PublicLayout, WorkingProfessionals } from "@/components/public";

export const metadata = {
  title: "Working Professionals Courses & Guides | Distance Education School",
  description:
    "Explore online executive MBA, data analytics, skill development, and career enhancement courses designed for working professionals.",
};

export default function WorkingProfessionalsPage() {
  return (
    <PublicLayout>
      <WorkingProfessionals />
    </PublicLayout>
  );
}
