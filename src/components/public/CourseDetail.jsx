"use client";

import React, { useState } from "react";
import {
  Row, Col, Card, Button, Table, Typography, Space, Tag, Collapse, Descriptions
} from "antd";
import {
  ClockCircleOutlined, CustomerServiceOutlined, SafetyCertificateOutlined,
  BankOutlined, AudioOutlined, PhoneOutlined, CheckCircleFilled
} from "@ant-design/icons";
import { useModal } from "@/context";

const { Title, Paragraph, Text } = Typography;

const uniColors = ["#093c71", "#1e293b", "#b91c1c", "#1e3a8a", "#374151", "#be123c"];

export function CourseDetail({ slug = "ba" }) {
  const { openCounselingModal } = useModal();
  const [activeSection, setActiveSection] = useState("overview");

  const degree = slug ? slug.toUpperCase() : "BA";
  const isPG = slug && slug.startsWith("m");

  const courseData = {
    title: `${degree} Distance Education`,
    degreeName: degree,
    fullForm: slug === "mba" ? "Master of Business Administration" : slug === "mca" ? "Master of Computer Applications" : slug === "bba" ? "Bachelor of Business Administration" : slug === "bca" ? "Bachelor of Computer Applications" : isPG ? "Post Graduate Program" : "Bachelor of Arts",
    duration: isPG ? "2 Years" : "3 Years",
    eligibility: isPG ? "Graduation Passed (45–50%)" : "10+2 Passed from Recognized Board",
    feeRange: "₹3,250 – ₹12,500 / Semester",
    youtubeEmbed: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?controls=1&modestbranding=1",
  };

  const navItems = [
    { id: "overview", label: `${degree} Overview` },
    { id: "universities", label: `Top ${degree} Universities` },
    { id: "faqs", label: "FAQs" },
  ];

  const universityList = [
    { key: 1, name: "Amity University Online", fee: "₹15,000 / Sem", approval: "UGC-DEB, NAAC A+", mode: "Online / Distance" },
    { key: 2, name: "LPU Online", fee: "₹11,000 / Sem", approval: "UGC-DEB, NIRF #16", mode: "Online" },
    { key: 3, name: "Chandigarh University", fee: "₹12,500 / Sem", approval: "UGC-DEB, NAAC A+", mode: "Distance / Online" },
    { key: 4, name: "DY Patil University", fee: "₹14,000 / Sem", approval: "UGC-DEB Approved", mode: "Online" },
    { key: 5, name: "VGU Online", fee: "₹9,500 / Sem", approval: "UGC-DEB, NAAC A+", mode: "Distance" },
    { key: 6, name: "Shoolini University", fee: "₹10,500 / Sem", approval: "UGC-DEB Entitled", mode: "Online" },
  ];

  const faqs = [
    { key: "1", label: `Is Distance ${degree} valid for government jobs in 2026?`, children: `Yes! Distance ${degree} degrees from UGC-DEB entitled universities are 100% equivalent to regular degrees for all government jobs, higher education, and competitive exams.` },
    { key: "2", label: `What is the eligibility for Distance ${degree}?`, children: `Candidates must have completed ${courseData.eligibility}. There is no upper age limit for distance education admission.` },
    { key: "3", label: `Are exams online or offline for Distance ${degree}?`, children: `Most top universities offer remote proctored online examinations, allowing students to give exams conveniently from home.` },
  ];

  const descItems = [
    { key: "1", label: "Degree", children: <Text strong style={{ color: "#0076ff" }}>{degree}</Text> },
    { key: "2", label: "Full Form", children: <Text>{courseData.fullForm}</Text> },
    { key: "3", label: "Duration", children: <Tag color="blue" style={{ fontWeight: 700 }}>{courseData.duration}</Tag> },
    { key: "4", label: "Eligibility", children: <Text>{courseData.eligibility}</Text> },
    { key: "5", label: "Semester Fee", children: <Text strong style={{ color: "#059669" }}>{courseData.feeRange}</Text> },
  ];

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", paddingBottom: 64 }}>

      {/* HERO */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e2e8f0", padding: "32px 24px 40px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <Row gutter={[40, 32]} align="middle">
            <Col xs={24} lg={10}>
              <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.12)", background: "#0f172a", aspectRatio: "16/9", position: "relative" }}>
                <iframe
                  style={{ width: "100%", height: "100%", border: "none", position: "absolute", inset: 0 }}
                  src={courseData.youtubeEmbed}
                  title={`${courseData.title} Video Guide`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </Col>
            <Col xs={24} lg={14}>
              <Title level={1} style={{ fontWeight: 900, marginBottom: 8, marginTop: 0, lineHeight: 1.2 }}>
                <span style={{ color: "#dc2626" }}>{degree} Distance Education</span>{" "}
                <span style={{ color: "#093c71" }}>from Top Universities</span>
              </Title>
              <Paragraph style={{ color: "#64748b", fontSize: 14, lineHeight: 1.8, marginBottom: 20 }}>
                Pursue your higher education with UGC DEB approved {degree} Distance Education universities and colleges of India. Ideal for students who want to complete their graduation/post-graduation without attending regular classes.
              </Paragraph>

              {/* BADGE ROW */}
              <Card style={{ background: "#facc15", border: "1px solid #fbbf24", borderRadius: 12, marginBottom: 24 }} styles={{ body: { padding: "12px 16px" } }}>
                <Row justify="space-around" gutter={[8, 8]}>
                  {[
                    { icon: <ClockCircleOutlined />, main: courseData.duration, sub: "Degree Program" },
                    { icon: <CustomerServiceOutlined />, main: "100% Free", sub: "Career Counseling" },
                    { icon: <SafetyCertificateOutlined />, main: "Accredited By", sub: "UGC-DEB, NAAC A++, NIRF" },
                    { icon: <BankOutlined />, main: "India's Top", sub: "Ranked Universities" },
                  ].map((b, i) => (
                    <Col key={i} style={{ textAlign: "center" }}>
                      <Text strong style={{ display: "block", fontSize: 12 }}>{b.icon} {b.main}</Text>
                      <Text style={{ fontSize: 10, color: "#78350f" }}>{b.sub}</Text>
                    </Col>
                  ))}
                </Row>
              </Card>

              <Space size={12} wrap>
                <Button
                  type="primary"
                  size="large"
                  onClick={openCounselingModal}
                  style={{ background: "#008000", borderColor: "#008000", borderRadius: 10, fontWeight: 800, height: 48 }}
                  icon={<PhoneOutlined />}
                >
                  Get 100% Free Counseling
                </Button>
                <Button
                  size="large"
                  onClick={() => { }}
                  style={{ borderRadius: 10, fontWeight: 700, height: 48, background: "#fff7ed", borderColor: "#fed7aa", color: "#92400e" }}
                  icon={<AudioOutlined style={{ background: "#f97316", color: "#fff", padding: 4, borderRadius: "50%" }} />}
                >
                  Listen Podcast
                </Button>
              </Space>
            </Col>
          </Row>
        </div>
      </div>

      {/* UNIVERSITY LOGO RIBBON */}
      <div style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0", padding: "12px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-around", flexWrap: "wrap", gap: 16, opacity: 0.85 }}>
          {["AMITY UNIVERSITY", "LPU Online", "CHANDIGARH UNIVERSITY", "DPU Online", "VGU Online", "Shoolini University"].map((u, i) => (
            <Text key={i} strong style={{ fontSize: 12, color: uniColors[i] }}>{u}</Text>
          ))}
        </div>
      </div>

      {/* STICKY NAV */}
      <div style={{ position: "sticky", top: 72, zIndex: 40, background: "#0076ff", boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", gap: 32, overflowX: "auto", whiteSpace: "nowrap" }}>
          {navItems.map(item => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setActiveSection(item.id)}
              style={{ textDecoration: "none", display: "block", padding: "14px 0", fontWeight: 800, fontSize: 13, color: activeSection === item.id ? "#facc15" : "#fff", borderBottom: activeSection === item.id ? "2px solid #facc15" : "2px solid transparent", transition: "color 0.2s" }}>
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "40px 24px 0" }}>

        {/* OVERVIEW TABLE */}
        <Card id="overview" style={{ borderRadius: 16, boxShadow: "0 2px 16px rgba(0,0,0,0.06)", marginBottom: 32, body: { padding: 28  } }}>
          <Title level={3} style={{ color: "#093c71", marginTop: 0, marginBottom: 20 }}>
            {degree} Distance Education — Key Details
          </Title>
          <Descriptions items={descItems} bordered column={{ xs: 1, sm: 2, md: 3 }} size="middle" />
        </Card>

        {/* UNIVERSITIES GRID */}
        <div id="universities">
          <Title level={3} style={{ color: "#093c71", marginBottom: 20 }}>
            Top Distance & Online {degree} Universities 2026
          </Title>
          <Row gutter={[24, 24]} style={{ marginBottom: 32 }}>
            {universityList.map(uni => (
              <Col xs={24} sm={12} lg={8} key={uni.key}>
                <Card hoverable style={{ borderRadius: 14, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", height: "100%" }} styles={{ body: { padding: 24, display: "flex", flexDirection: "column" } }}>
                  <Title level={5} style={{ marginTop: 0, marginBottom: 4 }}>{uni.name}</Title>
                  <Tag color="blue" style={{ marginBottom: 8, fontWeight: 700, alignSelf: "flex-start" }}>{uni.approval}</Tag>
                  <Text style={{ fontSize: 13, color: "#475569", display: "block", marginBottom: "auto", paddingBottom: 16 }}>
                    Fee: <Text strong style={{ color: "#1e293b" }}>{uni.fee}</Text>
                  </Text>
                  <Button type="primary" block onClick={openCounselingModal} style={{ borderRadius: 8, fontWeight: 700, marginTop: 16 }}>
                    Check Eligibility & Apply
                  </Button>
                </Card>
              </Col>
            ))}
          </Row>
        </div>

        {/* FAQS */}
        <Card id="faqs" style={{ borderRadius: 16, boxShadow: "0 2px 16px rgba(0,0,0,0.06)", marginBottom: 32, body: { padding: 28  } }}>
          <Title level={3} style={{ color: "#093c71", marginTop: 0, marginBottom: 20 }}>
            Frequently Asked Questions
          </Title>
          <Collapse items={faqs} defaultActiveKey={["1"]} size="large" />
        </Card>

      </div>
    </div>
  );
}

export default CourseDetail;
