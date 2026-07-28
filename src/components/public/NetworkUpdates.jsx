"use client";

import React from "react";
import Link from "next/link";
import { Card, Table, Typography, Tag } from "antd";
import { InfoCircleOutlined } from "@ant-design/icons";

const { Title, Paragraph, Text } = Typography;

const updates = [
  { date: "July 27, 2026", title: "Kurukshetra University Online BCom Admission Guide 2026", slug: "kurukshetra-university-online-bcom-2026" },
  { date: "July 27, 2026", title: "Top Online Universities in Uttarakhand 2026 | Complete Guide", slug: "top-online-universities-uttarakhand-2026" },
  { date: "July 27, 2026", title: "University of Calicut Distance MCom Admission Process 2026", slug: "calicut-university-distance-mcom-2026" },
  { date: "July 27, 2026", title: "Distance MA Colleges in Odisha: Fees & Admission Guide", slug: "distance-ma-colleges-odisha-2026" },
  { date: "July 27, 2026", title: "Distance MCA Colleges in Tripura: Fees & Admission", slug: "distance-mca-colleges-tripura-2026" },
  { date: "July 27, 2026", title: "Mangalayatan University vs Amity University 2026: Which is Better?", slug: "mangalayatan-vs-amity-university-2026" },
  { date: "July 27, 2026", title: "Distance MBA Universities in Maharashtra 2026 | Fees & Guide", slug: "distance-mba-universities-maharashtra-2026" },
  { date: "July 27, 2026", title: "Explore Career Opportunities after MBA from Sharda University Online in 2026", slug: "career-opportunities-after-sharda-online-mba-2026" },
  { date: "July 23, 2026", title: "Sree Narayana Guru Open University Distance MBA Admission 2026", slug: "sree-narayana-guru-distance-mba-2026" },
  { date: "July 22, 2026", title: "Central University of Himachal Pradesh Online MBA Admission 2026", slug: "central-university-himachal-online-mba-2026" },
  { date: "July 21, 2026", title: "University of Calicut Distance BA Admission 2026: Complete Guide for Students", slug: "calicut-university-distance-ba-2026" },
  { date: "July 20, 2026", title: "Top 10 Distance Universities in Chandigarh 2026 Rankings", slug: "top-10-distance-universities-chandigarh-2026" },
  { date: "July 20, 2026", title: "Online MCA Colleges in Dehradun: Fees & Eligibility 2026", slug: "online-mca-colleges-dehradun-2026" },
  { date: "July 18, 2026", title: "Bangalore University Online MA in Karnataka", slug: "bangalore-university-online-ma-karnataka" },
  { date: "July 18, 2026", title: "GGSIPU Jobs Career Scope, Placements & Salary Details", slug: "ggsipu-placements-salary-scope-2026" },
  { date: "July 17, 2026", title: "Alagappa University Online MBA Specializations & Fees", slug: "alagappa-university-online-mba-fees-2026" },
  { date: "July 17, 2026", title: "Amity Distance MSc Information Technology Admission 2026", slug: "amity-distance-msc-it-2026" },
  { date: "July 15, 2026", title: "IGNOU Study Centres in Telangana: Complete List and Addresses", slug: "ignou-study-centres-telangana-2026" },
  { date: "July 15, 2026", title: "Osmania University Distance Education in Warangal", slug: "osmania-university-distance-education-warangal" },
  { date: "July 14, 2026", title: "Top Distance MBA Universities in Coimbatore 2026: Fees, Eligibility & Admission", slug: "top-distance-mba-coimbatore-2026" },
  { date: "July 14, 2026", title: "BLIS Distance Education 2026: Admission, Fees & Eligibility", slug: "blis-distance-education-2026" },
];

const columns = [
  {
    title: "Last Updated",
    dataIndex: "date",
    key: "date",
    width: "25%",
    render: d => <Text style={{ color: "#475569", fontSize: 13, whiteSpace: "nowrap" }}>{d}</Text>,
  },
  {
    title: "Latest Updates",
    dataIndex: "title",
    key: "title",
    render: (title, row) => (
      <Link href={`/blog/${row.slug}`} style={{ textDecoration: "none", color: "#0369a1", fontWeight: 600, fontSize: 13, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <span>{title}</span>
        <InfoCircleOutlined style={{ color: "#94a3b8", flexShrink: 0, fontSize: 14 }} />
      </Link>
    ),
  },
];

const tableData = updates.map((u, i) => ({ ...u, key: i }));

export function NetworkUpdates() {
  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", padding: "48px 0 80px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 24px" }}>

        {/* HEADER */}
        <div style={{ textAlign: "center", maxWidth: 800, margin: "0 auto 40px" }}>
          <Title level={1} style={{ color: "#093c71", marginBottom: 12 }}>Latest Network Updates</Title>
          <Paragraph style={{ color: "#64748b", fontSize: 14, lineHeight: 1.85 }}>
            Stay updated with the latest articles, university updates, admission last date, course information, and educational resources published across network websites covering government and private universities across India. Newly added content designed to help students and working professionals stay informed about online degree and distance education courses admissions.
          </Paragraph>
        </div>

        {/* TABLE */}
        <Card
          style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}
          styles={{ body: { padding: 0 } }}
        >
          <Table
            dataSource={tableData}
            columns={columns}
            pagination={{ pageSize: 10, showSizeChanger: false }}
            size="middle"
            onHeaderRow={() => ({ style: { background: "#093c71" } })}
            rowHoverable
            scroll={{ x: 600 }}
          />
        </Card>

      </div>
    </div>
  );
}

export default NetworkUpdates;
