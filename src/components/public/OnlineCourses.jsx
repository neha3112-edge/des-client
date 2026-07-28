"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Row, Col, Card, Button, Input, Radio, Typography, Space, Tag, Alert, Divider
} from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { useModal } from "@/context";

const { Title, Paragraph, Text } = Typography;

const allCourses = [
  { name: "MBA Distance Education", slug: "mba", level: "PG", duration: "2 Years", fee: "₹15,000–₹45,000/Sem", category: "Management" },
  { name: "MCA Distance Education", slug: "mca", level: "PG", duration: "2 Years", fee: "₹12,000–₹35,000/Sem", category: "Technology" },
  { name: "MCom Distance Education", slug: "mcom", level: "PG", duration: "2 Years", fee: "₹10,000–₹25,000/Sem", category: "Commerce" },
  { name: "MSc Distance Education", slug: "msc", level: "PG", duration: "2 Years", fee: "₹10,000–₹28,000/Sem", category: "Science" },
  { name: "MA Distance Education", slug: "ma", level: "PG", duration: "2 Years", fee: "₹8,000–₹20,000/Sem", category: "Arts" },
  { name: "BBA Distance Education", slug: "bba", level: "UG", duration: "3 Years", fee: "₹10,000–₹25,000/Sem", category: "Management" },
  { name: "BCA Distance Education", slug: "bca", level: "UG", duration: "3 Years", fee: "₹10,000–₹22,000/Sem", category: "Technology" },
  { name: "BCom Distance Education", slug: "bcom", level: "UG", duration: "3 Years", fee: "₹8,000–₹18,000/Sem", category: "Commerce" },
  { name: "BSc Distance Education", slug: "bsc", level: "UG", duration: "3 Years", fee: "₹8,000–₹18,000/Sem", category: "Science" },
  { name: "BA Distance Education", slug: "ba", level: "UG", duration: "3 Years", fee: "₹5,000–₹15,000/Sem", category: "Arts" },
  { name: "MSW Distance Education", slug: "msw", level: "PG", duration: "2 Years", fee: "₹8,000–₹20,000/Sem", category: "Social Work" },
  { name: "MJMC Distance Education", slug: "mjmc", level: "PG", duration: "2 Years", fee: "₹10,000–₹25,000/Sem", category: "Media" },
  { name: "MLIS Distance Education", slug: "mlis", level: "PG", duration: "1–2 Years", fee: "₹8,000–₹18,000/Sem", category: "Library" },
  { name: "BSW Distance Education", slug: "bsw", level: "UG", duration: "3 Years", fee: "₹6,000–₹14,000/Sem", category: "Social Work" },
  { name: "BJMC Distance Education", slug: "bjmc", level: "UG", duration: "3 Years", fee: "₹8,000–₹18,000/Sem", category: "Media" },
  { name: "BLIS Distance Education", slug: "blis", level: "UG", duration: "1 Year", fee: "₹5,000–₹12,000/Sem", category: "Library" },
  { name: "PG Diploma Distance Education", slug: "pg-diploma", level: "PG Diploma", duration: "1 Year", fee: "₹8,000–₹20,000/Sem", category: "Management" },
  { name: "PGDM Distance Education", slug: "pgdm", level: "PG Diploma", duration: "2 Years", fee: "₹20,000–₹50,000/Sem", category: "Management" },
  { name: "EMBA Distance Education", slug: "emba", level: "PG", duration: "1–2 Years", fee: "₹30,000–₹70,000/Sem", category: "Management" },
  { name: "MSc IT Distance Education", slug: "msc-it", level: "PG", duration: "2 Years", fee: "₹12,000–₹30,000/Sem", category: "Technology" },
];

const levelColors = { "UG": "blue", "PG": "purple", "PG Diploma": "orange" };
const levels = ["All", "UG", "PG", "PG Diploma"];
const categories = ["All", "Management", "Technology", "Commerce", "Science", "Arts", "Media", "Social Work", "Library"];

export function OnlineCourses() {
  const { openCounselingModal } = useModal();
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("All");
  const [category, setCategory] = useState("All");

  const filtered = allCourses.filter(c => {
    return (
      c.name.toLowerCase().includes(search.toLowerCase()) &&
      (level === "All" || c.level === level) &&
      (category === "All" || c.category === category)
    );
  });

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", paddingBottom: 64 }}>

      {/* HERO */}
      <div style={{ background: "linear-gradient(135deg, #063b71 0%, #0076ff 100%)", padding: "56px 24px", textAlign: "center" }}>
        <Title level={1} style={{ color: "#fff", margin: 0, fontSize: 36, fontWeight: 900, textTransform: "uppercase" }}>
          Online & Distance Courses
        </Title>
        <Paragraph style={{ color: "#c8d8f0", marginTop: 10, fontSize: 15, marginBottom: 0 }}>
          Explore all UGC-DEB approved online and distance education degree programs for 2026 admissions.
        </Paragraph>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px 0" }}>

        {/* SEARCH */}
        <Input
          size="large"
          prefix={<SearchOutlined style={{ color: "#94a3b8" }} />}
          placeholder="Search courses..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ borderRadius: 10, marginBottom: 20 }}
        />

        {/* LEVEL FILTER */}
        <div style={{ marginBottom: 12 }}>
          <Text strong style={{ marginRight: 12, color: "#64748b" }}>Level:</Text>
          <Radio.Group value={level} onChange={e => setLevel(e.target.value)} size="middle" buttonStyle="solid">
            {levels.map(l => <Radio.Button key={l} value={l}>{l}</Radio.Button>)}
          </Radio.Group>
        </div>

        {/* CATEGORY FILTER */}
        <div style={{ marginBottom: 32 }}>
          <Text strong style={{ marginRight: 12, color: "#64748b" }}>Category:</Text>
          <Space wrap size={[8, 8]}>
            {categories.map(c => (
              <Tag.CheckableTag
                key={c}
                checked={category === c}
                onChange={() => setCategory(c)}
                style={{ fontSize: 13, padding: "3px 12px", borderRadius: 8, border: "1px solid", borderColor: category === c ? "#0076ff" : "#d1d5db" }}
              >
                {c}
              </Tag.CheckableTag>
            ))}
          </Space>
        </div>

        {/* COURSE GRID */}
        {filtered.length === 0 ? (
          <Alert message="No courses found. Try a different search." type="info" showIcon style={{ borderRadius: 12 }} />
        ) : (
          <Row gutter={[24, 24]}>
            {filtered.map((course, idx) => (
              <Col xs={24} sm={12} lg={8} key={idx}>
                <Card
                  hoverable
                  style={{ borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", height: "100%" }}
                  styles={{ body: { padding: 24, display: "flex", flexDirection: "column", height: "100%" } }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                    <Title level={5} style={{ marginBottom: 0, marginTop: 0, lineHeight: 1.4, flex: 1, paddingRight: 8, fontSize: 14 }}>{course.name}</Title>
                    <Tag color={levelColors[course.level]} style={{ flexShrink: 0, fontWeight: 700 }}>{course.level}</Tag>
                  </div>
                  <Space direction="vertical" size={6} style={{ marginBottom: "auto", paddingBottom: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <Text type="secondary" style={{ fontSize: 12 }}>Duration:</Text>
                      <Text strong style={{ fontSize: 12 }}>{course.duration}</Text>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <Text type="secondary" style={{ fontSize: 12 }}>Semester Fee:</Text>
                      <Text strong style={{ fontSize: 12, color: "#059669" }}>{course.fee}</Text>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <Text type="secondary" style={{ fontSize: 12 }}>Category:</Text>
                      <Text strong style={{ fontSize: 12 }}>{course.category}</Text>
                    </div>
                  </Space>
                  <Row gutter={8} style={{ marginTop: 16 }}>
                    <Col span={12}>
                      <Link href={`/courses/${course.slug}`} style={{ textDecoration: "none" }}>
                        <Button block size="middle" style={{ borderRadius: 8, fontWeight: 700, borderColor: "#0076ff", color: "#0076ff" }}>
                          View Details
                        </Button>
                      </Link>
                    </Col>
                    <Col span={12}>
                      <Button block type="primary" size="middle" onClick={openCounselingModal} style={{ borderRadius: 8, fontWeight: 700 }}>
                        Apply Now
                      </Button>
                    </Col>
                  </Row>
                </Card>
              </Col>
            ))}
          </Row>
        )}

      </div>
    </div>
  );
}

export default OnlineCourses;
