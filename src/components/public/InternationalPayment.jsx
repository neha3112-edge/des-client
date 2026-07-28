"use client";

import React, { useState } from "react";
import {
  Row, Col, Card, Button, Form, Input, Select, Typography, Space, Tag, Result, Alert
} from "antd";
import {
  SafetyCertificateOutlined, CheckCircleFilled, CreditCardOutlined, BankOutlined, PhoneOutlined
} from "@ant-design/icons";
import { useModal } from "@/context";

const { Title, Paragraph, Text } = Typography;
const { Option } = Select;

const currencies = ["USD", "GBP", "EUR", "CAD", "AUD", "SGD", "AED", "SAR"];
const countries = ["United States", "United Kingdom", "Canada", "Australia", "UAE", "Singapore", "Saudi Arabia", "Bahrain", "Kuwait", "Oman", "Qatar", "New Zealand", "South Africa", "Germany", "France"];
const purposes = [
  { value: "admission", label: "University Admission Fee" },
  { value: "semester", label: "Semester Fee" },
  { value: "exam", label: "Examination Fee" },
  { value: "counseling", label: "Counseling Service Fee" },
];

const securityPoints = [
  "256-bit SSL encryption on all transactions",
  "Authorized international payment gateway",
  "Accepted from 50+ countries worldwide",
  "PCI-DSS compliant transaction processing",
  "Confirmation receipt sent to your email",
];

const acceptedCountries = ["🇺🇸 USA", "🇬🇧 UK", "🇨🇦 Canada", "🇦🇺 Australia", "🇦🇪 UAE", "🇸🇬 Singapore", "🇸🇦 Saudi Arabia", "🇪🇺 Europe", "🌍 50+ more"];

export function InternationalPayment() {
  const { openCounselingModal } = useModal();
  const [submitted, setSubmitted] = useState(false);
  const [form] = Form.useForm();

  const handleSubmit = () => setSubmitted(true);

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", paddingBottom: 64 }}>

      {/* HERO */}
      <div style={{ background: "linear-gradient(135deg, #063b71 0%, #0076ff 100%)", padding: "56px 24px", textAlign: "center" }}>
        <Title level={1} style={{ color: "#fff", margin: 0, fontSize: 36, fontWeight: 900, textTransform: "uppercase" }}>
          International Payment
        </Title>
        <Paragraph style={{ color: "#c8d8f0", marginTop: 10, fontSize: 15, marginBottom: 0 }}>
          Secure international fee payment for distance education university admissions. Accepted from 50+ countries worldwide.
        </Paragraph>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px 0" }}>
        <Row gutter={[40, 32]} align="top">

          {/* FORM */}
          <Col xs={24} lg={15}>
            {submitted ? (
              <Card style={{ borderRadius: 16, boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }} styles={{ body: { padding: 40 } }}>
                <Result
                  status="success"
                  title="Payment Request Received!"
                  subTitle="Our team will send you a secure payment link within 2–4 working hours to your registered email."
                />
              </Card>
            ) : (
              <Card
                title={
                  <Space>
                    <CreditCardOutlined style={{ color: "#0076ff" }} />
                    <Text strong style={{ fontSize: 16 }}>International Fee Payment Form</Text>
                  </Space>
                }
                style={{ borderRadius: 16, boxShadow: "0 2px 16px rgba(0,0,0,0.06)", body: { padding: 32  } }}
              >
                <Form form={form} layout="vertical" onFinish={handleSubmit} size="large">
                  <Row gutter={[16, 0]}>
                    <Col xs={24} sm={12}>
                      <Form.Item name="name" label="Full Name" rules={[{ required: true, message: "Please enter your name" }]}>
                        <Input placeholder="Your full name" style={{ borderRadius: 8 }} />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                      <Form.Item name="email" label="Email Address" rules={[{ required: true, type: "email", message: "Valid email required" }]}>
                        <Input placeholder="your@email.com" style={{ borderRadius: 8 }} />
                      </Form.Item>
                    </Col>
                  </Row>
                  <Row gutter={[16, 0]}>
                    <Col xs={24} sm={12}>
                      <Form.Item name="amount" label="Amount" rules={[{ required: true, message: "Please enter amount" }]}>
                        <Input type="number" placeholder="e.g. 500" style={{ borderRadius: 8 }} />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                      <Form.Item name="currency" label="Currency" initialValue="USD" rules={[{ required: true }]}>
                        <Select style={{ width: "100%" }}>
                          {currencies.map(c => <Option key={c} value={c}>{c}</Option>)}
                        </Select>
                      </Form.Item>
                    </Col>
                  </Row>
                  <Form.Item name="country" label="Country of Residence" rules={[{ required: true, message: "Please select your country" }]}>
                    <Select showSearch placeholder="Select your country">
                      {countries.map(c => <Option key={c} value={c}>{c}</Option>)}
                    </Select>
                  </Form.Item>
                  <Form.Item name="purpose" label="Purpose of Payment" rules={[{ required: true, message: "Please select purpose" }]}>
                    <Select placeholder="Select purpose">
                      {purposes.map(p => <Option key={p.value} value={p.value}>{p.label}</Option>)}
                    </Select>
                  </Form.Item>
                  <Form.Item style={{ marginBottom: 8 }}>
                    <Button
                      type="primary"
                      htmlType="submit"
                      block
                      size="large"
                      icon={<SafetyCertificateOutlined />}
                      style={{ background: "#063b71", borderColor: "#063b71", borderRadius: 12, height: 52, fontWeight: 800, fontSize: 16 }}
                    >
                      Submit Secure Payment Request
                    </Button>
                  </Form.Item>
                  <Alert
                    type="success"
                    showIcon
                    message="256-bit SSL encrypted. Processed via authorized international banking channels."
                    style={{ borderRadius: 8, fontSize: 12 }}
                  />
                </Form>
              </Card>
            )}
          </Col>

          {/* SIDEBAR */}
          <Col xs={24} lg={9}>
            <Space direction="vertical" size={20} style={{ width: "100%" }}>

              <Card style={{ background: "#093c71", border: "none", borderRadius: 16 }} styles={{ body: { padding: 28 } }}>
                <Title level={5} style={{ color: "#fff", marginTop: 0, marginBottom: 16 }}>
                  <SafetyCertificateOutlined style={{ marginRight: 8 }} />Payment Security
                </Title>
                <Space direction="vertical" size={10} style={{ width: "100%" }}>
                  {securityPoints.map((p, i) => (
                    <Space key={i} align="start">
                      <CheckCircleFilled style={{ color: "#facc15", fontSize: 13, marginTop: 2 }} />
                      <Text style={{ color: "#e2e8f0", fontSize: 12 }}>{p}</Text>
                    </Space>
                  ))}
                </Space>
              </Card>

              <Card style={{ borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", body: { padding: 24  } }}>
                <Title level={5} style={{ marginTop: 0, marginBottom: 16 }}>
                  <BankOutlined style={{ marginRight: 6, color: "#0076ff" }} />Accepted Countries
                </Title>
                <Space wrap size={[6, 8]}>
                  {acceptedCountries.map(c => <Tag key={c} style={{ fontSize: 11, fontWeight: 600, borderRadius: 20 }}>{c}</Tag>)}
                </Space>
              </Card>

              <Card style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 16 }} styles={{ body: { padding: 24, textAlign: "center" } }}>
                <Text strong style={{ color: "#92400e", fontSize: 12, display: "block", marginBottom: 8 }}>
                  Need help with payment? Call our international helpline:
                </Text>
                <a href="tel:+911140468080" style={{ fontSize: 20, fontWeight: 900, color: "#093c71", display: "block", textDecoration: "none" }}>
                  +91-11-40468080
                </a>
                <Text type="secondary" style={{ fontSize: 12 }}>Mon–Sat | 9 AM – 7 PM IST</Text>
              </Card>

            </Space>
          </Col>

        </Row>
      </div>
    </div>
  );
}

export default InternationalPayment;
