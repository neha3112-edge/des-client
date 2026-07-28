import React from "react";
import { PublicLayout, RefundPolicy } from "@/components/public";

export const metadata = {
  title: "Refund and Cancellation Policy | Distance Education School",
  description:
    "Official refund and cancellation policy for SODE Counselling Services LLP regarding admission fees, eligibility, and request timelines.",
};

export default function RefundPolicyPage() {
  return (
    <PublicLayout>
      <RefundPolicy />
    </PublicLayout>
  );
}
