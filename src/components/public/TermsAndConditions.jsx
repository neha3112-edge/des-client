"use client";

import React from "react";
import { Typography, Card, Divider } from "antd";

const { Title, Paragraph, Text } = Typography;

export function TermsAndConditions() {
  return (
    <div style={{ background: "#f1f5f9", minHeight: "100vh" }}>
      <div style={{ background: "#063b71", height: 192, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Title level={1} style={{ color: "#fff", margin: 0, fontWeight: 900, textTransform: "uppercase" }}>Terms & Conditions</Title>
      </div>
      <div style={{ maxWidth: 860, margin: "-96px auto 0", padding: "0 24px 80px" }}>
        <Card style={{ borderRadius: 20, boxShadow: "0 20px 60px rgba(0,0,0,0.12)" }} styles={{ body: { padding: "48px 52px" } }}>
          <Paragraph style={{ color: "#475569", lineHeight: 1.85, fontSize: 14 }}>
            This page outlines the terms and conditions that apply when you access or engage with any service or information provided through <Text strong>DistanceEducationSchool.com</Text>.
          </Paragraph>
          <Paragraph style={{ color: "#475569", lineHeight: 1.85, fontSize: 14 }}>
            We aim to help students and working professionals make better distance and online education decisions. These terms explain how fee payments are handled, what to do in case of delays or errors, and how we work with payment partners.
          </Paragraph>
          <Divider />
          {[
            {
              heading: "1. Payment Responsibility",
              content: <>Users are solely responsible for paying all applicable fees (<Text strong>including course, examination, and late fees</Text>) directly to the respective universities. We recommend completing the payment well before the deadline shared on the website or by the university.</>,
            },
            {
              heading: "2. Role of the Payment Gateway",
              content: <>We may offer a link to an external payment gateway to make the process easier. This service lets users pay securely online through authorised banking and card networks. However, the payment gateway is a third-party service, and DistanceEducationSchool.com is not responsible for any delays or processing failures. Payments may take up to <Text strong>1–2 working days</Text> to reflect.</>,
            },
            {
              heading: "3. Payment Issues & Disputes",
              content: "In case of double deduction or transaction failures, students should retain their transaction ID and bank reference number. Our support team will assist in coordinating with payment gateway aggregators to resolve pending statuses.",
            },
          ].map((sec, i) => (
            <div key={i} style={{ marginBottom: 28 }}>
              <Title level={4} style={{ color: "#1e293b", marginBottom: 10 }}>{sec.heading}</Title>
              <Paragraph style={{ color: "#475569", lineHeight: 1.85, fontSize: 14, marginBottom: 0 }}>{sec.content}</Paragraph>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

export default TermsAndConditions;
