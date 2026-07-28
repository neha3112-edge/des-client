import React from "react";
import { PublicLayout, PayOnline } from "@/components/public";

export const metadata = {
  title: "Pay Online | Distance Education School",
  description:
    "Pay course tuition fees, admission fees, and counseling charges online securely via Credit Card, Debit Card, NetBanking, or UPI.",
};

export default function PayOnlinePage() {
  return (
    <PublicLayout>
      <PayOnline />
    </PublicLayout>
  );
}
