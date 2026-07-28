"use client";

import React, { useState } from "react";
import { Input, Button, Carousel, Row, Col, Typography, Space } from "antd";
import { SearchOutlined, PhoneOutlined } from "@ant-design/icons";
import Link from "next/link";
import { useModal } from "@/context";
import { HERO_CAROUSEL_UNIVERSITIES } from "@/data/universities";

const { Search } = Input;
const { Title, Text } = Typography;

const pillars = [
  {
    href: "/courses/mba",
    label: "Top 10 MBA Universities",
    sub: "in India",
    color: "#38bdf8",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 21h18M3 7v14M21 7v14M6 7v14M18 7v14M10 7v14M14 7v14M3 7l9-4 9 4" />
      </svg>
    ),
  },
  {
    href: "/ugc-deb-approved-universities",
    label: "UGC-DEB Approved",
    sub: "Universities 2026",
    color: "#fbbf24",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
      </svg>
    ),
  },
  {
    href: "/courses/mca",
    label: "Top 10 MCA Universities",
    sub: "in India",
    color: "#34d399",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
      </svg>
    ),
  },
  {
    href: "/universities",
    label: "NIRF Ranked",
    sub: "Universities 2026",
    color: "#f87171",
    icon: <span style={{ fontWeight: 900, fontSize: 14, color: "#f87171", letterSpacing: -1 }}>nirf</span>,
  },
];

export function Hero() {
  const [searchQuery, setSearchQuery] = useState("");
  const { openCounselingModal } = useModal();

  const handleSearch = (value) => {
    const query = typeof value === "string" ? value : searchQuery;
    if (query.trim()) {
      window.location.href = `/courses?search=${encodeURIComponent(query)}`;
    }
  };

  return (
    <div style={{ background: "linear-gradient(to bottom, #0b3869, #052144)", color: "#fff", paddingTop: 24, paddingBottom: 0 }}>
      {/* CSS for search bar pill shape */}
      <style>{`
        .des-hero-search-bar .ant-input-group-wrapper { border-radius: 9999px !important; }
        .des-hero-search-bar .ant-input-wrapper { border-radius: 9999px !important; overflow: hidden !important; background: #fff !important; }
        .des-hero-search-bar .ant-input-affix-wrapper { background: #fff !important; border-color: #fff !important; height: 50px !important; padding-left: 20px !important; border-radius: 9999px 0 0 9999px !important; }
        .des-hero-search-bar .ant-input { background: transparent !important; color: #0f172a !important; font-size: 15px !important; font-weight: 500 !important; }
        .des-hero-search-bar .ant-input::placeholder { color: #64748b !important; }
        .des-hero-search-bar .ant-input-group-addon { background: transparent !important; }
        .des-hero-search-bar .ant-btn-primary { background-color: #ff5b00 !important; border-color: #ff5b00 !important; height: 50px !important; padding: 0 28px !important; border-radius: 0 9999px 9999px 0 !important; box-shadow: none !important; }
        .des-hero-search-bar .ant-btn-primary:hover { background-color: #e04b00 !important; border-color: #e04b00 !important; }
      `}</style>

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <Row gutter={[40, 32]} align="middle">

          {/* LEFT: TEXT + SEARCH + PILLARS */}
          <Col xs={24} lg={14}>
            <Text style={{ color: "#fff", fontWeight: 900, fontSize: 14, letterSpacing: 1, display: "block", marginBottom: 4 }}>
              #India'sTopReliable
            </Text>
            <Title level={1} style={{ color: "#fff", fontWeight: 900, textTransform: "uppercase", lineHeight: 1.15, marginTop: 0, marginBottom: 8 }}>
              DISTANCE <span style={{ color: "#38bdf8" }}>EDUCATION SCHOOL</span>
            </Title>
            <Text style={{ color: "#e2e8f0", fontSize: 16, display: "block", marginBottom: 28 }}>
              We Simplify the Process of Earning an Online & Distance Degree.
            </Text>

            {/* SEARCH */}
            <div style={{ maxWidth: 600, marginBottom: 32 }} className="des-hero-search-bar">
              <Search
                placeholder="Search Course & University e.g. BA MBA MA BBA"
                allowClear
                enterButton={<Button type="primary" icon={<SearchOutlined style={{ fontSize: 20, color: "#fff" }} />} />}
                size="large"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onSearch={handleSearch}
              />
            </div>

            {/* 4 PILLARS */}
            <Row gutter={[16, 16]} style={{ paddingBottom: 24 }}>
              {pillars.map((p, i) => (
                <Col xs={12} sm={6} key={i}>
                  <Link href={p.href} style={{ textDecoration: "none", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
                    <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 8, color: p.color }}>
                      {p.icon}
                    </div>
                    <Text strong style={{ color: "#fff", fontSize: 11, display: "block", lineHeight: 1.3 }}>{p.label}</Text>
                    <Text style={{ color: "#cbd5e1", fontSize: 10, display: "block" }}>{p.sub}</Text>
                    <div style={{ width: "100%", height: 2, background: "rgba(255,255,255,0.25)", borderRadius: 2, marginTop: 10 }} />
                  </Link>
                </Col>
              ))}
            </Row>
          </Col>

          {/* RIGHT: VIDEO CARD */}
          <Col xs={24} lg={10} style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ width: "100%", maxWidth: 420, background: "#0f172a", borderRadius: 16, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <div style={{ position: "relative", aspectRatio: "16/9" }}>
                <iframe
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }}
                  src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?controls=1&modestbranding=1"
                  title="Distance Education Counseling Guidance"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <button
                onClick={openCounselingModal}
                style={{ width: "100%", background: "#d99b00", border: "none", color: "#fff", fontWeight: 900, fontSize: 14, padding: "12px 16px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
              >
                <PhoneOutlined style={{ fontSize: 18 }} />
                <span>: Book 100% Free Counseling Now</span>
              </button>
            </div>
          </Col>

        </Row>
      </div>

      {/* BOTTOM: UNIVERSITY CAROUSEL RIBBON */}
      <div style={{ marginTop: 24 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "inline-block", background: "#ff5b00", color: "#fff", fontWeight: 900, fontSize: 13, padding: "6px 24px", borderRadius: "10px 10px 0 0", textTransform: "uppercase", letterSpacing: 1 }}>
            Top Leading – Universities
          </div>
        </div>
        <div style={{ background: "#e2e8f0", padding: "12px 0", borderTop: "1px solid #cbd5e1" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
            <Carousel autoplay autoplaySpeed={2500} dots={false} slidesToShow={6} slidesToScroll={1}
              responsive={[
                { breakpoint: 1280, settings: { slidesToShow: 5 } },
                { breakpoint: 1024, settings: { slidesToShow: 4 } },
                { breakpoint: 768, settings: { slidesToShow: 3 } },
                { breakpoint: 480, settings: { slidesToShow: 2 } },
              ]}
            >
              {HERO_CAROUSEL_UNIVERSITIES.map((logo, idx) => (
                <div key={idx} style={{ padding: "0 6px" }}>
                  <div style={{ background: "#fff", borderRadius: 10, padding: "8px 10px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #e2e8f0", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", height: 64 }}>
                    <Text strong style={{ fontSize: 11, color: "#1e293b", display: "block", lineHeight: 1.3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", width: "100%" }}>{logo.name}</Text>
                    <span style={{ fontSize: 9, fontWeight: 700, marginTop: 4, padding: "1px 8px", borderRadius: 10, background: logo.bg, color: logo.color, whiteSpace: "nowrap" }}>{logo.tag}</span>
                  </div>
                </div>
              ))}
            </Carousel>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Hero;
