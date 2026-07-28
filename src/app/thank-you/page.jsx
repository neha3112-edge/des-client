"use client";

import React from "react";
import Link from "next/link";
import { Button, Card, Typography, Space, Row, Col } from "antd";
import { CheckCircleFilled, HomeOutlined, BookOutlined, PhoneOutlined, SafetyCertificateOutlined } from "@ant-design/icons";

const { Title, Paragraph, Text } = Typography;

export default function ThankYouPage() {
  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", padding: "64px 24px" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <Card
          style={{
            borderRadius: 24,
            boxShadow: "0 20px 60px rgba(0,0,0,0.1)",
            textAlign: "center",
            overflow: "hidden",
          }}
          styles={{ body: { padding: "48px 36px" } }}
        >
          {/* SUCCESS ICON */}
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              background: "#dcfce7",
              color: "#16a34a",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 44,
              marginBottom: 24,
            }}
          >
            <CheckCircleFilled />
          </div>

          <Title level={2} style={{ color: "#093c71", margin: "0 0 12px 0", fontWeight: 900 }}>
            Thank You! Your Request is Received
          </Title>

          <Paragraph style={{ color: "#475569", fontSize: 16, lineHeight: 1.8, maxWidth: 600, margin: "0 auto 32px" }}>
            Our expert education counselor will review your requirements and call you back within <Text strong style={{ color: "#0076ff" }}>24 hours</Text> to provide 100% free guidance.
          </Paragraph>

          {/* NEXT STEPS INFO BOX */}
          <div
            style={{
              background: "#f0f9ff",
              border: "1px solid #bae6fd",
              borderRadius: 16,
              padding: 24,
              marginBottom: 36,
              textAlign: "left",
            }}
          >
            <Title level={5} style={{ color: "#0369a1", marginTop: 0, marginBottom: 16 }}>
              What Happens Next?
            </Title>

            <Row gutter={[16, 16]}>
              {[
                {
                  step: "1",
                  title: "Profile Review",
                  desc: "Counselors verify your academic background and course preference.",
                },
                {
                  step: "2",
                  title: "University Matching",
                  desc: "We shortlist top UGC-DEB approved universities fitting your budget.",
                },
                {
                  step: "3",
                  title: "Free Counseling Call",
                  desc: "Get personalized guidance on admission process and scholarships.",
                },
              ].map((item) => (
                <Col xs={24} md={8} key={item.step}>
                  <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        background: "#0284c7",
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 800,
                        fontSize: 13,
                        flexShrink: 0,
                      }}
                    >
                      {item.step}
                    </div>
                    <div>
                      <Text strong style={{ fontSize: 13, color: "#0f172a", display: "block", marginBottom: 2 }}>
                        {item.title}
                      </Text>
                      <Text style={{ fontSize: 12, color: "#64748b", lineHeight: 1.5 }}>
                        {item.desc}
                      </Text>
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
          </div>

          {/* QUICK HELP / CONTACT */}
          <div style={{ marginBottom: 36 }}>
            <Space size={16} wrap style={{ justifyContent: "center" }}>
              <Text type="secondary" style={{ fontSize: 13 }}>Need urgent assistance?</Text>
              <a href="tel:+917065777755" style={{ color: "#0076ff", fontWeight: 800, fontSize: 14, textDecoration: "none" }}>
                <PhoneOutlined /> Call Us: +91 7065 7777 55
              </a>
            </Space>
          </div>

          {/* ACTION BUTTONS */}
          <Space wrap size={16} style={{ justifyContent: "center" }}>
            <Link href="/">
              <Button
                type="primary"
                size="large"
                icon={<HomeOutlined />}
                style={{
                  borderRadius: 12,
                  height: 48,
                  fontWeight: 800,
                  fontSize: 15,
                  background: "#063b71",
                  borderColor: "#063b71",
                  padding: "0 28px",
                }}
              >
                Back to Home
              </Button>
            </Link>

            <Link href="/online-courses">
              <Button
                size="large"
                icon={<BookOutlined />}
                style={{
                  borderRadius: 12,
                  height: 48,
                  fontWeight: 700,
                  fontSize: 15,
                  padding: "0 28px",
                }}
              >
                Explore Courses
              </Button>
            </Link>

            <Link href="/ugc-deb-approved-universities">
              <Button
                size="large"
                icon={<SafetyCertificateOutlined />}
                style={{
                  borderRadius: 12,
                  height: 48,
                  fontWeight: 700,
                  fontSize: 15,
                  padding: "0 28px",
                }}
              >
                Approved Universities
              </Button>
            </Link>
          </Space>
        </Card>
      </div>
    </div>
  );
}
