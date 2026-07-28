"use client";

import React from "react";
import Link from "next/link";
import {
  Row, Col, Card, Button, Form, Input, Select, Table, Typography, Space, Tag, Divider, Breadcrumb
} from "antd";
import {
  CalendarOutlined, UserOutlined, ClockCircleOutlined,
  FacebookOutlined, TwitterOutlined, LinkedinOutlined, WhatsAppOutlined,
  PhoneOutlined, CheckCircleFilled, RightOutlined,
} from "@ant-design/icons";
import { useModal } from "@/context";

const { Title, Paragraph, Text } = Typography;
const { Option } = Select;

const recentPosts = [
  { title: "Top Skill Development Courses to Boost Your Resume in 2026", slug: "top-skill-development-courses-2026", date: "June 28, 2026" },
  { title: "IIM Executive MBA Online 2026: Complete Guide", slug: "iim-executive-mba-online-2026-guide", date: "June 26, 2026" },
  { title: "Top Data Analytics Courses for Working Professionals in 2026", slug: "top-data-analytics-courses-working-professionals-2026", date: "June 22, 2026" },
  { title: "Top Courses After MBA for High-Paying Jobs in India 2026", slug: "top-courses-after-mba-high-paying-jobs-2026", date: "April 9, 2026" },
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
  { name: "Vivekananda Global University", location: "Rajasthan", img: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=300&q=80", link: "/universities/vgu" },
  { name: "Shoolini University", location: "Himachal Pradesh", img: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=300&q=80", link: "/universities/shoolini" },
  { name: "Jamia Hamdard University", location: "New Delhi", img: "https://images.unsplash.com/photo-1592285850223-8749042f9b41?auto=format&fit=crop&w=300&q=80", link: "/universities/jamia" },
  { name: "Aligarh Muslim University", location: "Uttar Pradesh", img: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=300&q=80", link: "/universities/amu" },
];

const comparisonData = [
  { key: 1, name: "Jain University Online", naac: "A++", fee: "₹25,000–₹40,000", approved: "UGC-DEB" },
  { key: 2, name: "LPU Online", naac: "A++", fee: "₹20,000–₹35,000", approved: "UGC-DEB" },
  { key: 3, name: "Amity University Online", naac: "A+", fee: "₹30,000–₹50,000", approved: "UGC-DEB" },
  { key: 4, name: "Chandigarh University", naac: "A+", fee: "₹18,000–₹30,000", approved: "UGC-DEB" },
];

const comparisonColumns = [
  { title: "University", dataIndex: "name", key: "name", render: t => <Text strong style={{ fontSize: 13 }}>{t}</Text> },
  { title: "NAAC", dataIndex: "naac", key: "naac", align: "center", render: t => <Tag color={t === "A++" ? "green" : "blue"} style={{ fontWeight: 700 }}>{t}</Tag> },
  { title: "Fee / Sem", dataIndex: "fee", key: "fee", align: "center", render: t => <Text style={{ fontSize: 12 }}>{t}</Text> },
  { title: "Approval", dataIndex: "approved", key: "approved", align: "center", render: t => <Tag color="blue" style={{ fontWeight: 700 }}>{t}</Tag> },
];

const faqData = [
  { q: "Is a distance degree valid in 2026?", a: "Yes, degrees from UGC-DEB approved universities are fully valid for jobs, higher education, and competitive exams in India." },
  { q: "Can I pursue this while working full-time?", a: "Absolutely. Distance and online education is designed for working professionals. All content is available 24/7 on the LMS." },
  { q: "How are exams conducted?", a: "Exams are conducted in online remote proctored mode, allowing you to appear from home without visiting any exam centre." },
];

export function BlogPost({ slug }) {
  const { openCounselingModal } = useModal();
  const [form] = Form.useForm();

  const generateTitle = (s) => {
    if (!s) return "Distance Education Guide";
    return s.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")
      .replace(/\bMba\b/g, "MBA").replace(/\bMca\b/g, "MCA").replace(/\bBba\b/g, "BBA").replace(/\bBca\b/g, "BCA").replace(/\bUgc\b/g, "UGC");
  };

  const title = generateTitle(slug);
  const shareUrl = typeof window !== "undefined" ? window.location.href : `https://distanceeducationschool.com/blog/${slug}`;

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", padding: "32px 0 64px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>

        {/* BREADCRUMB */}
        <Breadcrumb
          style={{ marginBottom: 24, fontSize: 13 }}
          items={[
            { title: <Link href="/" style={{ textDecoration: "none" }}>Home</Link> },
            { title: <Link href="/blog" style={{ textDecoration: "none" }}>Blog</Link> },
            { title: <Text style={{ color: "#1e293b" }}>{title.length > 50 ? title.slice(0, 50) + "..." : title}</Text> },
          ]}
        />

        <Row gutter={[32, 32]} align="top">

          {/* ======= MAIN ARTICLE ======= */}
          <Col xs={24} lg={17}>

            {/* ARTICLE CARD */}
            <Card style={{ borderRadius: 16, boxShadow: "0 4px 24px rgba(0,0,0,0.08)", marginBottom: 24, overflow: "hidden" }} styles={{ body: { padding: 0 } }}>

              {/* Hero Image Banner */}
              <div style={{ background: "linear-gradient(135deg, #063b71 0%, #0076ff 100%)", position: "relative", overflow: "hidden", padding: "56px 40px", textAlign: "center", minHeight: 240, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80')", backgroundSize: "cover", backgroundPosition: "center", opacity: 0.15 }} />
                <div style={{ position: "relative", zIndex: 1 }}>
                  <Tag color="gold" style={{ marginBottom: 16, fontSize: 12, fontWeight: 700, borderRadius: 20, padding: "3px 14px" }}>Distance Education Guide</Tag>
                  <Title level={2} style={{ color: "#fff", margin: 0, fontWeight: 900, lineHeight: 1.3, maxWidth: 700 }}>{title}</Title>
                </div>
              </div>

              {/* META ROW */}
              <div style={{ padding: "16px 24px", borderBottom: "1px solid #f0f0f0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                <Space size={24} wrap>
                  <Space size={6}><UserOutlined style={{ color: "#0076ff" }} /><Text type="secondary" style={{ fontSize: 12 }}>Jyoti Yadav</Text></Space>
                  <Space size={6}><CalendarOutlined style={{ color: "#0076ff" }} /><Text type="secondary" style={{ fontSize: 12 }}>July 27, 2026</Text></Space>
                  <Space size={6}><ClockCircleOutlined style={{ color: "#0076ff" }} /><Text type="secondary" style={{ fontSize: 12 }}>8 min read</Text></Space>
                </Space>
                <Space size={8}>
                  <Text type="secondary" style={{ fontSize: 12 }}>Share:</Text>
                  {[
                    { icon: <FacebookOutlined />, bg: "#1877f2", href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}` },
                    { icon: <TwitterOutlined />, bg: "#1da1f2", href: `https://twitter.com/intent/tweet?url=${shareUrl}` },
                    { icon: <LinkedinOutlined />, bg: "#0a66c2", href: `https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}` },
                    { icon: <WhatsAppOutlined />, bg: "#25d366", href: `https://wa.me/?text=${encodeURIComponent(title + " " + shareUrl)}` },
                  ].map((s, i) => (
                    <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                      style={{ width: 30, height: 30, borderRadius: "50%", background: s.bg, color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 14, textDecoration: "none" }}>
                      {s.icon}
                    </a>
                  ))}
                </Space>
              </div>

              {/* ARTICLE BODY */}
              <div style={{ padding: "32px 32px 40px" }}>

                <Paragraph style={{ color: "#475569", lineHeight: 1.9, fontSize: 14, marginBottom: 24 }}>
                  In 2026, pursuing a distance or online education degree has become one of the most practical choices for both fresh graduates and working professionals across India. With UGC-DEB approved universities offering accredited programs, the quality and recognition of these degrees have never been better.
                </Paragraph>

                <Title level={4} style={{ color: "#093c71", marginBottom: 12 }}>What is Distance Education?</Title>
                <Paragraph style={{ color: "#475569", lineHeight: 1.9, fontSize: 14, marginBottom: 24 }}>
                  Distance education is a mode of study where students are not required to attend classes in person. Instead, all coursework, study material, and examinations are conducted through online platforms, correspondence, or a combination of both. The University Grants Commission (UGC) and the Distance Education Bureau (DEB) regulate and approve institutions offering these programs.
                </Paragraph>

                <Title level={4} style={{ color: "#093c71", marginBottom: 12 }}>Key Benefits of Distance Education in 2026</Title>
                <Space direction="vertical" size={10} style={{ marginBottom: 28, width: "100%" }}>
                  {["Flexibility to study from anywhere, anytime — ideal for working professionals.", "Lower fee structure compared to regular university programs.", "UGC-DEB entitled degrees are 100% valid for government and private jobs.", "Access to live classes, recorded lectures, and 24/7 LMS portals.", "Remote proctored online examinations — no need to visit exam centres."].map((p, i) => (
                    <Space key={i} align="start">
                      <CheckCircleFilled style={{ color: "#10b981", fontSize: 14, marginTop: 2 }} />
                      <Text style={{ color: "#475569", fontSize: 14, lineHeight: 1.7 }}>{p}</Text>
                    </Space>
                  ))}
                </Space>

                <Title level={4} style={{ color: "#093c71", marginBottom: 16 }}>Top Universities Offering This Program in 2026</Title>
                <Card style={{ borderRadius: 12, marginBottom: 28, overflow: "hidden" }} styles={{ body: { padding: 0 } }}>
                  <Table dataSource={comparisonData} columns={comparisonColumns} pagination={false} size="middle" scroll={{ x: 500 }} />
                </Card>

                <Title level={4} style={{ color: "#093c71", marginBottom: 12 }}>Eligibility & Admission Process</Title>
                <Paragraph style={{ color: "#475569", lineHeight: 1.9, fontSize: 14, marginBottom: 12 }}>
                  Most distance and online UG programs require <Text strong>10+2 from a recognized board</Text>, while PG programs require a <Text strong>graduation degree with minimum 45–50% marks</Text>. The admission process is entirely online:
                </Paragraph>
                <Space direction="vertical" size={8} style={{ marginBottom: 28, width: "100%" }}>
                  {["Choose your university and program based on your eligibility.", "Fill the online application form on the university portal.", "Upload required documents (marksheets, ID proof, photo).", "Pay the first-semester fee through the online payment portal.", "Receive your student ID and LMS access within 7–10 working days."].map((s, i) => (
                    <Space key={i} align="start">
                      <Tag color="blue" style={{ minWidth: 24, textAlign: "center", fontWeight: 700 }}>{i + 1}</Tag>
                      <Text style={{ color: "#475569", fontSize: 14 }}>{s}</Text>
                    </Space>
                  ))}
                </Space>

                {/* INLINE CTA */}
                <Card style={{ background: "#063b71", border: "none", borderRadius: 14, textAlign: "center", marginBottom: 28 }} styles={{ body: { padding: 36 } }}>
                  <Title level={4} style={{ color: "#fff", marginTop: 0, marginBottom: 8 }}>Get Free Personalized Guidance</Title>
                  <Paragraph style={{ color: "#94a3b8", marginBottom: 20 }}>
                    Our expert counselors will guide you — completely free of charge!
                  </Paragraph>
                  <Button
                    size="large"
                    onClick={openCounselingModal}
                    style={{ background: "#facc15", borderColor: "#facc15", color: "#1e293b", fontWeight: 800, borderRadius: 12, height: 48, padding: "0 36px" }}
                    icon={<PhoneOutlined />}
                  >
                    Book Free Counseling Now
                  </Button>
                </Card>

                {/* FAQs */}
                <Title level={4} style={{ color: "#093c71", marginBottom: 16 }}>Frequently Asked Questions</Title>
                <Space direction="vertical" size={12} style={{ width: "100%" }}>
                  {faqData.map((faq, i) => (
                    <Card key={i} style={{ borderRadius: 10, background: "#f8fafc", border: "1px solid #e2e8f0" }} styles={{ body: { padding: 20 } }}>
                      <Text strong style={{ color: "#1e293b", display: "block", marginBottom: 6, fontSize: 13 }}>Q: {faq.q}</Text>
                      <Text style={{ color: "#64748b", fontSize: 13 }}>A: {faq.a}</Text>
                    </Card>
                  ))}
                </Space>

              </div>
            </Card>

            {/* RELATED POSTS */}
            <Card
              title={<Text strong style={{ fontSize: 15 }}>Related Articles</Text>}
              style={{ borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
              styles={{ body: { padding: 24 } }}
            >
              <Space direction="vertical" size={16} style={{ width: "100%" }}>
                {recentPosts.map((post, idx) => (
                  <Link key={idx} href={`/blog/${post.slug}`} style={{ textDecoration: "none", display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#0076ff", marginTop: 6, flexShrink: 0 }} />
                    <div>
                      <Text strong style={{ color: "#1e293b", fontSize: 14, display: "block", lineHeight: 1.5, marginBottom: 2 }}>{post.title}</Text>
                      <Text type="secondary" style={{ fontSize: 12 }}>{post.date}</Text>
                    </div>
                  </Link>
                ))}
              </Space>
            </Card>

          </Col>

          {/* ======= SIDEBAR ======= */}
          <Col xs={24} lg={7}>
            <Space direction="vertical" size={24} style={{ width: "100%" }}>

              {/* COUNSELING FORM WIDGET */}
              <Card
                style={{ background: "#093c71", border: "none", borderRadius: 16, overflow: "hidden" }}
                styles={{ body: { padding: 0 } }}
              >
                <div style={{ background: "#facc15", padding: "12px 20px", textAlign: "center" }}>
                  <Text strong style={{ color: "#1e293b", fontSize: 13, textTransform: "uppercase", letterSpacing: 0.5 }}>
                    📞 Book 100% Free Counseling
                  </Text>
                </div>
                <div style={{ padding: 20 }}>
                  <Form form={form} layout="vertical" onFinish={openCounselingModal} size="middle">
                    <Form.Item name="name" rules={[{ required: true }]}>
                      <Input placeholder="Your Full Name" style={{ borderRadius: 8, background: "rgba(255,255,255,0.1)", borderColor: "rgba(255,255,255,0.2)", color: "#fff" }} />
                    </Form.Item>
                    <Form.Item name="phone" rules={[{ required: true }]}>
                      <Input placeholder="+91 XXXXX XXXXX" style={{ borderRadius: 8, background: "rgba(255,255,255,0.1)", borderColor: "rgba(255,255,255,0.2)", color: "#fff" }} />
                    </Form.Item>
                    <Form.Item name="course" rules={[{ required: true }]}>
                      <Select placeholder="Select Course" style={{ width: "100%" }}>
                        {["MBA", "MCA", "MCom", "MA", "BBA", "BCA", "BCom", "BA"].map(c => (
                          <Option key={c} value={c}>{c} Distance Education</Option>
                        ))}
                      </Select>
                    </Form.Item>
                    <Form.Item style={{ marginBottom: 0 }}>
                      <Button
                        type="primary"
                        htmlType="submit"
                        block
                        style={{ background: "#facc15", borderColor: "#facc15", color: "#1e293b", fontWeight: 800, borderRadius: 10, height: 44 }}
                      >
                        Get Free Counseling Now
                      </Button>
                    </Form.Item>
                  </Form>
                </div>
              </Card>

              {/* TOP COURSES SIDEBAR */}
              <Card
                title={<Text strong style={{ color: "#fff", fontSize: 13, textTransform: "uppercase" }}>Top Distance Courses</Text>}
                styles={{ header: { background: "#093c71", borderRadius: "16px 16px 0 0" }, body: { padding: 20 } }}
                style={{ borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", overflow: "hidden" }}
              >
                <Space direction="vertical" size={4} style={{ width: "100%" }}>
                  {topCourses.map((course, idx) => (
                    <Link key={idx} href={course.link} style={{ textDecoration: "none", display: "block", textAlign: "center", padding: "6px 0", color: "#093c71", fontWeight: 700, fontSize: 13, borderBottom: "1px solid #f1f5f9" }}>
                      {course.name}
                    </Link>
                  ))}
                </Space>
                <Link href="/online-courses" style={{ textDecoration: "none" }}>
                  <Button type="primary" block style={{ borderRadius: 20, marginTop: 16, fontWeight: 700 }}>View All</Button>
                </Link>
              </Card>

              {/* UNIVERSITY CARDS */}
              <Card
                style={{ borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
                styles={{ body: { padding: 16 } }}
              >
                <Space direction="vertical" size={12} style={{ width: "100%" }}>
                  {sidebarUniversities.map((uni, idx) => (
                    <div key={idx} style={{ display: "flex", alignItems: "center", gap: 12, paddingBottom: idx < sidebarUniversities.length - 1 ? 12 : 0, borderBottom: idx < sidebarUniversities.length - 1 ? "1px solid #f1f5f9" : "none" }}>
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

export default BlogPost;