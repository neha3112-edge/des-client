"use client";

import React from "react";
import Link from "next/link";
import { Row, Col, Typography, Divider } from "antd";

const { Title, Paragraph, Text } = Typography;

const specializations = [
  { title: "MBA (General Management)", slug: "general-management" },
  { title: "MBA (Finance)", slug: "finance" },
  { title: "MBA (Marketing)", slug: "marketing" },
  { title: "MBA (International Finance)", slug: "international-finance" },
  { title: "MBA (Retail Management)", slug: "retail-management" },
  { title: "MBA (Healthcare and Hospital)", slug: "healthcare-and-hospital" },
  { title: "MBA (Project Management)", slug: "project-management" },
  { title: "MBA (Fintech Management)", slug: "fintech-management" },
  { title: "MBA (Information Technology)", slug: "information-technology" },
  { title: "MBA (Banking and Finance)", slug: "banking-and-finance" },
  { title: "MBA (Hospitality Management)", slug: "hospitality-management" },
  { title: "MBA (Marketing and HRM)", slug: "marketing-and-hrm" },
  { title: "MBA (HR Management)", slug: "hr-management" },
  { title: "MBA (Business Analytics)", slug: "business-analytics" },
  { title: "MBA (Data Analytics)", slug: "data-analytics" },
  { title: "MBA (Operation)", slug: "operation" },
  { title: "MBA (IT and Fintech)", slug: "it-and-fintech" },
  { title: "MBA (Supply Chain Management)", slug: "supply-chain-management" },
  { title: "MBA (International Business)", slug: "international-business" },
  { title: "MBA (Logistic and Supply Chain)", slug: "logistic-and-supply-chain" },
  { title: "MBA (Data Science and Analytics)", slug: "data-science-and-analytics" },
];

export function Specializations() {
  return (
    <section style={{ background: "#f8fafc", padding: "64px 0", borderBottom: "1px solid #e2e8f0" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>

        <div style={{ textAlign: "center", maxWidth: 800, margin: "0 auto 40px" }}>
          <Title level={2} style={{ color: "#092c4f", marginBottom: 12, marginTop: 0 }}>
            Explore Popular MBA Specializations
          </Title>
          <Paragraph style={{ color: "#64748b", fontSize: 14, lineHeight: 1.8 }}>
            MBA Distance Education is an ideal choice for students and working professionals who want to earn a management degree with flexible learning. For the July 2026 admission session, learners can choose from popular specializations such as Finance, Marketing, Human Resource Management, Information Technology, and more.
          </Paragraph>
        </div>

        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Row gutter={[16, 12]}>
            {specializations.map((item, idx) => (
              <Col xs={24} sm={12} md={8} key={idx}>
                <Link href={`/courses/mba/${item.slug}`} style={{ textDecoration: "none", display: "block" }}>
                  <div
                    style={{
                      background: "#fff",
                      borderRadius: 6,
                      borderLeft: "4px solid #093c71",
                      border: "1px solid #bae6fd",
                      borderLeftWidth: 4,
                      borderLeftColor: "#093c71",
                      padding: "12px 16px",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = "#f0f9ff";
                      e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = "#fff";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    <Text strong style={{ fontSize: 13, color: "#334155" }}>{item.title}</Text>
                  </div>
                </Link>
              </Col>
            ))}
          </Row>
        </div>

      </div>
    </section>
  );
}

export default Specializations;
