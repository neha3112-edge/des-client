"use client";

import React from "react";
import { Typography, Card, Divider } from "antd";

const { Title, Paragraph, Text } = Typography;

const sections = [
  {
    heading: "1. Purpose of Our Services",
    content: null,
    bullets: [
      <>We offer <Text strong>free, unbiased guidance and counselling</Text> about UGC-DEB-approved universities and their distance or online education programs.</>,
      <>We do <Text strong>not</Text> act as a university or official admission authority.</>,
      <>We do <Text strong>not</Text> issue degrees, mark sheets, or certificates in the name of any university.</>,
      <>All university names, logos, and trademarks mentioned are <Text strong>strictly for informational purposes</Text>.</>,
    ],
  },
  {
    heading: "2. Use of Your Information",
    content: "You can browse our website freely without providing any personal details. We do not collect any information that directly identifies you unless you choose to share it.",
    bullets: [
      <>If you contact us, you may be asked to provide <Text strong>name, contact number, and course interest</Text> to assist you better.</>,
      <>We <Text strong>may share your information with UGC-DEB approved universities</Text> strictly for admission or counselling purposes. We never share data for unrelated marketing.</>,
    ],
  },
  {
    heading: "3. Data Collection and Cookies",
    content: <>We collect standard technical data such as <Text strong>IP address, browser type, and visit time</Text> to improve website functionality and user experience.</>,
    bullets: null,
  },
  {
    heading: "4. External Links Disclaimer",
    content: "Our website contains links to external official university portals. Distance Education School is not responsible for the privacy practices, content, or accuracy of information on third-party websites.",
    bullets: null,
  },
  {
    heading: "5. Limitation of Liability",
    content: "SODE Counselling Services LLP will not be liable for any decision made or action taken by users in reliance upon the information provided on this website. Students are advised to verify official university notifications before taking admission.",
    bullets: null,
  },
];

export function Disclaimer() {
  return (
    <div style={{ background: "#f1f5f9", minHeight: "100vh" }}>
      <div style={{ background: "#063b71", height: 192 }} />
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 24px 80px", marginTop: -128 }}>
        <Card style={{ borderRadius: 20, boxShadow: "0 20px 60px rgba(0,0,0,0.12)" }} styles={{ body: { padding: "48px 52px" } }}>
          <Title level={1} style={{ color: "#093c71", textAlign: "center", marginBottom: 0 }}>Disclaimer</Title>
          <Divider />
          <Paragraph style={{ color: "#475569", lineHeight: 1.85, fontSize: 14 }}>
            This information is provided by <Text strong>DistanceEducationSchool.com</Text>, under the legal entity of <Text strong>SODE Counselling Services LLP</Text>, registered with the Ministry of Corporate Affairs, with the primary objective of providing information, guidance, and counselling services about UGC-DEB-approved universities. We do not act as a university or an admission authority.
          </Paragraph>
          {sections.map((sec, i) => (
            <div key={i} style={{ marginBottom: 28 }}>
              <Title level={4} style={{ color: "#1e293b", marginBottom: 10 }}>{sec.heading}</Title>
              {sec.content && <Paragraph style={{ color: "#475569", lineHeight: 1.85, fontSize: 14 }}>{sec.content}</Paragraph>}
              {sec.bullets && (
                <ul style={{ paddingLeft: 24, color: "#475569", lineHeight: 2, fontSize: 14, margin: 0 }}>
                  {sec.bullets.map((b, j) => <li key={j}>{b}</li>)}
                </ul>
              )}
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

export default Disclaimer;
