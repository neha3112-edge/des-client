"use client";

import React from "react";
import {
  Row, Col, Card, Button, Typography, Tag, Space
} from "antd";
import {
  CheckCircleFilled,
  StarFilled,
  TeamOutlined,
  SafetyCertificateOutlined,
  TrophyOutlined,
} from "@ant-design/icons";
import { useModal } from "@/context";

const { Title, Paragraph, Text } = Typography;

export function AboutUs() {
  const { openCounselingModal } = useModal();

  const teamMembers = [
    { name: "Rahul Sharma", role: "Senior Education Counselor", exp: "8+ Years", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80" },
    { name: "Priya Singh", role: "Distance Education Advisor", exp: "6+ Years", img: "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=300&q=80" },
    { name: "Amit Verma", role: "University Relations Manager", exp: "10+ Years", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80" },
    { name: "Sunita Joshi", role: "Career Guidance Specialist", exp: "7+ Years", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80" },
  ];

  const whyUs = [
    "Free, unbiased, and personalized education counseling by expert advisors.",
    "Partnerships with 100+ UGC-DEB & NAAC A++ accredited universities.",
    "Complete guidance from course selection to final admission.",
    "No hidden charges — 100% transparent and student-first approach.",
    "Trusted by 1,50,000+ students across India and abroad.",
    "WES-recognized universities for international career opportunities.",
  ];

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", paddingBottom: 64 }}>

      {/* HERO BANNER */}
      <div style={{ background: "linear-gradient(135deg, #063b71 0%, #0076ff 100%)", padding: "64px 24px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=40')", backgroundSize: "cover", backgroundPosition: "center", opacity: 0.1 }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 800, margin: "0 auto" }}>
          <Title level={1} style={{ color: "#fff", margin: 0, fontSize: 40, fontWeight: 900, textTransform: "uppercase", letterSpacing: 1 }}>
            About Us
          </Title>
          <Paragraph style={{ color: "#c8d8f0", marginTop: 12, fontSize: 15, marginBottom: 0 }}>
            India's most trusted platform for free, personalized guidance on online & distance education from UGC-DEB approved universities.
          </Paragraph>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "48px 24px 0" }}>

        {/* WHO WE ARE */}
        <Row gutter={[40, 32]} align="middle" style={{ marginBottom: 56 }}>
          <Col xs={24} lg={12}>
            <Tag color="blue" style={{ marginBottom: 12, fontWeight: 700, borderRadius: 20, padding: "2px 14px" }}>WHO WE ARE</Tag>
            <Title level={2} style={{ color: "#093c71", marginTop: 0, marginBottom: 16 }}>
              SODE Counselling Services LLP
            </Title>
            <Paragraph style={{ color: "#475569", lineHeight: 1.8, marginBottom: 16 }}>
              We are registered under the Ministry of Corporate Affairs as <Text strong>SODE Counselling Services LLP</Text>, with our registered office at <Text strong>Nehru Place, New Delhi - 110019</Text>.
            </Paragraph>
            <Paragraph style={{ color: "#475569", lineHeight: 1.8, marginBottom: 16 }}>
              Distance Education School operates as an independent counseling and information platform. We do <Text strong>not</Text> admit students directly, nor do we issue degrees or certificates in the name of any university.
            </Paragraph>
            <Paragraph style={{ color: "#475569", lineHeight: 1.8, marginBottom: 0 }}>
              Our mission is to simplify the complex process of distance and online education in India — helping students and working professionals choose the right university, course, and specialization.
            </Paragraph>
          </Col>
          <Col xs={24} lg={12}>
            <div style={{ position: "relative", borderRadius: 16, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }}>
              <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80" alt="Office" style={{ width: "100%", height: 300, objectFit: "cover", display: "block" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(to top, rgba(6,59,113,0.85), transparent)", padding: "20px 20px 16px" }}>
                <Text style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>📍 Nehru Place, New Delhi — Registered Office</Text>
              </div>
            </div>
          </Col>
        </Row>

        {/* STATS */}
        <Row gutter={[24, 24]} style={{ marginBottom: 56 }}>
          {[
            { title: "1,50,000+", suffix: "", prefix: <TeamOutlined />, label: "Students Counseled" },
            { title: "100+", suffix: "", prefix: <SafetyCertificateOutlined />, label: "UGC-DEB Universities" },
            { title: "12+", suffix: "Years", prefix: <TrophyOutlined />, label: "Years of Experience" },
            { title: 4.8, suffix: "★", prefix: <StarFilled style={{ color: "#facc15" }} />, label: "Average Rating" },
          ].map((stat, idx) => (
            <Col xs={12} sm={6} key={idx}>
              <Card style={{ background: "#093c71", borderRadius: 16, border: "none", textAlign: "center" }} styles={{ body: { padding: "28px 16px" } }}>
                <div style={{ fontSize: 30, color: "#facc15", marginBottom: 4 }}>{stat.prefix}</div>
                <div style={{ fontSize: 26, fontWeight: 900, color: "#fff", lineHeight: 1.1 }}>{stat.title}{stat.suffix}</div>
                <div style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, marginTop: 4 }}>{stat.label}</div>
              </Card>
            </Col>
          ))}
        </Row>

        {/* WHY CHOOSE US */}
        <Card style={{ borderRadius: 16, marginBottom: 56, boxShadow: "0 2px 16px rgba(0,0,0,0.06)", body: { padding: 36  } }}>
          <Title level={3} style={{ color: "#093c71", marginBottom: 24, marginTop: 0 }}>
            Why Choose Distance Education School?
          </Title>
          <Row gutter={[16, 16]}>
            {whyUs.map((point, idx) => (
              <Col xs={24} sm={12} key={idx}>
                <Space align="start">
                  <CheckCircleFilled style={{ color: "#10b981", fontSize: 16, marginTop: 2, flexShrink: 0 }} />
                  <Text style={{ color: "#475569", lineHeight: 1.7 }}>{point}</Text>
                </Space>
              </Col>
            ))}
          </Row>
        </Card>

        {/* TEAM */}
        <div style={{ marginBottom: 56 }}>
          <Title level={3} style={{ color: "#093c71", textAlign: "center", marginBottom: 32 }}>
            Meet Our Expert Counselors
          </Title>
          <Row gutter={[24, 24]}>
            {teamMembers.map((member, idx) => (
              <Col xs={24} sm={12} lg={6} key={idx}>
                <Card
                  hoverable
                  style={{ borderRadius: 16, textAlign: "center", boxShadow: "0 2px 16px rgba(0,0,0,0.07)" }}
                  styles={{ body: { padding: 28 } }}
                >
                  <img src={member.img} alt={member.name} style={{ width: 80, height: 80, borderRadius: "50%", objectFit: "cover", margin: "0 auto 16px", display: "block", border: "4px solid #e0eeff" }} />
                  <Title level={5} style={{ marginBottom: 4, marginTop: 0, color: "#1e293b" }}>{member.name}</Title>
                  <Tag color="blue" style={{ marginBottom: 6 }}>{member.role}</Tag>
                  <div>
                    <Text type="secondary" style={{ fontSize: 12 }}>{member.exp} Experience</Text>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        </div>

        {/* CTA */}
        <div style={{ background: "#0076ff", borderRadius: 20, padding: "48px 32px", textAlign: "center" }}>
          <Title level={3} style={{ color: "#fff", margin: 0, marginBottom: 8 }}>Get Free Education Counseling Today</Title>
          <Paragraph style={{ color: "#bfdbfe", marginBottom: 24, marginTop: 4 }}>
            Our expert advisors are available Mon–Sat, 9 AM–7 PM. Call us at <Text strong style={{ color: "#fff" }}>01140468080</Text>
          </Paragraph>
          <Button
            size="large"
            onClick={openCounselingModal}
            style={{ background: "#fff", color: "#0076ff", fontWeight: 800, borderRadius: 12, height: 48, padding: "0 36px", border: "none", fontSize: 15 }}
          >
            Book Free Counseling Now
          </Button>
        </div>

      </div>
    </div>
  );
}

export default AboutUs;
