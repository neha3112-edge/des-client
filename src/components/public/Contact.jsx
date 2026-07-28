"use client";

import React from "react";
import {
  Row, Col, Card, Button, Form, Input, Select, Typography, Space, Divider
} from "antd";
import {
  PhoneOutlined, EnvironmentOutlined, MailOutlined,
  FacebookFilled, YoutubeFilled, InstagramOutlined
} from "@ant-design/icons";
import { useModal } from "@/context";

const { Title, Paragraph, Text } = Typography;
const { Option } = Select;

export function Contact() {
  const { openCounselingModal } = useModal();
  const [form] = Form.useForm();

  return (
    <div style={{ background: "#fff", minHeight: "100vh" }}>

      {/* HERO BANNER */}
      <div style={{ position: "relative", background: "#161d26", padding: "56px 24px 128px", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80')", backgroundSize: "cover", backgroundPosition: "center", opacity: 0.3 }} />
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <Row align="middle" gutter={[32, 24]}>
            <Col xs={24} lg={16}>
              <Title level={1} style={{ color: "#fff", fontWeight: 900, marginBottom: 8, marginTop: 0 }}>Contact Us</Title>
              <div style={{ width: 96, height: 4, background: "#818cf8", borderRadius: 4, marginBottom: 20 }} />
              <Paragraph style={{ color: "#e2e8f0", fontSize: 15, lineHeight: 1.8, marginBottom: 0, maxWidth: 600 }}>
                Get in touch with Distance Education School for free career and admission guidance. Our experts help you choose the right online or distance education program based on your academic interests, career goals, and future aspirations.
              </Paragraph>
            </Col>
            <Col xs={24} lg={8}>
              <Space size={12}>
                {[
                  { icon: <FacebookFilled />, href: "#" },
                  { icon: <span style={{ fontWeight: 900, fontSize: 16 }}>𝕏</span>, href: "#" },
                  { icon: <YoutubeFilled />, href: "#" },
                  { icon: <InstagramOutlined />, href: "#" },
                ].map((s, i) => (
                  <a key={i} href={s.href}
                    style={{ width: 48, height: 48, borderRadius: "50%", background: "#0076ff", color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 20, textDecoration: "none" }}>
                    {s.icon}
                  </a>
                ))}
              </Space>
            </Col>
          </Row>
        </div>
      </div>

      {/* OVERLAPPING SECTION */}
      <div style={{ maxWidth: 1280, margin: "-96px auto 0", padding: "0 24px 80px", position: "relative", zIndex: 10 }}>
        <Row gutter={[48, 40]} align="top">

          {/* FORM CARD */}
          <Col xs={24} lg={12}>
            <Card style={{ borderRadius: 20, boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }} styles={{ body: { padding: "36px 40px" } }}>
              <Title level={3} style={{ color: "#f23827", textAlign: "center", marginBottom: 4, marginTop: 0 }}>
                Book 100% Free Counseling
              </Title>
              <Paragraph type="secondary" style={{ textAlign: "center", marginBottom: 16, fontSize: 13 }}>
                Get upto 20% Scholarship Coupon Code.
              </Paragraph>
              <div style={{ textAlign: "center", marginBottom: 20 }}>
                <a href="tel:+917065777755" style={{ color: "#0076ff", fontWeight: 800, fontSize: 16, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <PhoneOutlined /> +91 7065 7777 55
                </a>
              </div>
              <Form form={form} layout="vertical" size="large" onFinish={openCounselingModal}>
                <Form.Item name="name" rules={[{ required: true, message: "Please enter your name" }]}>
                  <Input placeholder="Enter Your Name" style={{ borderRadius: 12 }} />
                </Form.Item>
                <Form.Item name="email" rules={[{ required: true, type: "email", message: "Please enter valid email" }]}>
                  <Input placeholder="Enter Your Email" style={{ borderRadius: 12 }} />
                </Form.Item>
                <Form.Item name="phone" rules={[{ required: true, message: "Please enter your phone" }]}>
                  <Input placeholder="Enter Your Number" prefix={<span style={{ color: "#64748b", fontSize: 13 }}>🇮🇳 +91</span>} style={{ borderRadius: 12 }} />
                </Form.Item>
                <Form.Item name="course" rules={[{ required: true, message: "Please select course" }]}>
                  <Select placeholder="Select Course" style={{ borderRadius: 12 }}>
                    {["MBA", "MCA", "BBA", "BCA", "BCom", "BA", "MA", "MSc", "MCom"].map(c => <Option key={c} value={c}>{c}</Option>)}
                  </Select>
                </Form.Item>
                <Form.Item name="state" rules={[{ required: true, message: "Please select state" }]}>
                  <Select placeholder="Select State">
                    {["Delhi", "Punjab", "Maharashtra", "Karnataka", "Uttar Pradesh", "Rajasthan", "Tamil Nadu", "Gujarat"].map(s => <Option key={s} value={s}>{s}</Option>)}
                  </Select>
                </Form.Item>
                <Form.Item style={{ marginBottom: 8 }}>
                  <Button type="primary" htmlType="submit" block size="large"
                    style={{ background: "#f23827", borderColor: "#f23827", borderRadius: 12, fontWeight: 800, height: 52, fontSize: 16 }}>
                    Submit
                  </Button>
                </Form.Item>
                <Text type="secondary" style={{ fontSize: 11, display: "block", textAlign: "center" }}>
                  I consent to share my details with UGC-DEB approved universities for counselling purposes.
                </Text>
              </Form>
            </Card>
          </Col>

          {/* ADDRESS DETAILS */}
          <Col xs={24} lg={12}>
            <div style={{ paddingTop: 96 }}>
              <Title level={3} style={{ color: "#093c71", marginBottom: 28, marginTop: 0 }}>
                SODE Counseling Services LLP (School of Online & Distance Learning)
              </Title>
              <Space direction="vertical" size={24} style={{ width: "100%" }}>
                {[
                  { icon: <EnvironmentOutlined />, label: "Registered Office :", text: "Unit No. 1, Third Floor Vardhman Trade Centre, Nehru Place, New Delhi - 110019" },
                  { icon: <MailOutlined />, label: "Email :", text: <a href="mailto:support@distanceeducationschool.com" style={{ color: "#1e293b", textDecoration: "none" }}>support@distanceeducationschool.com</a> },
                  { icon: <PhoneOutlined />, label: "Contact :", text: <a href="tel:01140468080" style={{ color: "#1e293b", textDecoration: "none" }}>01140468080</a> },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 10, background: "#093c71", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
                      {item.icon}
                    </div>
                    <div>
                      <Text strong style={{ color: "#093c71", fontSize: 15, display: "block", borderBottom: "1px solid #093c71", paddingBottom: 2, marginBottom: 6, display: "inline-block" }}>
                        {item.label}
                      </Text>
                      <Paragraph style={{ color: "#475569", fontSize: 14, marginBottom: 0 }}>{item.text}</Paragraph>
                    </div>
                  </div>
                ))}
              </Space>
            </div>
          </Col>

        </Row>
      </div>
    </div>
  );
}

export default Contact;
