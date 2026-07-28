import React from "react";
import { PublicLayout, PrivacyPolicy } from "@/components/public";

export const metadata = {
  title: "Privacy & Policies | Distance Education School",
  description:
    "Official privacy policy for SODE Counselling Services LLP regarding UGC-DEB approved university admissions and student data protection.",
};

export default function PrivacyPolicyPage() {
  return (
    <PublicLayout>
      <PrivacyPolicy />
    </PublicLayout>
  );
}
