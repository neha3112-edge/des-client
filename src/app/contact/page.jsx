import React from "react";
import { PublicLayout, Contact } from "@/components/public";

export const metadata = {
  title: "Contact Us | Distance Education School",
  description:
    "Get in touch with Distance Education School for free career and admission guidance. Registered Office: Unit No. 1, 3rd Floor Vardhman Trade Centre, Nehru Place, New Delhi - 110019.",
};

export default function ContactPage() {
  return (
    <PublicLayout>
      <Contact />
    </PublicLayout>
  );
}
