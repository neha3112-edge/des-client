"use client";

import React, { useState } from "react";
import {
  Row, Col, Card, Button, Form, Input, Select, Typography, Space, Alert, Tag
} from "antd";
import {
  PhoneOutlined, CheckCircleFilled, UserOutlined, BookOutlined, MailOutlined, SmileOutlined
} from "@ant-design/icons";
import { useModal } from "@/context";

const { Title, Paragraph, Text } = Typography;
const { Option } = Select;
const { TextArea } = Input;

const courses = ["MBA", "MCA", "MCom", "MSc", "MA", "BBA", "BCA", "BCom", "BSc", "BA", "PG Diploma", "Other"];

const benefits = [
  "100% Free — No charges ever",
  "Expert counselors with 8+ years experience",
  "Personalized university recommendations",
  "Complete admission process guidance",
  "Available Mon–Sat, 9 AM – 7 PM",
];

export function BookCounseling() {
  const { openCounselingModal } = useModal();
  const [submitted, setSubmitted] = useState(false);
  const [form] = Form.useForm();

  const handleSubmit = () => setSubmitted(true);

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", paddingBottom: 64 }}>

      {/* HERO BANNER */}
      <div style={{ background: "linear-gradient(135deg, #063b71 0%, #0076ff 100%)", padding: "56px 24px", textAlign: "center" }}>
        <Title level={1} style={{ color: "#fff", margin: 0, fontSize: 36, fontWeight: 900, textTransform: "uppercase" }}>
          Book Free Counseling
        </Title>
        <Paragraph style={{ color: "#c8d8f0", marginTop: 10, fontSize: 15, marginBottom: 0 }}>
          Get personalized guidance from India's top distance education counselors. 100% free, no obligations.
        </Paragraph>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px 0" }}>
        <Row gutter={[40, 32]} align="top">

          {/* LEFT: FORM */}
          <Col xs={24} lg={15}>
            {submitted ? (
              <Card style={{ borderRadius: 16, boxShadow: "0 2px 16px rgba(0,0,0,0.06)", textAlign: "center" }} styles={{ body: { padding: 64 } }}>
                <SmileOutlined style={{ fontSize: 56, color: "#10b981", marginBottom: 16 }} />
                <Title level={3} style={{ color: "#1e293b", marginBottom: 8 }}>Counseling Booked!</Title>
                <Paragraph type="secondary">
                  Our counselor will call you within 24 hours. You can also reach us at <Text strong>01140468080</Text>.
                </Paragraph>
              </Card>
            ) : (
              <Card style={{ borderRadius: 16, boxShadow: "0 2px 16px rgba(0,0,0,0.06)", body: { padding: 36  } }}>
                <Title level={3} style={{ color: "#093c71", marginTop: 0, marginBottom: 24 }}>
                  Fill Your Details Below
                </Title>
                <Form form={form} layout="vertical" onFinish={handleSubmit} size="large">
                  <Row gutter={[16, 0]}>
                    <Col xs={24} sm={12}>
                      <Form.Item name="name" label="Full Name" rules={[{ required: true, message: "Please enter your name" }]}>
                        <Input prefix={<UserOutlined />} placeholder="Enter your full name" style={{ borderRadius: 8 }} />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                      <Form.Item name="phone" label="Phone Number" rules={[{ required: true, message: "Please enter your phone" }]}>
                        <Input prefix={<PhoneOutlined />} placeholder="+91 XXXXX XXXXX" style={{ borderRadius: 8 }} />
                      </Form.Item>
                    </Col>
                  </Row>
                  <Form.Item name="email" label="Email Address" rules={[{ required: true, type: "email", message: "Please enter valid email" }]}>
                    <Input prefix={<MailOutlined />} placeholder="your@email.com" style={{ borderRadius: 8 }} />
                  </Form.Item>
                  <Form.Item name="course" label="Course Interested In" rules={[{ required: true, message: "Please select a course" }]}>
                    <Select placeholder="Select a course" style={{ borderRadius: 8 }} suffixIcon={<BookOutlined />}>
                      {courses.map(c => <Option key={c} value={c}>{c} Distance / Online Education</Option>)}
                    </Select>
                  </Form.Item>
                  <Form.Item name="university" label="Preferred University (optional)">
                    <Input placeholder="e.g. Jain University, LPU, Amity..." style={{ borderRadius: 8 }} />
                  </Form.Item>
                  <Form.Item name="message" label="Message (optional)">
                    <TextArea rows={3} placeholder="Any specific questions or requirements..." style={{ borderRadius: 8 }} />
                  </Form.Item>
                  <Form.Item style={{ marginBottom: 8 }}>
                    <Button
                      type="primary"
                      htmlType="submit"
                      block
                      size="large"
                      icon={<PhoneOutlined />}
                      style={{ background: "#008000", borderColor: "#008000", borderRadius: 12, height: 52, fontWeight: 800, fontSize: 16 }}
                    >
                      Submit & Get Free Counseling
                    </Button>
                  </Form.Item>
                  <Text type="secondary" style={{ fontSize: 12, display: "block", textAlign: "center" }}>
                    By submitting, you agree to our Privacy Policy. No spam ever.
                  </Text>
                </Form>
              </Card>
            )}
          </Col>

          {/* RIGHT SIDEBAR */}
          <Col xs={24} lg={9}>
            <Space direction="vertical" size={20} style={{ width: "100%" }}>

              <Card style={{ background: "#093c71", border: "none", borderRadius: 16 }} styles={{ body: { padding: 28 } }}>
                <Title level={4} style={{ color: "#fff", marginTop: 0, marginBottom: 20 }}>Why Book With Us?</Title>
                <Space direction="vertical" size={12} style={{ width: "100%" }}>
                  {benefits.map((b, idx) => (
                    <Space key={idx} align="start">
                      <CheckCircleFilled style={{ color: "#facc15", fontSize: 14, marginTop: 2 }} />
                      <Text style={{ color: "#e2e8f0", fontSize: 13 }}>{b}</Text>
                    </Space>
                  ))}
                </Space>
              </Card>

              <Card style={{ borderRadius: 16, textAlign: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", body: { padding: 28  } }}>
                <PhoneOutlined style={{ fontSize: 32, color: "#0076ff", marginBottom: 8 }} />
                <Title level={5} style={{ marginBottom: 4, marginTop: 8 }}>Call Us Directly</Title>
                <a href="tel:01140468080" style={{ fontSize: 24, fontWeight: 900, color: "#0076ff", display: "block", textDecoration: "none" }}>
                  01140468080
                </a>
                <Text type="secondary" style={{ fontSize: 12 }}>Mon–Sat | 9 AM – 7 PM</Text>
              </Card>

              <Alert
                type="warning"
                showIcon
                message={<Text strong style={{ fontSize: 13 }}>1,50,000+ students counseled successfully. Join India's most trusted distance education advisory platform.</Text>}
                style={{ borderRadius: 12 }}
              />

            </Space>
          </Col>

        </Row>
      </div>
    </div>
  );
}

export default BookCounseling;
