import React from "react";
import { PublicLayout, TermsAndConditions } from "@/components/public";

export const metadata = {
  title: "Terms & Conditions | Distance Education School",
  description:
    "Official terms and conditions for SODE Counselling Services LLP regarding fee payments, gateway roles, and platform usage.",
};

export default function TermsAndConditionsPage() {
  return (
    <PublicLayout>
      <TermsAndConditions />
    </PublicLayout>
  );
}
