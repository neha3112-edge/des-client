import React from "react";
import { PublicLayout, NetworkUpdates } from "@/components/public";

export const metadata = {
  title: "Latest Network Updates | Distance Education School",
  description:
    "Stay updated with recent articles, university announcements, admission deadlines, and distance education course updates across India.",
};

export default function NetworkUpdatesPage() {
  return (
    <PublicLayout>
      <NetworkUpdates />
    </PublicLayout>
  );
}
