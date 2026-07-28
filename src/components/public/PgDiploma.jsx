"use client";

import React from "react";
import {
  Row, Col, Card, Button, Table, Typography, Space, Tag, Divider
} from "antd";
import { CheckCircleFilled } from "@ant-design/icons";
import { useModal } from "@/context";

const { Title, Paragraph, Text } = Typography;

const programs = [
  { name: "PG Diploma in Management", short: "PGDM", duration: "1–2 Years", fee: "₹20,000–₹50,000/Sem", eligibility: "Graduation (50%)" },
  { name: "PG Diploma in Business Administration", short: "PGDBA", duration: "1 Year", fee: "₹15,000–₹35,000/Sem", eligibility: "Graduation in any stream" },
  { name: "PG Diploma in Computer Applications", short: "PGDCA", duration: "1 Year", fee: "₹12,000–₹28,000/Sem", eligibility: "Graduation with Maths/IT" },
  { name: "PG Diploma in HR Management", short: "PGDHRM", duration: "1 Year", fee: "₹12,000–₹30,000/Sem", eligibility: "Graduation (45%)" },
  { name: "PG Diploma in Marketing Management", short: "PGDMM", duration: "1 Year", fee: "₹12,000–₹28,000/Sem", eligibility: "Graduation in Commerce/Management" },
  { name: "PG Diploma in Finance", short: "PGDF", duration: "1 Year", fee: "₹15,000–₹35,000/Sem", eligibility: "Graduation (50%)" },
  { name: "PG Diploma in Journalism & Mass Communication", short: "PGDJMC", duration: "1 Year", fee: "₹10,000–₹22,000/Sem", eligibility: "Graduation in any stream" },
  { name: "PG Diploma in Library Science", short: "PGDLIS", duration: "1 Year", fee: "₹8,000–₹18,000/Sem", eligibility: "Graduation in any stream" },
];

const whyPoints = [
  "Shorter duration than a full master's degree",
  "Lower fee with the same career value",
  "Industry-specific specializations available",
  "Valid for promotions and salary hikes",
  "Can be pursued while working full-time",
];

export function PgDiploma() {
  const { openCounselingModal } = useModal();

  const columns = [
    { title: "Program Name", dataIndex: "name", key: "name", render: t => <Text strong style={{ fontSize: 13 }}>{t}</Text> },
    { title: "Short Form", dataIndex: "short", key: "short", align: "center", render: t => <Tag color="blue" style={{ fontWeight: 700 }}>{t}</Tag> },
    { title: "Duration", dataIndex: "duration", key: "duration", align: "center", render: t => <Text style={{ fontSize: 13 }}>{t}</Text> },
    { title: "Fee / Sem", dataIndex: "fee", key: "fee", align: "center", render: t => <Text strong style={{ color: "#059669", fontSize: 13 }}>{t}</Text> },
    { title: "Eligibility", dataIndex: "eligibility", key: "eligibility", align: "center", render: t => <Text style={{ fontSize: 12 }}>{t}</Text> },
    {
      title: "Action", key: "action", align: "center",
      render: () => (
        <Button size="small" type="primary" onClick={openCounselingModal} style={{ borderRadius: 6, fontWeight: 700, fontSize: 12 }}>
          Apply
        </Button>
      )
    },
  ];

  const tableData = programs.map((p, i) => ({ ...p, key: i }));

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", paddingBottom: 64 }}>

      {/* HERO */}
      <div style={{ background: "linear-gradient(135deg, #063b71 0%, #0076ff 100%)", padding: "56px 24px", textAlign: "center" }}>
        <Title level={1} style={{ color: "#fff", margin: 0, fontSize: 36, fontWeight: 900, textTransform: "uppercase" }}>
          PG Diploma in Distance Education
        </Title>
        <Paragraph style={{ color: "#c8d8f0", marginTop: 10, fontSize: 15, marginBottom: 0 }}>
          Explore UGC-DEB approved Post Graduate Diploma programs through distance and online mode. 1–2 year programs with industry-relevant curriculum.
        </Paragraph>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "48px 24px 0" }}>

        {/* KEY FACTS */}
        <Row gutter={[24, 24]} style={{ marginBottom: 48 }}>
          {[
            { label: "Duration", value: "1–2 Years" },
            { label: "Eligibility", value: "Graduation" },
            { label: "Mode", value: "Distance / Online" },
            { label: "Approved By", value: "UGC-DEB" },
          ].map((f, i) => (
            <Col xs={12} sm={6} key={i}>
              <Card style={{ background: "#093c71", border: "none", borderRadius: 14, textAlign: "center" }} styles={{ body: { padding: "28px 16px" } }}>
                <div style={{ fontSize: 20, fontWeight: 900, color: "#fff", marginBottom: 4 }}>{f.value}</div>
                <Text style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600 }}>{f.label}</Text>
              </Card>
            </Col>
          ))}
        </Row>

        {/* PROGRAMS TABLE */}
        <Card
          title={<Text strong style={{ color: "#fff", fontSize: 15 }}>Available PG Diploma Programs 2026</Text>}
          styles={{ header: { background: "#093c71", borderRadius: "16px 16px 0 0" }, body: { padding: 0 } }}
          style={{ borderRadius: 16, boxShadow: "0 4px 24px rgba(0,0,0,0.08)", marginBottom: 48, overflow: "hidden" }}
        >
          <Table
            dataSource={tableData}
            columns={columns}
            pagination={false}
            scroll={{ x: 700 }}
          />
        </Card>

        {/* WHY + CTA */}
        <Row gutter={[32, 32]}>
          <Col xs={24} lg={12}>
            <Card style={{ borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", height: "100%" }} styles={{ body: { padding: 32 } }}>
              <Title level={4} style={{ color: "#093c71", marginTop: 0, marginBottom: 20 }}>Why Choose a PG Diploma?</Title>
              <Space direction="vertical" size={12} style={{ width: "100%" }}>
                {whyPoints.map((p, i) => (
                  <Space key={i} align="start">
                    <CheckCircleFilled style={{ color: "#10b981", fontSize: 15, marginTop: 2 }} />
                    <Text style={{ color: "#475569", lineHeight: 1.7 }}>{p}</Text>
                  </Space>
                ))}
              </Space>
            </Card>
          </Col>
          <Col xs={24} lg={12}>
            <Card style={{ background: "#0076ff", border: "none", borderRadius: 16, textAlign: "center", height: "100%" }} styles={{ body: { padding: 40, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" } }}>
              <Title level={4} style={{ color: "#fff", marginTop: 0, marginBottom: 12 }}>Not Sure Which Program?</Title>
              <Paragraph style={{ color: "#bfdbfe", marginBottom: 28 }}>
                Our counselors help you pick the right PG Diploma based on your background and career goals.
              </Paragraph>
              <Button
                size="large"
                onClick={openCounselingModal}
                style={{ background: "#fff", color: "#0076ff", fontWeight: 800, borderRadius: 12, height: 48, padding: "0 36px", border: "none", fontSize: 15 }}
              >
                Get Free Counseling
              </Button>
            </Card>
          </Col>
        </Row>

      </div>
    </div>
  );
}

export default PgDiploma;