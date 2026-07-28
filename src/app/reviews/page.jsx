import React from "react";
import { PublicLayout, Reviews } from "@/components/public";

export const metadata = {
  title: "Student & Alumni Reviews | Distance Education School",
  description:
    "Read real student reviews and employee experiences for Online and Distance Education universities in India.",
};

export default function ReviewsPage() {
  return (
    <PublicLayout>
      <Reviews />
    </PublicLayout>
  );
}
