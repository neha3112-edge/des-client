"use client";

import React from "react";
import { Typography, Card, Divider } from "antd";

const { Title, Paragraph, Text } = Typography;

export function RefundPolicy() {
  return (
    <div style={{ background: "#f1f5f9", minHeight: "100vh" }}>
      <div style={{ background: "#063b71", height: 192, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Title level={1} style={{ color: "#fff", margin: 0, fontWeight: 900, textTransform: "uppercase" }}>Refund and Cancellation</Title>
      </div>
      <div style={{ maxWidth: 860, margin: "-96px auto 0", padding: "0 24px 80px" }}>
        <Card style={{ borderRadius: 20, boxShadow: "0 20px 60px rgba(0,0,0,0.12)" }} styles={{ body: { padding: "48px 52px" } }}>
          <Paragraph style={{ color: "#475569", lineHeight: 1.85, fontSize: 14 }}>
            We want every student to have a smooth experience at DistanceEducationSchool.com. This policy outlines the conditions under which refunds, cancellations, and payment adjustments may be considered. Please read this policy carefully to understand how and when refund requests can be made.
          </Paragraph>
          <Divider />
          <div style={{ marginBottom: 28 }}>
            <Title level={4} style={{ color: "#1e293b", marginBottom: 12 }}>1. Refund Requests & Eligibility</Title>
            <ul style={{ paddingLeft: 24, color: "#475569", lineHeight: 2.1, fontSize: 14, margin: 0 }}>
              <li>A refund can be requested only if services were not delivered as promised and are <Text strong>not in line with our compliance standards</Text>.</li>
              <li>Refunds can only be processed after receiving a <Text strong>written application</Text> and the <Text strong>original fee receipt</Text> issued by Distance Education School.</li>
              <li>All refund requests are subject to review and <Text strong>approval by our Accounts Department</Text>.</li>
              <li>Once approved, the refund process may take <Text strong>45 to 60 working days</Text>.</li>
              <li>Refunds are issued <Text strong>only via cheque</Text>. No online transfers, cash, or alternate modes will be used.</li>
            </ul>
          </div>
          <div>
            <Title level={4} style={{ color: "#1e293b", marginBottom: 12 }}>2. Non-Refundable Fees</Title>
            <Paragraph style={{ color: "#475569", lineHeight: 1.85, fontSize: 14 }}>
              Some payments are <Text strong>non-refundable</Text> and <Text strong>non-transferable</Text>, including:
            </Paragraph>
            <ul style={{ paddingLeft: 24, color: "#475569", lineHeight: 2.1, fontSize: 14, marginBottom: 12 }}>
              <li>Registration fees</li>
              <li>Examination fees</li>
              <li>Revaluation or rechecking fees</li>
              <li>Program fees in case of: admission cancellation due to ineligibility, failure to submit required documents, or missed/delayed payments.</li>
            </ul>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default RefundPolicy;
