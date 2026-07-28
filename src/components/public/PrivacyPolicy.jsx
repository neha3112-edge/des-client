"use client";

import React from "react";
import { Typography, Card, Divider } from "antd";

const { Title, Paragraph, Text } = Typography;

export function PrivacyPolicy() {
  return (
    <div style={{ background: "#f1f5f9", minHeight: "100vh" }}>
      <div style={{ background: "#063b71", height: 192, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Title level={1} style={{ color: "#fff", margin: 0, fontWeight: 900, textTransform: "uppercase" }}>Privacy & Policies</Title>
      </div>
      <div style={{ maxWidth: 860, margin: "-96px auto 0", padding: "0 24px 80px" }}>
        <Card style={{ borderRadius: 20, boxShadow: "0 20px 60px rgba(0,0,0,0.12)" }} styles={{ body: { padding: "48px 52px" } }}>
          <Paragraph style={{ color: "#475569", lineHeight: 1.85, fontSize: 14 }}>
            At <Text strong>DistanceEducationSchool.com</Text>, we help students and working professionals explore trusted distance and online learning options. We work closely with universities approved by the <Text strong>University Grants Commission (UGC)</Text> and the <Text strong>Distance Education Bureau (DEB)</Text> to ensure our information is accurate and reliable.
          </Paragraph>
          <Paragraph style={{ color: "#475569", lineHeight: 1.85, fontSize: 14 }}>
            Our platform also offers helpful tools and personal guidance so students can compare courses, understand eligibility, and choose a university that fits their goals.
          </Paragraph>
          <Divider />
          {[
            {
              heading: "1. What We Do",
              content: "We aim to help students find a suitable distance and online education program. We offer verified information, university comparisons, and one-on-one support to help with admission. However, we are not a university. We do not conduct exams, issue certificates, or provide mark sheets. All academic documents are issued directly by the respective universities.",
            },
            {
              heading: "2. How We Use Student Information",
              content: "When students share their details with us, we use this information only to help them find the best option. In some cases, we may share these details with the university that they are interested in strictly for admission or counselling purposes. We do not sell student information to anyone outside this process.",
            },
            {
              heading: "3. Links to Other Websites",
              content: "We may include links to university websites or official portals to help students gather more information. These links are for convenience only; we are not responsible for the content or policies on those external sites.",
            },
            {
              heading: "4. University Updates",
              content: "Admission guidelines, fees, and course structures may be updated by universities from time to time. We encourage students to check official notifications or speak with our counselors to get the latest details.",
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

export default PrivacyPolicy;
