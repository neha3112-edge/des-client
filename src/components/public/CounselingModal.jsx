"use client";

import React from "react";
import {
  Modal, Form, Input, Select, Button, Typography, Space, message
} from "antd";
import {
  UserOutlined, PhoneOutlined, MailOutlined, BookOutlined, EnvironmentOutlined, CheckCircleFilled
} from "@ant-design/icons";

import { useRouter } from "next/navigation";

const { Title, Text } = Typography;
const { Option } = Select;

const courses = [
  "MBA", "MCA", "MCom", "MSc", "MA", "MLib",
  "BBA", "BCA", "BCom", "BSc", "BA", "BLib",
  "PG Diploma", "Certificate Course", "Other",
];

const states = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan",
  "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh",
  "Uttarakhand", "West Bengal", "Outside India",
];

const benefits = [
  "100% Free — No charges ever",
  "Expert counselors with 8+ years experience",
  "Guidance from course selection to final admission",
  "Up to 20% scholarship coupon on select universities",
  "UGC-DEB approved university recommendations only",
];

export function CounselingModal({ open, onClose }) {
  const [form] = Form.useForm();
  const router = useRouter();

  const handleFinish = (values) => {
    console.log("Counseling form submitted:", values);
    message.success("Thank you! Redirecting...");
    form.resetFields();
    onClose();
    router.push("/thank-you");
  };

  return (
    <Modal
      open={open}
      onCancel={() => { form.resetFields(); onClose(); }}
      footer={null}
      centered
      width={860}
      styles={{ body: { padding: 0 } }}
      style={{ borderRadius: 20, overflow: "hidden" }}
    >
      <div style={{ display: "flex", minHeight: 520 }}>

        {/* LEFT: BENEFITS PANEL */}
        <div
          style={{
            flex: "0 0 300px",
            background: "linear-gradient(160deg, #063b71 0%, #0076ff 100%)",
            padding: "40px 28px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ marginBottom: 8 }}>
              <Text style={{ color: "#93c5fd", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>
                100% Free Counseling
              </Text>
            </div>
            <Title level={3} style={{ color: "#fff", marginTop: 0, marginBottom: 20, fontWeight: 900, lineHeight: 1.3 }}>
              Get Expert Admission Guidance
            </Title>
            <Text style={{ color: "#bfdbfe", fontSize: 13, lineHeight: 1.7, display: "block", marginBottom: 28 }}>
              Talk to our distance education specialists and get personalized guidance for your career goals.
            </Text>

            <Space direction="vertical" size={12} style={{ width: "100%" }}>
              {benefits.map((b, i) => (
                <Space key={i} align="start" size={8}>
                  <CheckCircleFilled style={{ color: "#86efac", fontSize: 14, marginTop: 2, flexShrink: 0 }} />
                  <Text style={{ color: "#e0f2fe", fontSize: 12, lineHeight: 1.5 }}>{b}</Text>
                </Space>
              ))}
            </Space>
          </div>

          <div style={{ marginTop: 32, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.15)" }}>
            <Text style={{ color: "#bfdbfe", fontSize: 12, display: "block", marginBottom: 4 }}>📞 Call Us Directly</Text>
            <a href="tel:+917065777755" style={{ color: "#fff", fontWeight: 900, fontSize: 17, textDecoration: "none" }}>
              +91 7065 7777 55
            </a>
          </div>
        </div>

        {/* RIGHT: FORM */}
        <div style={{ flex: 1, padding: "36px 36px 36px 32px" }}>
          <Title level={4} style={{ marginTop: 0, marginBottom: 4, color: "#0f172a" }}>
            Book Free Counseling Session
          </Title>
          <Text type="secondary" style={{ fontSize: 13, display: "block", marginBottom: 24 }}>
            Fill in your details and get upto <Text strong style={{ color: "#dc2626" }}>20% Scholarship Coupon</Text>
          </Text>

          <Form
            form={form}
            layout="vertical"
            size="large"
            onFinish={handleFinish}
            requiredMark={false}
          >
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>

              <Form.Item
                name="name"
                label={<Text strong style={{ fontSize: 13 }}>Full Name</Text>}
                rules={[{ required: true, message: "Please enter your name" }]}
              >
                <Input
                  prefix={<UserOutlined style={{ color: "#94a3b8" }} />}
                  placeholder="Your full name"
                  style={{ borderRadius: 10 }}
                />
              </Form.Item>

              <Form.Item
                name="phone"
                label={<Text strong style={{ fontSize: 13 }}>Mobile Number</Text>}
                rules={[
                  { required: true, message: "Please enter your mobile" },
                  { pattern: /^[0-9]{10}$/, message: "Enter valid 10-digit mobile" },
                ]}
              >
                <Input
                  prefix={<PhoneOutlined style={{ color: "#94a3b8" }} />}
                  addonBefore="+91"
                  placeholder="10-digit mobile"
                  maxLength={10}
                  style={{ borderRadius: 10 }}
                />
              </Form.Item>

              <Form.Item
                name="email"
                label={<Text strong style={{ fontSize: 13 }}>Email Address</Text>}
                rules={[
                  { required: true, message: "Please enter email" },
                  { type: "email", message: "Enter valid email" },
                ]}
              >
                <Input
                  prefix={<MailOutlined style={{ color: "#94a3b8" }} />}
                  placeholder="your@email.com"
                  style={{ borderRadius: 10 }}
                />
              </Form.Item>

              <Form.Item
                name="course"
                label={<Text strong style={{ fontSize: 13 }}>Interested Course</Text>}
                rules={[{ required: true, message: "Please select a course" }]}
              >
                <Select
                  placeholder="Select course"
                  suffixIcon={<BookOutlined />}
                  style={{ borderRadius: 10 }}
                  showSearch
                >
                  {courses.map(c => <Option key={c} value={c}>{c}</Option>)}
                </Select>
              </Form.Item>

              <Form.Item
                name="state"
                label={<Text strong style={{ fontSize: 13 }}>State</Text>}
                rules={[{ required: true, message: "Please select your state" }]}
              >
                <Select
                  placeholder="Your state"
                  suffixIcon={<EnvironmentOutlined />}
                  style={{ borderRadius: 10 }}
                  showSearch
                >
                  {states.map(s => <Option key={s} value={s}>{s}</Option>)}
                </Select>
              </Form.Item>

              <Form.Item
                name="qualification"
                label={<Text strong style={{ fontSize: 13 }}>Highest Qualification</Text>}
                rules={[{ required: true, message: "Please select qualification" }]}
              >
                <Select placeholder="Your qualification" style={{ borderRadius: 10 }}>
                  <Option value="10th">10th Passed</Option>
                  <Option value="12th">12th Passed</Option>
                  <Option value="grad">Graduation</Option>
                  <Option value="postgrad">Post Graduation</Option>
                  <Option value="other">Other</Option>
                </Select>
              </Form.Item>

            </div>

            <Form.Item style={{ marginBottom: 8, marginTop: 4 }}>
              <Button
                type="primary"
                htmlType="submit"
                block
                size="large"
                style={{
                  background: "linear-gradient(90deg, #063b71, #0076ff)",
                  border: "none",
                  borderRadius: 12,
                  height: 52,
                  fontWeight: 900,
                  fontSize: 16,
                  letterSpacing: 0.5,
                }}
              >
                Get Free Counseling Now →
              </Button>
            </Form.Item>

            <Text type="secondary" style={{ fontSize: 11, display: "block", textAlign: "center" }}>
              🔒 Your information is 100% secure and shared only with UGC-DEB approved universities for counseling purposes.
            </Text>
          </Form>
        </div>

      </div>
    </Modal>
  );
}

export default CounselingModal;
