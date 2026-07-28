"use client";

import React from "react";
import Link from "next/link";
import { Row, Col, Button, Typography, Space } from "antd";
import { SwapOutlined } from "@ant-design/icons";
import { TOP_UNIVERSITIES_GRID } from "@/data/universities";

const { Title, Paragraph, Text } = Typography;

export function Universities() {
  return (
    <section style={{ background: "#fff", padding: "64px 0", borderBottom: "1px solid #e2e8f0" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>

        {/* HEADER */}
        <div style={{ textAlign: "center", maxWidth: 800, margin: "0 auto 48px" }}>
          <Title level={2} style={{ color: "#092c4f", marginBottom: 12, marginTop: 0 }}>
            Top Online & Distance Education Universities in 2026
          </Title>
          <Paragraph style={{ color: "#64748b", fontSize: 14, lineHeight: 1.8 }}>
            Explore and compare top UGC-DEB-approved universities offering online and distance education programs for the July 2026 admission session. Get updated information on courses, fees, eligibility, admissions, and career opportunities.
          </Paragraph>
        </div>

        {/* UNIVERSITY CARDS GRID */}
        <Row gutter={[20, 20]} style={{ marginBottom: 48 }}>
          {TOP_UNIVERSITIES_GRID.map(uni => (
            <Col xs={24} sm={12} md={8} lg={4} key={uni.id}>
              <Link href={`/universities/${uni.id}`} style={{ textDecoration: "none", display: "block" }}>
                <div
                  style={{
                    background: "#fff",
                    borderRadius: 12,
                    overflow: "hidden",
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
                    cursor: "pointer",
                    transition: "all 0.3s",
                    display: "flex",
                    flexDirection: "column",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = "0 8px 28px rgba(0,0,0,0.14)";
                    e.currentTarget.style.borderColor = "#93c5fd";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.05)";
                    e.currentTarget.style.borderColor = "#e2e8f0";
                  }}
                >
                  {/* Image */}
                  <div style={{ position: "relative", height: 112, overflow: "hidden", background: "#f1f5f9" }}>
                    <img src={uni.img} alt={uni.name} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    <div style={{ position: "absolute", top: 8, right: 8, background: "rgba(0,0,0,0.75)", color: "#fff", fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 4 }}>
                      {uni.badge}
                    </div>
                  </div>
                  {/* Footer */}
                  <div style={{ padding: "10px 12px", textAlign: "center", borderTop: "1px solid #f1f5f9" }}>
                    <Text strong style={{ fontSize: 11, color: "#0f172a", display: "block", lineHeight: 1.4 }}>{uni.logoText}</Text>
                    <Text style={{ fontSize: 10, color: "#64748b", display: "block", marginTop: 2 }}>{uni.logoSub}</Text>
                  </div>
                </div>
              </Link>
            </Col>
          ))}
        </Row>

        {/* ACTION BUTTONS */}
        <Space size={16} style={{ justifyContent: "center", width: "100%", display: "flex" }} wrap>
          <Link href="/universities" style={{ textDecoration: "none" }}>
            <Button size="large" style={{ background: "#008a00", borderColor: "#008a00", color: "#fff", fontWeight: 800, borderRadius: 10, height: 48, padding: "0 32px", fontSize: 15 }}>
              View More
            </Button>
          </Link>
          <Link href="/compare-university" style={{ textDecoration: "none" }}>
            <Button size="large" icon={<SwapOutlined />} style={{ background: "#ff5500", borderColor: "#ff5500", color: "#fff", fontWeight: 800, borderRadius: 10, height: 48, padding: "0 32px", fontSize: 15 }}>
              Compare Universities
            </Button>
          </Link>
        </Space>

      </div>
    </section>
  );
}

export default Universities;
