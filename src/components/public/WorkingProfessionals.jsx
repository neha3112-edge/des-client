"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Row, Col, Card, Button, Input, Typography, Space, Tag, Pagination, Divider
} from "antd";
import { SearchOutlined } from "@ant-design/icons";

const { Title, Paragraph, Text } = Typography;

const articles = [
  { id: 1, title: "Top Skill Development Courses to Boost Your Resume in 2026", author: "Smriti Grover", date: "June 28, 2026", img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80", excerpt: "Explore top skill development online courses (SWAYAM, NPTEL, Coursera & More) designed to boost your resume and accelerate career growth in 2026.", slug: "top-skill-development-courses-2026" },
  { id: 2, title: "IIM Executive MBA Online 2026: Get a Complete Guide Today!", author: "Harshita Bhaskar", date: "June 26, 2026", img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80", excerpt: "Complete guide on IIM Executive MBA Online programs for working professionals. Fee structures, eligibility, eligibility criteria, and ROI.", slug: "iim-executive-mba-online-2026-guide" },
  { id: 3, title: "Top Data Analytics Courses for Working Professionals in 2026", author: "Jyoti Yadav", date: "June 22, 2026", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80", excerpt: "Best Data Analytics and Data Science online certification courses tailored for working executives seeking high-paying roles.", slug: "top-data-analytics-courses-working-professionals-2026" },
  { id: 4, title: "Top Courses After MBA for High-Paying Jobs in India 2026", author: "Jyoti Kumari", date: "April 9, 2026", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80", excerpt: "Looking to boost your career after completing an MBA? Discover short-term executive certifications and specialized diplomas for 2026.", slug: "top-courses-after-mba-high-paying-jobs-2026" },
  { id: 5, title: "Best Finance Courses for Working Professionals in 2026", author: "Smriti Grover", date: "March 15, 2026", img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80", excerpt: "Upgrade your financial modeling, risk analysis, and corporate finance expertise with top accredited online finance certifications.", slug: "best-finance-courses-working-professionals-2026" },
  { id: 6, title: "Cyber Security Courses with High Career Demand in 2026", author: "Harshita Bhaskar", date: "February 10, 2026", img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80", excerpt: "High demand cyber security and ethical hacking online degree and diploma courses for IT working professionals looking for rapid growth.", slug: "cyber-security-courses-high-demand-2026" },
];

const topCourses = [
  { name: "MBA Distance Education", link: "/courses/mba" },
  { name: "MCA Distance Education", link: "/courses/mca" },
  { name: "MCom Distance Education", link: "/courses/mcom" },
  { name: "MSc Distance Education", link: "/courses/msc" },
  { name: "MA Distance Education", link: "/courses/ma" },
  { name: "BBA Distance Education", link: "/courses/bba" },
  { name: "BCA Distance Education", link: "/courses/bca" },
  { name: "BCom Distance Education", link: "/courses/bcom" },
  { name: "BSc Distance Education", link: "/courses/bsc" },
  { name: "BA Distance Education", link: "/courses/ba" },
];

const sidebarUniversities = [
  { name: "Vivekananda Global University", location: "Rajasthan", img: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=300&q=80", link: "/universities/vgu" },
  { name: "Shoolini University", location: "Himachal Pradesh", img: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=300&q=80", link: "/universities/shoolini" },
  { name: "Jamia Hamdard University", location: "New Delhi", img: "https://images.unsplash.com/photo-1592285850223-8749042f9b41?auto=format&fit=crop&w=300&q=80", link: "/universities/jamia" },
  { name: "Aligarh Muslim University", location: "Uttar Pradesh", img: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=300&q=80", link: "/universities/amu" },
];

export function WorkingProfessionals() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = articles.filter(a =>
    a.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", padding: "32px 0 64px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>

        {/* HERO HEADER */}
        <div style={{ textAlign: "center", maxWidth: 800, margin: "0 auto 40px" }}>
          <Title level={1} style={{ color: "#006bb6", marginBottom: 4 }}>
            Working Professionals Blogs & Articles
          </Title>
          <Title level={3} style={{ color: "#093c71", marginTop: 0, fontWeight: 700 }}>
            For Top-Courses & Best Universities
          </Title>
          <Divider style={{ width: 192, minWidth: 0, borderWidth: 2, borderColor: "#64748b", margin: "0 auto 20px" }} />
          <Paragraph style={{ color: "#475569", fontSize: 14, lineHeight: 1.8 }}>
            This page is dedicated to working professionals. Articles & blogs highlight the most popular skilled courses & leading universities worldwide. We provide <Text strong style={{ color: "#006bb6" }}>direct-to-point</Text> information on Online Working Professional Courses, admissions, and career paths.
          </Paragraph>
        </div>

        <Row gutter={[32, 32]} align="top">

          {/* LEFT: SEARCH + ARTICLES */}
          <Col xs={24} lg={17}>
            <Input
              size="large"
              prefix={<SearchOutlined style={{ color: "#64748b" }} />}
              placeholder="Search here..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{ borderRadius: 24, marginBottom: 28, background: "#e0f2fe", borderColor: "#bae6fd" }}
            />

            <Row gutter={[24, 24]} style={{ marginBottom: 32 }}>
              {filtered.map(item => (
                <Col xs={24} sm={12} key={item.id}>
                  <Card
                    hoverable
                    style={{ borderRadius: 16, overflow: "hidden", height: "100%" }}
                    styles={{ body: { padding: 0, display: "flex", flexDirection: "column" } }}
                    cover={
                      <div style={{ overflow: "hidden", aspectRatio: "16/9" }}>
                        <img src={item.img} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                      </div>
                    }
                  >
                    <div style={{ padding: 20, display: "flex", flexDirection: "column", flex: 1 }}>
                      <Text type="secondary" style={{ fontSize: 11, display: "block", marginBottom: 6 }}>
                        {item.author} /// {item.date}
                      </Text>
                      <Title level={5} style={{ marginTop: 0, marginBottom: 8, lineHeight: 1.4 }}>
                        <Link href={`/blog/${item.slug}`} style={{ textDecoration: "none", color: "#1e293b" }}>{item.title}</Link>
                      </Title>
                      <Paragraph ellipsis={{ rows: 3 }} style={{ color: "#64748b", fontSize: 13, flex: 1, marginBottom: 16 }}>
                        {item.excerpt}
                      </Paragraph>
                      <Link href={`/blog/${item.slug}`} style={{ textDecoration: "none" }}>
                        <Button type="primary" shape="round" size="small" style={{ fontWeight: 700, fontSize: 12 }}>
                          Continue Reading »
                        </Button>
                      </Link>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>

            <div style={{ display: "flex", justifyContent: "center" }}>
              <Pagination current={currentPage} onChange={setCurrentPage} total={140} pageSize={10} showSizeChanger={false} />
            </div>
          </Col>

          {/* RIGHT SIDEBAR */}
          <Col xs={24} lg={7}>
            <Space direction="vertical" size={24} style={{ width: "100%" }}>

              {/* TOP COURSES */}
              <Card
                title={<Text strong style={{ color: "#fff", textTransform: "uppercase", letterSpacing: 1 }}>Top Distance Courses</Text>}
                styles={{ header: { background: "#093c71", borderRadius: "16px 16px 0 0" }, body: { padding: 16 } }}
                style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
              >
                <Space direction="vertical" size={2} style={{ width: "100%" }}>
                  {topCourses.map((c, i) => (
                    <Link key={i} href={c.link} style={{ textDecoration: "none", display: "block", textAlign: "center", padding: "6px 0", color: "#093c71", fontWeight: 700, fontSize: 13, borderBottom: "1px solid #f1f5f9" }}>
                      {c.name}
                    </Link>
                  ))}
                </Space>
                <Link href="/online-courses" style={{ textDecoration: "none" }}>
                  <Button type="primary" block shape="round" style={{ marginTop: 16, fontWeight: 700 }}>View All</Button>
                </Link>
              </Card>

              {/* UNIVERSITIES */}
              <Card
                style={{ borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
                styles={{ body: { padding: 16 } }}
              >
                <Space direction="vertical" size={12} style={{ width: "100%" }}>
                  {sidebarUniversities.map((uni, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, paddingBottom: i < sidebarUniversities.length - 1 ? 12 : 0, borderBottom: i < sidebarUniversities.length - 1 ? "1px solid #f1f5f9" : "none" }}>
                      <img src={uni.img} alt={uni.name} style={{ width: 52, height: 52, borderRadius: 10, objectFit: "cover", flexShrink: 0 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <Text strong style={{ fontSize: 12, display: "block", lineHeight: 1.4 }}>{uni.name}</Text>
                        <Text type="secondary" style={{ fontSize: 11 }}>📍 {uni.location}</Text>
                      </div>
                      <Link href={uni.link} style={{ textDecoration: "none" }}>
                        <Button size="small" type="primary" style={{ borderRadius: 6, fontSize: 11, fontWeight: 700 }}>Explore</Button>
                      </Link>
                    </div>
                  ))}
                </Space>
              </Card>

            </Space>
          </Col>

        </Row>
      </div>
    </div>
  );
}

export default WorkingProfessionals;