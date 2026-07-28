import React from "react";
import { PublicLayout, Blog } from "@/components/public";

export const metadata = {
  title: "Blogs & Articles | Distance Education School",
  description:
    "Read updated articles, admission guides, fees, ROI analysis, and career insights for online & distance education courses.",
};

export default function BlogPage() {
  return (
    <PublicLayout>
      <Blog />
    </PublicLayout>
  );
}
