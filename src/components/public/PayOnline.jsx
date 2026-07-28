"use client";

import React, { useState } from "react";
import { Card, Form, Input, Button, Typography, Space, Row, Col } from "antd";
import { LockOutlined, CheckCircleFilled, CreditCardOutlined } from "@ant-design/icons";
import { message } from "antd";

const { Title, Text } = Typography;

export function PayOnline() {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success("Redirecting to 256-bit SSL Secure Payment Gateway...");
    }, 1000);
  };

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", padding: "64px 24px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        {/* TITLE */}
        <div style={{ textAlign: "center", maxWidth: 600, margin: "0 auto 48px" }}>
          <Title level={1} style={{ color: "#0066c4", textTransform: "uppercase", marginBottom: 8, fontWeight: 900 }}>
            Pay Through Credit Card
          </Title>
          <div style={{ width: 96, height: 3, background: "#1e293b", borderRadius: 4, margin: "0 auto" }} />
        </div>

        {/* FORM CARD */}
        <div style={{ maxWidth: 440, margin: "0 auto 64px" }}>
          <Card
            style={{ borderRadius: 24, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }}
            styles={{ body: { padding: 0 } }}
          >
            {/* Dark Blue Header */}
            <div style={{ background: "linear-gradient(90deg, #032b55, #093c71, #0066c4)", padding: "20px 24px", textAlign: "center" }}>
              <Title level={4} style={{ color: "#fff", margin: 0, letterSpacing: 2, textTransform: "uppercase", fontWeight: 900 }}>
                Fee Payment Form
              </Title>
            </div>

            <div style={{ padding: "32px 36px" }}>
              <Form form={form} layout="vertical" onFinish={handleSubmit} size="large">
                <Form.Item name="name" rules={[{ required: true, message: "Please enter your name" }]}>
                  <Input placeholder="Enter Your Name" style={{ borderRadius: 10 }} />
                </Form.Item>
                <Form.Item name="mobile" rules={[{ required: true, message: "Please enter your mobile" }]}>
                  <Input placeholder="Enter Your Mobile" style={{ borderRadius: 10 }} />
                </Form.Item>
                <Form.Item name="email" rules={[{ required: true, type: "email", message: "Please enter valid email" }]}>
                  <Input placeholder="Enter Your Email ID" style={{ borderRadius: 10 }} />
                </Form.Item>
                <Form.Item name="amount" rules={[{ required: true, message: "Please enter fee amount" }]}>
                  <Input type="number" placeholder="Enter Fee Amount" style={{ borderRadius: 10 }} />
                </Form.Item>
                <Form.Item style={{ marginBottom: 12 }}>
                  <Button
                    type="primary"
                    htmlType="submit"
                    block
                    loading={loading}
                    style={{ background: "linear-gradient(90deg, #002855, #093c71, #0076ff)", borderRadius: 50, height: 52, fontWeight: 800, fontSize: 16, border: "none" }}
                  >
                    {loading ? "Processing..." : "Submit"}
                  </Button>
                </Form.Item>
                <div style={{ textAlign: "center" }}>
                  <Space size={6}>
                    <LockOutlined style={{ color: "#10b981" }} />
                    <Text type="secondary" style={{ fontSize: 12 }}>256-bit SSL Encrypted & Secure Payment</Text>
                  </Space>
                </div>
              </Form>
            </div>
          </Card>
        </div>

        {/* TRUST BADGES */}
        <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center", paddingTop: 16, borderTop: "1px solid #e2e8f0" }}>
          <Row justify="center" gutter={[32, 12]} style={{ marginBottom: 16 }}>
            {[
              "Instant Payment Confirmation",
              "GST Tax Invoice Issued",
              "Zero Processing Surcharge",
            ].map((t, i) => (
              <Col key={i}>
                <Space size={6}>
                  <CheckCircleFilled style={{ color: "#10b981" }} />
                  <Text strong style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 0.5, color: "#475569" }}>{t}</Text>
                </Space>
              </Col>
            ))}
          </Row>
          <Space size={20}>
            <CreditCardOutlined style={{ fontSize: 24, color: "#94a3b8" }} />
            {["VISA", "Mastercard", "RuPay", "UPI", "NetBanking"].map(p => (
              <Text key={p} strong style={{ fontSize: 12, color: "#64748b" }}>{p}</Text>
            ))}
          </Space>
        </div>

      </div>
    </div>
  );
}

export default PayOnline;
