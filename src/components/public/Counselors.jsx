"use client";

import React from "react";
import { Row, Col, Card, Button, Carousel, Tag, Typography, Space } from "antd";
import { WhatsAppOutlined } from "@ant-design/icons";

const { Title, Paragraph, Text } = Typography;

const team = [
  { name: "Manisha Yadav", exp: "5 Years", guiding: "Human Rights Law", deg1: "MCom", uni1: "Lucknow University", deg2: "BBA, LLB", uni2: "Lucknow University", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80" },
  { name: "Neha Raj", exp: "4 Years", guiding: "Skill Development", deg1: "MBA HR & Marketing", uni1: "AKTU, Lucknow", deg2: "BSC", uni2: "Dr. Bhimrao Ambedkar University", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80" },
  { name: "A. Anitha", exp: "10 Years", guiding: "Management Students", deg1: "M.Phil in Management", uni1: "St. Peters University, Chennai", deg2: "BCOM", uni2: "Delhi University", img: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=600&q=80" },
  { name: "Kanchan Sharma", exp: "7 Years", guiding: "Marketing Students", deg1: "MBA Marketing", uni1: "AIMT Greater Noida", deg2: "BA Economics", uni2: "GNDU University", img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80" },
  { name: "Priya Singh", exp: "6 Years", guiding: "IT & Computer Degrees", deg1: "MCA", uni1: "Delhi University", deg2: "BCA", uni2: "IP University", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" },
  { name: "Rohan Verma", exp: "8 Years", guiding: "Distance & Executive MBA", deg1: "MBA Finance", uni1: "NMIMS University", deg2: "BBA", uni2: "AMU", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" },
];

export function Counselors() {
  return (
    <section style={{ background: "#f8fafc", padding: "64px 0", borderBottom: "1px solid #e2e8f0" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>

        {/* HEADER */}
        <div style={{ textAlign: "center", maxWidth: 800, margin: "0 auto 40px" }}>
          <Title level={2} style={{ color: "#092c4f", marginBottom: 12, marginTop: 0 }}>
            Our Trusted and Experienced{" "}
            <span style={{ color: "#0096ff" }}>Education Counselling Team</span>
          </Title>
          <Paragraph style={{ color: "#64748b", fontSize: 14, lineHeight: 1.8 }}>
            Get personalized guidance from our Online and Distance Education experts to find the right course, university, and career path. Our specialists help you navigate admissions, understand course options, and plan your future with confidence.
          </Paragraph>
        </div>

        {/* CAROUSEL */}
        <Carousel
          autoplay
          autoplaySpeed={3500}
          slidesToShow={4}
          slidesToScroll={1}
          dots
          responsive={[
            { breakpoint: 1280, settings: { slidesToShow: 3 } },
            { breakpoint: 768, settings: { slidesToShow: 2 } },
            { breakpoint: 480, settings: { slidesToShow: 1 } },
          ]}
        >
          {team.map((member, idx) => (
            <div key={idx} style={{ padding: "0 10px 16px" }}>
              <Card
                hoverable
                style={{ borderRadius: 16, overflow: "hidden", textAlign: "center", margin: "0 8px" }}
                styles={{ body: { padding: 20, display: "flex", flexDirection: "column", alignItems: "center" } }}
                cover={
                  <div style={{ position: "relative", height: 192, overflow: "hidden", background: "#f1f5f9" }}>
                    <img src={member.img} alt={member.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    <div style={{ position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)", background: "#a7f3d0", color: "#065f46", fontSize: 11, fontWeight: 700, padding: "2px 12px", borderRadius: 20, whiteSpace: "nowrap" }}>
                      {member.exp} of Experience
                    </div>
                  </div>
                }
              >
                <Title level={5} style={{ marginBottom: 2, marginTop: 0 }}>{member.name}</Title>
                <Text style={{ color: "#0369a1", fontSize: 12, display: "block", marginBottom: 12 }}>Guiding {member.guiding}</Text>

                <div style={{ borderTop: "1px solid #f1f5f9", paddingTop: 12, width: "100%", marginBottom: 16 }}>
                  <Space direction="vertical" size={6} style={{ width: "100%" }}>
                    <div>
                      <Text strong style={{ fontSize: 12, display: "block" }}>{member.deg1}</Text>
                      <Text type="secondary" style={{ fontSize: 11 }}>({member.uni1})</Text>
                    </div>
                    <div>
                      <Text strong style={{ fontSize: 12, display: "block" }}>{member.deg2}</Text>
                      <Text type="secondary" style={{ fontSize: 11 }}>({member.uni2})</Text>
                    </div>
                  </Space>
                </div>

                <Button
                  block
                  type="primary"
                  shape="round"
                  icon={<WhatsAppOutlined />}
                  onClick={() => window.open(`https://wa.me/919999999999?text=Hello%20${encodeURIComponent(member.name)},%20I%20need%20admission%20counseling`, "_blank")}
                  style={{ fontWeight: 800, fontSize: 12 }}
                >
                  Connect Now
                </Button>
              </Card>
            </div>
          ))}
        </Carousel>

      </div>
    </section>
  );
}

export default Counselors;
