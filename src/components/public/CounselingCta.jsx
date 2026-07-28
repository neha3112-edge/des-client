"use client";

import React from "react";
import { Row, Col, Button, Typography, Space } from "antd";
import {
  VideoCameraOutlined, CommentOutlined, MobileOutlined, PhoneOutlined,
} from "@ant-design/icons";
import { useModal } from "@/context";

const { Title, Paragraph, Text } = Typography;

const ctaButtons = [
  { icon: <VideoCameraOutlined />, label: "Schedule Video Call" },
  { icon: <CommentOutlined />, label: "Live Chat with Experts" },
  { icon: <MobileOutlined />, label: "Request Call Back" },
  { icon: <PhoneOutlined />, label: "Ask A Query" },
];

export function CounselingCta() {
  const { openCounselingModal } = useModal();

  return (
    <section style={{ background: "#fff", padding: "48px 0", borderBottom: "1px solid #e2e8f0" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <Row gutter={[48, 32]} align="middle">

          {/* LEFT: TEXT + BUTTONS */}
          <Col xs={24} lg={14}>
            <Text style={{ fontSize: 16, color: "#475569", display: "block", marginBottom: 8 }}>
              Need Help Choosing the Right Course or University?
            </Text>
            <Title level={2} style={{ color: "#0f172a", fontWeight: 900, marginTop: 0, marginBottom: 16, lineHeight: 1.2 }}>
              Get 100% Free Expert Counselling
            </Title>
            <Paragraph style={{ color: "#64748b", fontSize: 14, lineHeight: 1.8, marginBottom: 28, maxWidth: 560 }}>
              Connect with our experts via <Text strong style={{ color: "#1e293b" }}>chat, phone call, or video consultation</Text>, at a time that fits your schedule.
            </Paragraph>
            <Row gutter={[16, 16]} style={{ maxWidth: 560 }}>
              {ctaButtons.map((btn, i) => (
                <Col xs={24} sm={12} key={i}>
                  <Button
                    block
                    size="large"
                    icon={btn.icon}
                    onClick={openCounselingModal}
                    style={{
                      background: "#008000",
                      borderColor: "#008000",
                      color: "#fff",
                      fontWeight: 800,
                      borderRadius: 10,
                      height: 48,
                      fontSize: 14,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                    }}
                  >
                    {btn.label}
                  </Button>
                </Col>
              ))}
            </Row>
          </Col>

          {/* RIGHT: COUNSELOR IMAGE */}
          <Col xs={24} lg={10} style={{ display: "flex", justifyContent: "flex-end" }}>
            <div style={{ maxWidth: 400, width: "100%", borderRadius: 16, overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}>
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
                alt="Student Counselor"
                style={{ width: "100%", height: "auto", maxHeight: 420, objectFit: "cover", display: "block", filter: "grayscale(100%) contrast(1.25)" }}
              />
            </div>
          </Col>

        </Row>
      </div>
    </section>
  );
}

export default CounselingCta;
