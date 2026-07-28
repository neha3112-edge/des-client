import React from "react";
import { PublicLayout, Disclaimer } from "@/components/public";

export const metadata = {
  title: "Disclaimer | Distance Education School",
  description:
    "Official disclaimer information for SODE Counselling Services LLP regarding free guidance and counselling about UGC-DEB approved universities.",
};

export default function DisclaimerPage() {
  return (
    <PublicLayout>
      <Disclaimer />
    </PublicLayout>
  );
}
