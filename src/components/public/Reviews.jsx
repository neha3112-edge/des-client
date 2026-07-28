"use client";

import React, { useState } from "react";
import { Row, Col, Card, Button, Rate, Modal, Form, Input, Typography, Space, Tag } from "antd";
import { StarFilled, UserOutlined } from "@ant-design/icons";
import { message } from "antd";

const { Title, Paragraph, Text } = Typography;

const reviewsList = [
  { id: 1, name: "Manjula Shekar", time: "4 months ago", rating: 5, avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80", content: "Distance Education School helped me choose the perfect Online MBA university. The counselor explained all fees, UGC approvals, and exam schedules clearly. Highly recommended!" },
  { id: 2, name: "Ayush Dubey", time: "4 months ago", rating: 4, avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80", content: "Very well organised organisation. Counseling process was smooth. Got admission in LPU Online MCA without any hassle." },
  { id: 3, name: "Mandeep Khatkareya", time: "6 months ago", rating: 5, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80", content: "Best education counseling service for working professionals. They guided me through Chandigarh University distance MBA admission with zero extra charges." },
  { id: 4, name: "Sowmya Latha", time: "7 months ago", rating: 5, initials: "S", content: "I was confused between Jain University and Manipal Online for MCom. The counselor provided complete comparison of fees, syllabus, and placements." },
  { id: 5, name: "Pooja Verma", time: "8 months ago", rating: 5, avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80", content: "Excellent support team! Got instant query resolution regarding degree validity for government job exams. 100% genuine and helpful guidance." },
  { id: 6, name: "Rahul Deshmukh", time: "9 months ago", rating: 5, initials: "R", content: "Completed my BBA Distance admission smoothly. Their counselors are available on WhatsApp and call whenever needed. Great experience!" },
];

const filterOptions = ["all", "5", "4", "3"];

export function Reviews() {
  const [filterRating, setFilterRating] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  const filtered = filterRating === "all" ? reviewsList : reviewsList.filter(r => r.rating === parseInt(filterRating));

  const handleSubmit = () => {
    form.validateFields().then(() => {
      message.success("Thank you for submitting your review!");
      setModalOpen(false);
      form.resetFields();
    });
  };

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", padding: "48px 0 64px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 24px" }}>

        {/* HEADER */}
        <Card style={{ borderRadius: 20, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", marginBottom: 36 }} styles={{ body: { padding: 32 } }}>
          <Row align="middle" justify="space-between" gutter={[16, 16]}>
            <Col xs={24} sm={16}>
              <Title level={2} style={{ color: "#093c71", marginBottom: 6, marginTop: 0 }}>Student & Alumni Reviews</Title>
              <Paragraph type="secondary" style={{ marginBottom: 12, fontSize: 14 }}>
                Real experiences from students enrolled in UGC-DEB approved Online & Distance Universities.
              </Paragraph>
              <Space align="center">
                <Text style={{ fontSize: 28, fontWeight: 900 }}>4.8</Text>
                <Rate disabled defaultValue={5} style={{ fontSize: 18, color: "#f59e0b" }} />
                <Text type="secondary" style={{ fontSize: 12, fontWeight: 700 }}>(1,280+ Reviews)</Text>
              </Space>
            </Col>
            <Col xs={24} sm={8} style={{ textAlign: "right" }}>
              <Button type="primary" size="large" onClick={() => setModalOpen(true)}
                style={{ borderRadius: 12, height: 48, fontWeight: 700, fontSize: 14 }}>
                Write a Review
              </Button>
            </Col>
          </Row>
        </Card>

        {/* FILTER */}
        <Space wrap style={{ marginBottom: 28 }}>
          <Text type="secondary" strong style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 1 }}>Filter By:</Text>
          {filterOptions.map(val => (
            <Button
              key={val}
              type={filterRating === val ? "primary" : "default"}
              shape="round"
              size="middle"
              onClick={() => setFilterRating(val)}
              style={{ fontWeight: 700, fontSize: 12 }}
            >
              {val === "all" ? "All Reviews" : `${val} Stars`}
            </Button>
          ))}
        </Space>

        {/* REVIEW CARDS */}
        <Space direction="vertical" size={20} style={{ width: "100%" }}>
          {filtered.map(item => (
            <Card key={item.id} hoverable style={{ borderRadius: 16, background: "#f8fafc", boxShadow: "0 1px 8px rgba(0,0,0,0.05)", body: { padding: 28  } }}>
              <Row align="top" gutter={16} wrap={false}>
                <Col flex="52px">
                  {item.avatar
                    ? <img src={item.avatar} alt={item.name} style={{ width: 52, height: 52, borderRadius: "50%", objectFit: "cover", border: "2px solid #e2e8f0" }} />
                    : <div style={{ width: 52, height: 52, borderRadius: "50%", background: "#4f46e5", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 900 }}>{item.initials}</div>
                  }
                </Col>
                <Col flex="auto">
                  <Row align="middle" justify="space-between" style={{ marginBottom: 2 }}>
                    <Title level={5} style={{ margin: 0, color: "#1e293b" }}>{item.name}</Title>
                    <Rate disabled value={item.rating} style={{ fontSize: 14, color: "#f59e0b" }} />
                  </Row>
                  <Text type="secondary" style={{ fontSize: 12, display: "block", marginBottom: 8 }}>{item.time}</Text>
                  <Paragraph style={{ color: "#475569", fontSize: 14, lineHeight: 1.75, marginBottom: 0 }}>{item.content}</Paragraph>
                </Col>
              </Row>
            </Card>
          ))}
        </Space>

        {/* MODAL */}
        <Modal title={<Title level={4} style={{ color: "#093c71", margin: 0 }}>Share Your Review</Title>}
          open={modalOpen} onOk={handleSubmit} onCancel={() => setModalOpen(false)}
          okText="Submit Review" okButtonProps={{ style: { fontWeight: 700 } }}>
          <Form form={form} layout="vertical" style={{ paddingTop: 16 }}>
            <Form.Item name="rating" label="Your Rating" initialValue={5}>
              <Rate />
            </Form.Item>
            <Form.Item name="name" label="Full Name" rules={[{ required: true, message: "Please enter your name" }]}>
              <Input prefix={<UserOutlined />} placeholder="Enter your name" size="large" />
            </Form.Item>
            <Form.Item name="comment" label="Your Review" rules={[{ required: true, message: "Please write your review" }]}>
              <Input.TextArea rows={4} placeholder="Share your admission experience..." size="large" />
            </Form.Item>
          </Form>
        </Modal>

      </div>
    </div>
  );
}

export default Reviews;
