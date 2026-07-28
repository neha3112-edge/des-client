"use client";

import React, { useState } from "react";
import {
  Row, Col, Card, Button, Table, Typography, Space, Tag, Collapse, Descriptions, Divider
} from "antd";
import {
  SafetyCertificateOutlined, EnvironmentOutlined, StarFilled, DownloadOutlined,
  CheckCircleFilled, PhoneOutlined, BankOutlined
} from "@ant-design/icons";
import { useModal } from "@/context";

const { Title, Paragraph, Text } = Typography;

const hiringPartners = ["Amazon", "Google", "TCS", "Infosys", "Wipro", "Accenture", "Deloitte", "HCL", "IBM", "Microsoft"];

export function UniversityDetail({ slug = "jain" }) {
  const { openCounselingModal } = useModal();
  const [activeSection, setActiveSection] = useState("overview");

  const uniName = slug === "lpu" ? "LPU Online (Lovely Professional University)" : slug === "amity" ? "Amity University Online" : slug === "cu" ? "Chandigarh University Online" : slug === "manipal" ? "Manipal Online University" : "Jain University Online (JU)";

  const universityData = {
    name: uniName,
    location: slug === "lpu" ? "Phagwara, Punjab" : slug === "amity" ? "Noida, Uttar Pradesh" : slug === "cu" ? "Mohali, Punjab" : slug === "manipal" ? "Manipal, Karnataka" : "Bangalore, Karnataka",
    rating: "4.8",
    reviewsCount: "2,450+",
    approvals: "UGC-DEB, AICTE, NAAC A++, WES Accredited",
    img: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80",
    examMode: "Remote Online Proctored Exams",
    lmsAccess: "24/7 Digital Library & Live Interactive Classes",
    type: "Deemed-to-be University",
  };

  const navItems = [
    { id: "overview", label: "University Overview" },
    { id: "courses", label: "Courses & Fee Structure" },
    { id: "approvals", label: "Approvals & Accreditations" },
    { id: "placements", label: "Hiring Partners" },
    { id: "faqs", label: "FAQs" },
  ];

  const coursesOffered = [
    { key: 1, course: "Online MBA", duration: "2 Years", fee: "₹35,000 / Sem", eligibility: "Graduation in any stream (50%)" },
    { key: 2, course: "Online MCA", duration: "2 Years", fee: "₹30,000 / Sem", eligibility: "BCA / BSc IT / BTech" },
    { key: 3, course: "Online BBA", duration: "3 Years", fee: "₹25,000 / Sem", eligibility: "10+2 Passed (45%)" },
    { key: 4, course: "Online BCA", duration: "3 Years", fee: "₹25,000 / Sem", eligibility: "10+2 Passed with Maths / IT" },
    { key: 5, course: "Online BCom", duration: "3 Years", fee: "₹20,000 / Sem", eligibility: "10+2 in Commerce / Any Stream" },
    { key: 6, course: "Online MA", duration: "2 Years", fee: "₹22,000 / Sem", eligibility: "Graduation Passed" },
  ];

  const courseColumns = [
    { title: "Course Name", dataIndex: "course", key: "course", render: t => <Text strong style={{ fontSize: 13 }}>{t}</Text> },
    { title: "Duration", dataIndex: "duration", key: "duration", align: "center", render: t => <Tag color="blue" style={{ fontWeight: 700 }}>{t}</Tag> },
    { title: "Semester Fee", dataIndex: "fee", key: "fee", align: "center", render: t => <Text strong style={{ color: "#059669" }}>{t}</Text> },
    { title: "Eligibility", dataIndex: "eligibility", key: "eligibility", render: t => <Text style={{ fontSize: 12 }}>{t}</Text> },
    { title: "Action", key: "action", align: "center", render: () => <Button type="primary" size="small" onClick={openCounselingModal} style={{ borderRadius: 6, fontWeight: 700 }}>Apply Now</Button> },
  ];

  const faqs = [
    { key: "1", label: `Is ${universityData.name} degree recognized for jobs in India and abroad?`, children: `Yes! Degrees from ${universityData.name} are UGC-DEB entitled and NAAC A++ accredited. They hold full validity for all private and government sector jobs in India, as well as WES evaluation for global career opportunities.` },
    { key: "2", label: `What is the mode of examination at ${universityData.name}?`, children: `Examinations are conducted in 100% online remote proctored mode. Students can appear for semester exams conveniently from their home using a computer with webcam access.` },
    { key: "3", label: `How can I apply for admission at ${universityData.name}?`, children: `You can apply through our online counselor guidance. We help you fill out the application form, verify your eligibility documents, and complete online registration with zero extra charges.` },
  ];

  const keyFactsItems = [
    { key: "1", label: "Accreditation", children: <Text strong>{universityData.approvals}</Text> },
    { key: "2", label: "Location", children: <Text>{universityData.location}</Text> },
    { key: "3", label: "Mode of Exam", children: <Tag color="orange" style={{ fontWeight: 700 }}>{universityData.examMode}</Tag> },
    { key: "4", label: "Learning Platform", children: <Text>{universityData.lmsAccess}</Text> },
    { key: "5", label: "Placement Assistance", children: <Text strong style={{ color: "#059669" }}>500+ Corporate Hiring Partners</Text> },
    { key: "6", label: "University Type", children: <Tag color="purple" style={{ fontWeight: 700 }}>{universityData.type}</Tag> },
  ];

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", paddingBottom: 64 }}>

      {/* HERO */}
      <div style={{ position: "relative", background: "#0a0f1a", overflow: "hidden", padding: "48px 24px 56px" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `url('${universityData.img}')`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.25 }} />
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <Row gutter={[40, 32]} align="middle">
            <Col xs={24} lg={16}>
              <Tag color="warning" style={{ marginBottom: 16, fontWeight: 700, borderRadius: 20 }}>
                <SafetyCertificateOutlined /> UGC-DEB & NAAC A++ Accredited
              </Tag>
              <Title level={1} style={{ color: "#fff", fontWeight: 900, marginBottom: 12, marginTop: 0, lineHeight: 1.2 }}>
                {universityData.name}
              </Title>
              <Space size={16} wrap style={{ marginBottom: 20 }}>
                <Text style={{ color: "#94a3b8", fontSize: 13 }}>
                  <EnvironmentOutlined style={{ color: "#38bdf8", marginRight: 4 }} />
                  {universityData.location}
                </Text>
                <Text style={{ color: "#fbbf24", fontWeight: 700, fontSize: 13 }}>
                  <StarFilled /> {universityData.rating} ({universityData.reviewsCount} Reviews)
                </Text>
                <Text style={{ color: "#34d399", fontWeight: 700, fontSize: 13 }}>
                  <BankOutlined style={{ marginRight: 4 }} />{universityData.type}
                </Text>
              </Space>
              <Paragraph style={{ color: "#cbd5e1", fontSize: 14, lineHeight: 1.8, maxWidth: 700, marginBottom: 28 }}>
                Explore UGC-DEB approved online degree and distance education programs offered by {universityData.name}. Get full guidance on course specializations, semester fee structures, online exams, eligibility, and admission process for the 2026 session.
              </Paragraph>
              <Space size={12} wrap>
                <Button type="primary" size="large" onClick={openCounselingModal}
                  style={{ background: "#008000", borderColor: "#008000", borderRadius: 12, fontWeight: 800, height: 52 }}
                  icon={<PhoneOutlined />}>
                  Get Free Admission Counseling
                </Button>
                <Button size="large" onClick={openCounselingModal}
                  style={{ borderRadius: 12, fontWeight: 800, height: 52 }}
                  icon={<DownloadOutlined />}>
                  Download Prospectus PDF
                </Button>
              </Space>
            </Col>

            <Col xs={24} lg={8}>
              <Card style={{ borderRadius: 20, boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }} styles={{ body: { padding: 28 } }}>
                <Title level={5} style={{ color: "#093c71", textAlign: "center", marginTop: 0, marginBottom: 4, textTransform: "uppercase", letterSpacing: 1, fontSize: 11 }}>Admission Session 2026</Title>
                <Title level={4} style={{ textAlign: "center", marginTop: 0, marginBottom: 20 }}>Apply Online Today</Title>
                <Space direction="vertical" size={10} style={{ width: "100%", marginBottom: 20 }}>
                  {["UGC-DEB Entitled Degree Programs", "100% Online Remote Exams", "Easy EMI & Installment Options", "Dedicated Student Placement Portal"].map((p, i) => (
                    <Space key={i} size={8}><CheckCircleFilled style={{ color: "#10b981", fontSize: 14 }} /><Text style={{ fontSize: 13 }}>{p}</Text></Space>
                  ))}
                </Space>
                <Button type="primary" block size="large"
                  onClick={openCounselingModal}
                  style={{ background: "#f23827", borderColor: "#f23827", borderRadius: 12, fontWeight: 800, height: 48 }}>
                  Request Callback
                </Button>
              </Card>
            </Col>
          </Row>
        </div>
      </div>

      {/* STICKY NAV */}
      <div style={{ position: "sticky", top: 72, zIndex: 40, background: "#0076ff", boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", gap: 32, overflowX: "auto", whiteSpace: "nowrap" }}>
          {navItems.map(item => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setActiveSection(item.id)}
              style={{ textDecoration: "none", display: "block", padding: "14px 0", fontWeight: 800, fontSize: 13, color: activeSection === item.id ? "#facc15" : "#fff", borderBottom: activeSection === item.id ? "2px solid #facc15" : "2px solid transparent" }}>
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "40px 24px 0" }}>

        {/* OVERVIEW */}
        <Card id="overview" style={{ borderRadius: 16, boxShadow: "0 2px 16px rgba(0,0,0,0.06)", marginBottom: 32 }} styles={{ body: { padding: 32 } }}>
          <Title level={3} style={{ color: "#093c71", marginTop: 0, marginBottom: 16 }}>About {universityData.name}</Title>
          <Paragraph style={{ color: "#475569", fontSize: 14, lineHeight: 1.85, marginBottom: 24 }}>
            {universityData.name} is a premier higher education institution in India offering UGC-DEB entitled online and distance degree programs. Designed specifically for working professionals and students seeking flexible learning, the university offers cutting-edge curriculum, interactive LMS access, and placement support with leading multinational companies.
          </Paragraph>
          <Descriptions items={keyFactsItems} bordered column={{ xs: 1, sm: 2, md: 3 }} size="middle" />
        </Card>

        {/* COURSES TABLE */}
        <Card
          id="courses"
          style={{ borderRadius: 16, boxShadow: "0 2px 16px rgba(0,0,0,0.06)", marginBottom: 32, overflow: "hidden" }}
          styles={{ header: { background: "#093c71", borderRadius: "16px 16px 0 0" }, body: { padding: 0 } }}
          title={<Text strong style={{ color: "#fff", fontSize: 15 }}>Approved Online Courses & Fee Structure 2026</Text>}
        >
          <Table dataSource={coursesOffered} columns={courseColumns} pagination={false} scroll={{ x: 700 }} size="middle" />
        </Card>

        {/* HIRING PARTNERS */}
        <Card id="placements" style={{ borderRadius: 16, boxShadow: "0 2px 16px rgba(0,0,0,0.06)", marginBottom: 32, textAlign: "center" }} styles={{ body: { padding: 36 } }}>
          <Title level={3} style={{ color: "#093c71", marginTop: 0, marginBottom: 8 }}>Top Hiring & Placement Partners</Title>
          <Paragraph style={{ color: "#64748b", marginBottom: 28 }}>
            Graduates from {universityData.name} are placed across leading multinational corporations.
          </Paragraph>
          <Space wrap size={[24, 16]} style={{ justifyContent: "center" }}>
            {hiringPartners.map(p => (
              <Text key={p} strong style={{ fontSize: 16, color: "#374151", opacity: 0.8 }}>{p}</Text>
            ))}
          </Space>
        </Card>

        {/* FAQS */}
        <Card id="faqs" style={{ borderRadius: 16, boxShadow: "0 2px 16px rgba(0,0,0,0.06)", marginBottom: 32 }} styles={{ body: { padding: 32 } }}>
          <Title level={3} style={{ color: "#093c71", marginTop: 0, marginBottom: 20 }}>Frequently Asked Questions</Title>
          <Collapse items={faqs} defaultActiveKey={["1"]} size="large" />
        </Card>

      </div>
    </div>
  );
}

export default UniversityDetail;