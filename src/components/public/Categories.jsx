"use client";

import React from "react";
import Link from "next/link";
import { Row, Col, Typography } from "antd";
import {
  AuditOutlined, LaptopOutlined, CalculatorOutlined, ReadOutlined,
  ExperimentOutlined, PictureOutlined, MedicineBoxOutlined, CodeOutlined,
  BookOutlined, TrophyOutlined, FileTextOutlined, SafetyOutlined,
  UserOutlined, BankOutlined,
} from "@ant-design/icons";

const { Text } = Typography;

const categories = [
  { title: "MBA", slug: "mba", icon: <AuditOutlined /> },
  { title: "MCA", slug: "mca", icon: <LaptopOutlined /> },
  { title: "MCOM", slug: "mcom", icon: <CalculatorOutlined /> },
  { title: "MA", slug: "ma", icon: <ReadOutlined /> },
  { title: "MSC", slug: "msc", icon: <ExperimentOutlined /> },
  { title: "MJMC", slug: "mjmc", icon: <PictureOutlined /> },
  { title: "BBA", slug: "bba", icon: <MedicineBoxOutlined /> },
  { title: "BCA", slug: "bca", icon: <CodeOutlined /> },
  { title: "BCOM", slug: "bcom", icon: <CalculatorOutlined /> },
  { title: "BA", slug: "ba", icon: <BookOutlined /> },
  { title: "BSC", slug: "bsc", icon: <ExperimentOutlined /> },
  { title: "BJMC", slug: "bjmc", icon: <PictureOutlined /> },
  { title: "PGP", slug: "pgp", icon: <TrophyOutlined /> },
  { title: "DIPLOMA", slug: "diploma", icon: <FileTextOutlined /> },
  { title: "CERTIFICATE", slug: "certificate", icon: <SafetyOutlined /> },
  { title: "DBA", slug: "dba", icon: <BankOutlined /> },
  { title: "EMBA", slug: "emba", icon: <UserOutlined /> },
  { title: "LLM", slug: "llm", icon: <BookOutlined /> },
];

export function Categories() {
  return (
    <section style={{ background: "#f8fafc", padding: "32px 0", borderBottom: "1px solid #e2e8f0" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <Row gutter={[16, 16]}>
          {categories.map((cat, idx) => (
            <Col xs={12} sm={8} md={6} lg={4} key={idx}>
              <Link href={`/courses/${cat.slug}`} style={{ textDecoration: "none", display: "block" }}>
                <div
                  style={{
                    background: "#fff",
                    border: "1px solid #e2e8f0",
                    borderRadius: 10,
                    padding: "20px 12px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    height: 112,
                    cursor: "pointer",
                    transition: "all 0.2s",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = "0 4px 16px rgba(9,60,113,0.12)";
                    e.currentTarget.style.borderColor = "#093c71";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.04)";
                    e.currentTarget.style.borderColor = "#e2e8f0";
                  }}
                >
                  <div style={{ width: 44, height: 44, borderRadius: "50%", border: "2px solid #093c71", color: "#093c71", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, marginBottom: 10 }}>
                    {cat.icon}
                  </div>
                  <Text strong style={{ fontSize: 12, color: "#1e293b", textTransform: "uppercase", letterSpacing: 0.5 }}>{cat.title}</Text>
                </div>
              </Link>
            </Col>
          ))}
        </Row>
      </div>
    </section>
  );
}

export default Categories;
