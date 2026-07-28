"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Row, Col, Card, Typography, Tag, Pagination, Divider } from "antd";
import { RightOutlined } from "@ant-design/icons";

const { Title, Paragraph, Text } = Typography;

const blogs = [
  { id: 1, title: "MBA In Marketing Course Details Fees Admission 2026", category: "Blogs & Articles", img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80", excerpt: "Online MBA In Marketing Course Fees & Admission 2026. An Online MBA in Marketing is designed for working professionals seeking managerial leadership roles.", slug: "mba-in-marketing-course-details-2026" },
  { id: 2, title: "Central University of Punjab UG Admission 2026 Guide", category: "Blogs & Articles", img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80", excerpt: "Table of Contents: Eligibility, CUET scores, Courses, Fees, Important Dates & How to Apply for Central University of Punjab UG Admissions.", slug: "central-university-of-punjab-ug-admission-2026" },
  { id: 3, title: "Best online MBA in the World 2026: Top Programs, Fees & ROI", category: "Blogs & Articles", img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80", excerpt: "Explore top global online MBA programs in 2026. Complete analysis of global accreditations (AACSB, AMBA, EQUIS), ranking, fees, and career growth.", slug: "best-online-mba-in-world-2026" },
  { id: 4, title: "Distance Learning Vs Online Degree: Key Differences 2026", category: "Blogs & Articles", img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80", excerpt: "Understand the major differences between Distance Learning and Online Degrees in terms of LMS delivery, exam centers, and UGC approvals.", slug: "distance-learning-vs-online-degree-2026" },
  { id: 5, title: "UGC-DEB Approved Online Universities Full List 2026", category: "Blogs & Articles", img: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80", excerpt: "Complete verified list of UGC-DEB entitled universities offering distance and online degree programs for the July 2026 session.", slug: "ugc-deb-approved-online-universities-list-2026" },
  { id: 6, title: "Top 10 Online MCA Colleges in India 2026", category: "Blogs & Articles", img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80", excerpt: "Discover the top AICTE & UGC-DEB approved MCA online colleges offering specialized tracks in Full-Stack, AI & Cloud Computing.", slug: "top-10-online-mca-colleges-india-2026" },
];

export function Blog() {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div style={{ background: "#fff", minHeight: "100vh", padding: "32px 0 64px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>

        <Title level={1} style={{ color: "#0f172a", marginBottom: 4 }}>Blogs & Articles</Title>
        <Divider style={{ marginTop: 8 }} />

        <Row gutter={[32, 32]} style={{ marginBottom: 48 }}>
          {blogs.map(blog => (
            <Col xs={24} sm={12} lg={8} key={blog.id}>
              <Link href={`/blog/${blog.slug}`} style={{ textDecoration: "none" }}>
                <Card
                  hoverable
                  style={{ borderRadius: 16, overflow: "hidden", height: "100%" }}
                  styles={{ body: { padding: 0, display: "flex", flexDirection: "column" } }}
                  cover={
                    <div style={{ position: "relative", overflow: "hidden", aspectRatio: "16/9" }}>
                      <img src={blog.img} alt={blog.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.4s ease" }} />
                      <div style={{ position: "absolute", top: 10, left: 10, background: "rgba(0,0,0,0.75)", color: "#fff", fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 4, backdropFilter: "blur(4px)" }}>
                        SODE Official
                      </div>
                    </div>
                  }
                >
                  <div style={{ padding: 20, display: "flex", flexDirection: "column", flex: 1 }}>
                    <Tag color="blue" style={{ marginBottom: 8, fontWeight: 700, fontSize: 10, alignSelf: "flex-start" }}>{blog.category}</Tag>
                    <Title level={5} style={{ marginTop: 0, marginBottom: 8, lineHeight: 1.4, color: "#0f172a" }}>{blog.title}</Title>
                    <Paragraph ellipsis={{ rows: 3 }} style={{ color: "#64748b", fontSize: 13, flex: 1, marginBottom: 16 }}>{blog.excerpt}</Paragraph>
                    <Text style={{ color: "#0076ff", fontWeight: 700, fontSize: 13 }}>
                      Read Article <RightOutlined style={{ fontSize: 10 }} />
                    </Text>
                  </div>
                </Card>
              </Link>
            </Col>
          ))}
        </Row>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <Pagination
            current={currentPage}
            onChange={setCurrentPage}
            total={1420}
            pageSize={10}
            showSizeChanger={false}
          />
        </div>

      </div>
    </div>
  );
}

export default Blog;
