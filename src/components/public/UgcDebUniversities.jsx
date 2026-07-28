"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Row, Col, Card, Button, Input, Select, Typography, Space, Tag, Divider, Alert
} from "antd";
import {
  SearchOutlined, EnvironmentOutlined, CheckCircleFilled, SafetyCertificateOutlined
} from "@ant-design/icons";
import { useModal } from "@/context";

const { Title, Paragraph, Text } = Typography;
const { Option } = Select;

const universities = [
  { name: "Jain University Online", location: "Bangalore, Karnataka", naac: "A++", type: "Private Deemed", slug: "jain" },
  { name: "LPU Online", location: "Phagwara, Punjab", naac: "A++", type: "Private", slug: "lpu" },
  { name: "Amity University Online", location: "Noida, UP", naac: "A+", type: "Private Deemed", slug: "amity" },
  { name: "Chandigarh University", location: "Mohali, Punjab", naac: "A+", type: "Private", slug: "cu" },
  { name: "Manipal Online University", location: "Manipal, Karnataka", naac: "A++", type: "Private Deemed", slug: "manipal" },
  { name: "Shoolini University", location: "Solan, Himachal Pradesh", naac: "A+", type: "Private Deemed", slug: "shoolini" },
  { name: "VGU Online", location: "Jaipur, Rajasthan", naac: "A+", type: "Private", slug: "vgu" },
  { name: "Sharda University", location: "Greater Noida, UP", naac: "A+", type: "Private", slug: "sharda" },
  { name: "Jamia Hamdard University", location: "New Delhi", naac: "A++", type: "Deemed", slug: "jamia" },
  { name: "DY Patil University", location: "Pune, Maharashtra", naac: "A", type: "Deemed", slug: "dypatil" },
  { name: "Vignan University", location: "Guntur, Andhra Pradesh", naac: "A", type: "Private Deemed", slug: "vignan" },
  { name: "Shobhit University", location: "Meerut, UP", naac: "A", type: "Private", slug: "shobhit" },
  { name: "IGNOU", location: "New Delhi (National)", naac: "A++", type: "Central", slug: "ignou" },
  { name: "Uttaranchal University", location: "Dehradun, Uttarakhand", naac: "A+", type: "Private", slug: "uttaranchal" },
  { name: "Mangalayatan University", location: "Aligarh, UP", naac: "A", type: "Private", slug: "mangalayatan" },
  { name: "Sikkim Manipal University", location: "Gangtok, Sikkim", naac: "A", type: "Private", slug: "smu" },
  { name: "Kurukshetra University", location: "Kurukshetra, Haryana", naac: "A+", type: "State", slug: "kurukshetra" },
  { name: "Andhra University", location: "Visakhapatnam, AP", naac: "A+", type: "State", slug: "andhra" },
  { name: "Aligarh Muslim University", location: "Aligarh, UP", naac: "A++", type: "Central", slug: "amu" },
  { name: "Bangalore University", location: "Bangalore, Karnataka", naac: "A+", type: "State", slug: "bangalore" },
];

const naacColor = { "A++": "green", "A+": "blue", "A": "orange" };
const typeFilters = ["All", "Private", "State", "Central", "Deemed"];

export function UgcDebUniversities() {
  const { openCounselingModal } = useModal();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");

  const filtered = universities.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.location.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "All" || u.type.includes(typeFilter);
    return matchSearch && matchType;
  });

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", paddingBottom: 64 }}>

      {/* HERO */}
      <div style={{ background: "linear-gradient(135deg, #063b71 0%, #0076ff 100%)", padding: "56px 24px", textAlign: "center" }}>
        <Title level={1} style={{ color: "#fff", margin: 0, fontSize: 36, fontWeight: 900, textTransform: "uppercase" }}>
          UGC-DEB Approved Universities
        </Title>
        <Paragraph style={{ color: "#c8d8f0", marginTop: 10, fontSize: 15, marginBottom: 0 }}>
          Complete list of UGC Distance Education Bureau approved universities for valid distance & online education degrees.
        </Paragraph>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px 0" }}>

        {/* SEARCH + FILTER */}
        <Row gutter={[16, 16]} style={{ marginBottom: 32 }} align="middle">
          <Col xs={24} sm={14}>
            <Input
              size="large"
              prefix={<SearchOutlined style={{ color: "#94a3b8" }} />}
              placeholder="Search university or location..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ borderRadius: 10 }}
            />
          </Col>
          <Col xs={24} sm={10}>
            <Select
              value={typeFilter}
              onChange={setTypeFilter}
              size="large"
              style={{ width: "100%" }}
              placeholder="Filter by type"
            >
              {typeFilters.map(f => <Option key={f} value={f}>{f === "All" ? "All University Types" : `${f} Universities`}</Option>)}
            </Select>
          </Col>
        </Row>

        {/* UNIVERSITIES GRID */}
        <Row gutter={[24, 24]} style={{ marginBottom: 40 }}>
          {filtered.length === 0 ? (
            <Col span={24}>
              <Alert message={`No universities found for "${search}"`} type="info" showIcon style={{ borderRadius: 12 }} />
            </Col>
          ) : filtered.map((uni, idx) => (
            <Col xs={24} sm={12} lg={8} key={idx}>
              <Card
                hoverable
                style={{ borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", height: "100%" }}
                styles={{ body: { padding: 24, display: "flex", flexDirection: "column", height: "100%" } }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <div style={{ flex: 1, paddingRight: 8 }}>
                    <Title level={5} style={{ marginBottom: 4, marginTop: 0, lineHeight: 1.3, fontSize: 14 }}>{uni.name}</Title>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      <EnvironmentOutlined style={{ marginRight: 4 }} />{uni.location}
                    </Text>
                  </div>
                  <Tag color={naacColor[uni.naac]} style={{ flexShrink: 0, fontWeight: 700 }}>NAAC {uni.naac}</Tag>
                </div>
                <Space size={[6, 6]} wrap style={{ marginBottom: "auto", paddingBottom: 16 }}>
                  <Tag color="blue" style={{ fontWeight: 700 }}>UGC-DEB ✓</Tag>
                  <Tag color="default">{uni.type}</Tag>
                </Space>
                <Row gutter={8} style={{ marginTop: 16 }}>
                  <Col span={12}>
                    <Link href={`/universities/${uni.slug}`} style={{ textDecoration: "none" }}>
                      <Button block size="middle" style={{ borderRadius: 8, fontWeight: 700, borderColor: "#0076ff", color: "#0076ff" }}>
                        View Details
                      </Button>
                    </Link>
                  </Col>
                  <Col span={12}>
                    <Button
                      block type="primary" size="middle"
                      onClick={openCounselingModal}
                      style={{ borderRadius: 8, fontWeight: 700 }}
                    >
                      Apply Now
                    </Button>
                  </Col>
                </Row>
              </Card>
            </Col>
          ))}
        </Row>

        {/* INFO CARD */}
        <Card style={{ borderRadius: 16, background: "#eff6ff", border: "1px solid #bfdbfe", boxShadow: "none", body: { padding: 36  } }}>
          <Title level={4} style={{ color: "#093c71", marginTop: 0, marginBottom: 20 }}>What is UGC-DEB Approval?</Title>
          <Row gutter={[16, 16]}>
            {[
              "Degrees from UGC-DEB approved universities are 100% valid for jobs in India and abroad.",
              "Equivalent to regular degrees for UPSC, government sector, and higher education.",
              "UGC DEB periodically audits and updates the list of entitled institutions.",
              "Always verify university UGC-DEB entitlement before enrolling.",
            ].map((p, i) => (
              <Col xs={24} sm={12} key={i}>
                <Space align="start">
                  <CheckCircleFilled style={{ color: "#10b981", fontSize: 15, marginTop: 2 }} />
                  <Text style={{ color: "#1e40af", fontSize: 13, lineHeight: 1.7 }}>{p}</Text>
                </Space>
              </Col>
            ))}
          </Row>
        </Card>

      </div>
    </div>
  );
}

export default UgcDebUniversities;
