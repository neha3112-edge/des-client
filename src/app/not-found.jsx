"use client";

import React from "react";
import Link from "next/link";
import { Button, Typography, Space } from "antd";
import { HomeOutlined, ArrowLeftOutlined, SearchOutlined } from "@ant-design/icons";

const { Title, Paragraph, Text } = Typography;

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8fafc 0%, #e0f2fe 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div style={{ textAlign: "center", maxWidth: 540 }}>

        {/* 404 BIG NUMBER */}
        <div
          style={{
            fontSize: "clamp(100px, 20vw, 160px)",
            fontWeight: 900,
            lineHeight: 1,
            background: "linear-gradient(135deg, #063b71, #0076ff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: 0,
            letterSpacing: -4,
          }}
        >
          404
        </div>

        {/* ICON */}
        <div style={{ fontSize: 56, marginBottom: 16 }}>🔍</div>

        <Title level={2} style={{ color: "#1e293b", marginTop: 0, marginBottom: 8, fontWeight: 900 }}>
          Page Not Found
        </Title>
        <Paragraph style={{ color: "#64748b", fontSize: 15, lineHeight: 1.8, marginBottom: 36 }}>
          Oops! The page you are looking for doesn't exist or may have been moved.
          Let's get you back on track.
        </Paragraph>

        <Space wrap size={12} style={{ justifyContent: "center" }}>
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
              Go to Homepage
            </Button>
          </Link>
          <Link href="/courses/mba">
            <Button
              size="large"
              icon={<SearchOutlined />}
              style={{
                borderRadius: 12,
                height: 48,
                fontWeight: 700,
                fontSize: 15,
                padding: "0 28px",
              }}
            >
              Browse Courses
            </Button>
          </Link>
        </Space>

        {/* QUICK LINKS */}
        <div style={{ marginTop: 40, paddingTop: 32, borderTop: "1px solid #e2e8f0" }}>
          <Text type="secondary" style={{ fontSize: 13, display: "block", marginBottom: 12 }}>
            Popular Pages
          </Text>
          <Space wrap size={[12, 8]} style={{ justifyContent: "center" }}>
            {[
              { label: "About Us", href: "/about-us" },
              { label: "Reviews", href: "/reviews" },
              { label: "Contact", href: "/contact" },
              { label: "UGC-DEB Universities", href: "/ugc-deb-approved-universities" },
              { label: "Free Counseling", href: "/book-free-counseling" },
            ].map((item) => (
              <Link key={item.href} href={item.href}
                style={{ color: "#0076ff", fontSize: 13, fontWeight: 600, textDecoration: "none", border: "1px solid #bae6fd", padding: "4px 14px", borderRadius: 20, display: "inline-block" }}>
                {item.label}
              </Link>
            ))}
          </Space>
        </div>

      </div>
    </div>
  );
}
