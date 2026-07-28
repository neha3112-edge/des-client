"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Row, Col, Card, Button, Select, Table, Typography, Space, Tag
} from "antd";
import {
  CheckCircleFilled, CloseCircleFilled
} from "@ant-design/icons";
import { useModal } from "@/context";

const { Title, Paragraph, Text } = Typography;
const { Option } = Select;

const universities = {
  jain: { name: "Jain University Online", location: "Bangalore, Karnataka", rating: "4.8", reviews: "2,450+", naac: "A++", nirf: "Ranked #26", ugc: "UGC-DEB ✓", fee: "₹25,000–₹40,000/Sem", duration: "2–3 Years", mode: "100% Online", exams: "Remote Proctored", placement: true, emi: true, wes: true, courses: ["MBA", "MCA", "BBA", "BCA", "BCom", "MA"], slug: "jain" },
  lpu: { name: "LPU Online", location: "Phagwara, Punjab", rating: "4.7", reviews: "3,100+", naac: "A++", nirf: "Ranked #16", ugc: "UGC-DEB ✓", fee: "₹20,000–₹35,000/Sem", duration: "2–3 Years", mode: "Online / Distance", exams: "Remote Proctored", placement: true, emi: true, wes: true, courses: ["MBA", "MCA", "BBA", "BCA", "BCom", "BA", "BSc"], slug: "lpu" },
  amity: { name: "Amity University Online", location: "Noida, Uttar Pradesh", rating: "4.6", reviews: "1,900+", naac: "A+", nirf: "Ranked #8", ugc: "UGC-DEB ✓", fee: "₹30,000–₹50,000/Sem", duration: "2–3 Years", mode: "100% Online", exams: "Remote Proctored", placement: true, emi: true, wes: true, courses: ["MBA", "MCA", "BBA", "BCA", "BCom", "MA", "MSc"], slug: "amity" },
  cu: { name: "Chandigarh University Online", location: "Mohali, Punjab", rating: "4.7", reviews: "2,200+", naac: "A+", nirf: "Ranked #26", ugc: "UGC-DEB ✓", fee: "₹18,000–₹30,000/Sem", duration: "2–3 Years", mode: "Distance / Online", exams: "Remote Proctored", placement: true, emi: true, wes: false, courses: ["MBA", "MCA", "BBA", "BCA", "BCom", "BA"], slug: "cu" },
  manipal: { name: "Manipal Online University", location: "Manipal, Karnataka", rating: "4.5", reviews: "1,700+", naac: "A++", nirf: "Ranked #9", ugc: "UGC-DEB ✓", fee: "₹35,000–₹55,000/Sem", duration: "2–3 Years", mode: "100% Online", exams: "Remote Proctored", placement: true, emi: true, wes: true, courses: ["MBA", "MCA", "BBA", "BCA", "BCom"], slug: "manipal" },
};

const uniKeys = Object.keys(universities);

const rowLabels = [
  { label: "Location", key: "location" },
  { label: "NAAC Rating", key: "naac" },
  { label: "NIRF Ranking", key: "nirf" },
  { label: "UGC Approval", key: "ugc" },
  { label: "Fee Per Semester", key: "fee" },
  { label: "Duration", key: "duration" },
  { label: "Mode of Study", key: "mode" },
  { label: "Exam Mode", key: "exams" },
  { label: "Placement Support", key: "placement", bool: true },
  { label: "EMI Options", key: "emi", bool: true },
  { label: "WES Accredited", key: "wes", bool: true },
];

export function CompareUniversity() {
  const { openCounselingModal } = useModal();
  const [selected, setSelected] = useState(["jain", "lpu"]);

  const handleSelect = (pos, val) => {
    const n = [...selected]; n[pos] = val; setSelected(n);
  };

  const u1 = universities[selected[0]];
  const u2 = universities[selected[1]];

  const tableData = rowLabels.map((row, i) => ({
    key: i,
    feature: row.label,
    uni1: row.bool
      ? (u1[row.key] ? <CheckCircleFilled style={{ color: "#10b981", fontSize: 18 }} /> : <CloseCircleFilled style={{ color: "#ef4444", fontSize: 18 }} />)
      : <Text style={{ fontSize: 13 }}>{u1[row.key]}</Text>,
    uni2: row.bool
      ? (u2[row.key] ? <CheckCircleFilled style={{ color: "#10b981", fontSize: 18 }} /> : <CloseCircleFilled style={{ color: "#ef4444", fontSize: 18 }} />)
      : <Text style={{ fontSize: 13 }}>{u2[row.key]}</Text>,
  }));

  const columns = [
    { title: "Feature", dataIndex: "feature", key: "feature", width: "34%", render: t => <Text strong style={{ fontSize: 13 }}>{t}</Text> },
    {
      title: (
        <Space direction="vertical" size={2} style={{ width: "100%" }}>
          <Text strong style={{ color: "#fff", fontSize: 13 }}>{u1.name}</Text>
          <Tag color="gold">{u1.rating} ★</Tag>
        </Space>
      ),
      dataIndex: "uni1", key: "uni1", align: "center",
    },
    {
      title: (
        <Space direction="vertical" size={2} style={{ width: "100%" }}>
          <Text strong style={{ color: "#fff", fontSize: 13 }}>{u2.name}</Text>
          <Tag color="gold">{u2.rating} ★</Tag>
        </Space>
      ),
      dataIndex: "uni2", key: "uni2", align: "center",
    },
  ];

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", paddingBottom: 64 }}>

      {/* HERO */}
      <div style={{ background: "linear-gradient(135deg, #063b71 0%, #0076ff 100%)", padding: "56px 24px", textAlign: "center" }}>
        <Title level={1} style={{ color: "#fff", margin: 0, fontSize: 36, fontWeight: 900, textTransform: "uppercase" }}>
          Compare Universities
        </Title>
        <Paragraph style={{ color: "#c8d8f0", marginTop: 10, fontSize: 15, marginBottom: 0 }}>
          Compare top distance and online universities side-by-side. Find the best fit for your career goals and budget.
        </Paragraph>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "48px 24px 0" }}>

        {/* SELECTORS */}
        <Row gutter={[24, 24]} style={{ marginBottom: 32 }}>
          {[0, 1].map(pos => (
            <Col xs={24} sm={12} key={pos}>
              <div>
                <Text strong style={{ display: "block", marginBottom: 8, color: "#64748b", fontSize: 12, textTransform: "uppercase", letterSpacing: 1 }}>University {pos + 1}</Text>
                <Select
                  value={selected[pos]}
                  onChange={val => handleSelect(pos, val)}
                  size="large"
                  style={{ width: "100%", borderRadius: 12 }}
                >
                  {uniKeys.map(k => <Option key={k} value={k}>{universities[k].name}</Option>)}
                </Select>
              </div>
            </Col>
          ))}
        </Row>

        {/* COMPARISON TABLE */}
        <Card style={{ borderRadius: 16, boxShadow: "0 4px 24px rgba(0,0,0,0.08)", marginBottom: 32, overflow: "hidden" }} styles={{ body: { padding: 0 } }}>
          <Table
            dataSource={tableData}
            columns={columns}
            pagination={false}
            bordered
            rowClassName={(_, i) => i % 2 === 0 ? "" : "ant-table-row-alt"}
            style={{ fontSize: 13 }}
            onHeaderRow={() => ({ style: { background: "#093c71" } })}
          />
          {/* Courses row */}
          <div style={{ padding: "16px 24px", borderTop: "1px solid #f0f0f0", background: "#fafafa" }}>
            <Row gutter={[16, 0]}>
              <Col span={8}>
                <Text strong style={{ fontSize: 13 }}>Courses Offered</Text>
              </Col>
              <Col span={8} style={{ textAlign: "center" }}>
                <Space wrap size={[6, 6]}>
                  {u1.courses.map(c => <Tag key={c} color="blue">{c}</Tag>)}
                </Space>
              </Col>
              <Col span={8} style={{ textAlign: "center" }}>
                <Space wrap size={[6, 6]}>
                  {u2.courses.map(c => <Tag key={c} color="blue">{c}</Tag>)}
                </Space>
              </Col>
            </Row>
          </div>
          {/* CTA row */}
          <div style={{ padding: "16px 24px", borderTop: "1px solid #f0f0f0" }}>
            <Row gutter={[16, 0]}>
              <Col span={8}><Text strong style={{ fontSize: 13 }}>Action</Text></Col>
              <Col span={8} style={{ textAlign: "center" }}>
                <Button type="primary" size="middle" onClick={openCounselingModal} style={{ borderRadius: 8, fontWeight: 700 }}>
                  Apply to {u1.name.split(" ")[0]}
                </Button>
              </Col>
              <Col span={8} style={{ textAlign: "center" }}>
                <Button type="primary" size="middle" onClick={openCounselingModal} style={{ borderRadius: 8, fontWeight: 700 }}>
                  Apply to {u2.name.split(" ")[0]}
                </Button>
              </Col>
            </Row>
          </div>
        </Card>

        {/* HELP CTA */}
        <Card style={{ background: "#063b71", border: "none", borderRadius: 16, textAlign: "center", body: { padding: 48  } }}>
          <Title level={3} style={{ color: "#fff", marginTop: 0, marginBottom: 8 }}>Still Confused? Get Expert Guidance</Title>
          <Paragraph style={{ color: "#94a3b8", marginBottom: 28 }}>
            Our counselors compare your profile and recommend the best-fit university — completely free!
          </Paragraph>
          <Button
            size="large"
            onClick={openCounselingModal}
            style={{ background: "#facc15", borderColor: "#facc15", color: "#1e293b", fontWeight: 800, borderRadius: 12, height: 48, padding: "0 36px", fontSize: 15 }}
          >
            Get Free Comparison Counseling
          </Button>
        </Card>

      </div>
    </div>
  );
}

export default CompareUniversity;
