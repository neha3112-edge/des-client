"use client";

import React from "react";
import Link from "next/link";
import {
  Row, Col, Card, Button, Typography, Space, Tag, Collapse, Descriptions, Divider
} from "antd";
import {
  ClockCircleOutlined, CheckCircleFilled, SafetyCertificateOutlined, BookOutlined,
  TrophyOutlined, RightOutlined
} from "@ant-design/icons";
import { useModal } from "@/context";

const { Title, Paragraph, Text } = Typography;

const specializationData = {
  "banking-and-finance-management": {
    parent: "MBA", parentSlug: "mba",
    title: "MBA in Banking and Finance Management",
    short: "MBA Banking & Finance",
    about: "Master banking operations, financial risk, treasury management, and regulatory compliance. Ideal for professionals targeting careers in banking, financial services, and insurance sectors.",
    eligibility: "Graduation in any stream with minimum 50% marks",
    duration: "2 Years", semesters: "4 Semesters",
    fee: "₹30,000–₹60,000 / Semester",
    careers: ["Bank Manager", "Financial Analyst", "Risk Manager", "Investment Banker", "Treasury Manager"],
    subjects: ["Financial Markets", "Banking Operations", "Risk & Credit Management", "Investment Banking", "Regulatory Framework", "Treasury Management"],
  },
  "business-analytics": {
    parent: "MBA", parentSlug: "mba",
    title: "MBA in Business Analytics",
    short: "MBA Business Analytics",
    about: "Develop expertise in data-driven decision making, business intelligence, predictive modeling, and analytics tools like Python, R, Tableau.",
    eligibility: "Graduation in any stream (50%)",
    duration: "2 Years", semesters: "4 Semesters",
    fee: "₹35,000–₹65,000 / Semester",
    careers: ["Business Analyst", "Data Analyst", "Analytics Manager", "BI Developer", "Product Manager"],
    subjects: ["Business Statistics", "Data Mining", "Predictive Modeling", "Big Data Analytics", "Business Intelligence Tools", "Machine Learning Basics"],
  },
  "marketing": {
    parent: "MBA", parentSlug: "mba",
    title: "MBA in Marketing",
    short: "MBA Marketing",
    about: "Learn digital marketing, brand management, consumer behavior, sales strategy, and marketing analytics.",
    eligibility: "Graduation in any stream (50%)",
    duration: "2 Years", semesters: "4 Semesters",
    fee: "₹25,000–₹55,000 / Semester",
    careers: ["Marketing Manager", "Brand Manager", "Digital Marketing Head", "Product Manager", "Sales Manager"],
    subjects: ["Consumer Behaviour", "Brand Management", "Digital Marketing", "Marketing Analytics", "Sales & Distribution", "Integrated Marketing Communication"],
  },
  "finance": {
    parent: "MBA", parentSlug: "mba",
    title: "MBA in Finance",
    short: "MBA Finance",
    about: "Specialize in corporate finance, investment analysis, financial planning, and portfolio management.",
    eligibility: "Graduation in any stream (50%)",
    duration: "2 Years", semesters: "4 Semesters",
    fee: "₹30,000–₹60,000 / Semester",
    careers: ["Finance Manager", "CFO", "Investment Analyst", "Portfolio Manager", "Financial Controller"],
    subjects: ["Corporate Finance", "Security Analysis", "Portfolio Management", "Financial Derivatives", "Mergers & Acquisitions", "Financial Econometrics"],
  },
  "hr-management": {
    parent: "MBA", parentSlug: "mba",
    title: "MBA in HR Management",
    short: "MBA HRM",
    about: "Master human resource management, organizational behavior, talent acquisition, and learning & development.",
    eligibility: "Graduation in any stream (50%)",
    duration: "2 Years", semesters: "4 Semesters",
    fee: "₹25,000–₹50,000 / Semester",
    careers: ["HR Manager", "Talent Acquisition Head", "L&D Manager", "CHRO", "Compensation & Benefits Manager"],
    subjects: ["Human Resource Management", "Organizational Behaviour", "Talent Management", "Labour Laws", "Training & Development", "HR Analytics"],
  },
  "information-technology": {
    parent: "MBA", parentSlug: "mba",
    title: "MBA in Information Technology",
    short: "MBA IT",
    about: "Bridge business and technology with MBA IT. Covers IT strategy, digital transformation, project management, and enterprise systems.",
    eligibility: "Graduation in any stream (50%)",
    duration: "2 Years", semesters: "4 Semesters",
    fee: "₹30,000–₹60,000 / Semester",
    careers: ["IT Manager", "CTO", "IT Project Manager", "Digital Transformation Lead", "Systems Analyst"],
    subjects: ["IT Strategy", "ERP Systems", "Digital Business", "Cybersecurity Management", "Cloud Computing Basics", "Project Management"],
  },
  "international-business": {
    parent: "MBA", parentSlug: "mba",
    title: "MBA in International Business",
    short: "MBA IB",
    about: "Develop global business acumen through international trade, cross-cultural management, export-import, and global marketing strategies.",
    eligibility: "Graduation in any stream (50%)",
    duration: "2 Years", semesters: "4 Semesters",
    fee: "₹30,000–₹65,000 / Semester",
    careers: ["International Business Manager", "Export Manager", "Global Marketing Manager", "Trade Analyst", "Country Manager"],
    subjects: ["International Trade", "Cross-Cultural Management", "Global Marketing", "Export-Import Management", "International Finance", "Trade Laws"],
  },
  "general-management": {
    parent: "MBA", parentSlug: "mba",
    title: "MBA in General Management",
    short: "MBA General Management",
    about: "A comprehensive MBA covering all core business areas including finance, HR, marketing, operations and strategy.",
    eligibility: "Graduation in any stream (50%)",
    duration: "2 Years", semesters: "4 Semesters",
    fee: "₹25,000–₹50,000 / Semester",
    careers: ["General Manager", "Operations Manager", "Business Development Manager", "Management Consultant", "Entrepreneur"],
    subjects: ["Principles of Management", "Organisational Behaviour", "Business Economics", "Financial Management", "Marketing Management", "Strategic Management"],
  },
  "artificial-intelligence": {
    parent: "MCA", parentSlug: "mca",
    title: "MCA in Artificial Intelligence",
    short: "MCA AI",
    about: "Specialize in machine learning, deep learning, natural language processing, and computer vision.",
    eligibility: "BCA / BSc IT / BTech / Graduation with Mathematics",
    duration: "2 Years", semesters: "4 Semesters",
    fee: "₹30,000–₹60,000 / Semester",
    careers: ["AI Engineer", "ML Engineer", "Data Scientist", "NLP Engineer", "Research Scientist"],
    subjects: ["Machine Learning", "Deep Learning", "Natural Language Processing", "Computer Vision", "Neural Networks", "AI Ethics"],
  },
  "cloud-computing": {
    parent: "MCA", parentSlug: "mca",
    title: "MCA in Cloud Computing",
    short: "MCA Cloud Computing",
    about: "Master AWS, Azure, GCP platforms along with DevOps, containerization, and cloud architecture.",
    eligibility: "BCA / BSc IT / BTech",
    duration: "2 Years", semesters: "4 Semesters",
    fee: "₹28,000–₹55,000 / Semester",
    careers: ["Cloud Architect", "DevOps Engineer", "Cloud Developer", "Site Reliability Engineer", "Solutions Architect"],
    subjects: ["Cloud Architecture", "AWS / Azure / GCP", "DevOps & CI/CD", "Containerization (Docker, K8s)", "Microservices", "Cloud Security"],
  },
  "cyber-security": {
    parent: "MCA", parentSlug: "mca",
    title: "MCA in Cyber Security",
    short: "MCA Cyber Security",
    about: "Learn ethical hacking, network security, digital forensics, and cybersecurity frameworks.",
    eligibility: "BCA / BSc IT / BTech",
    duration: "2 Years", semesters: "4 Semesters",
    fee: "₹28,000–₹55,000 / Semester",
    careers: ["Cybersecurity Analyst", "Ethical Hacker", "Security Architect", "SOC Analyst", "Forensic Investigator"],
    subjects: ["Network Security", "Ethical Hacking", "Digital Forensics", "Cryptography", "SIEM Tools", "Incident Response"],
  },
  "data-science": {
    parent: "MCA", parentSlug: "mca",
    title: "MCA in Data Science",
    short: "MCA Data Science",
    about: "Build expertise in data analysis, statistical modeling, big data platforms, and visualization tools.",
    eligibility: "BCA / BSc IT / Graduation with Mathematics",
    duration: "2 Years", semesters: "4 Semesters",
    fee: "₹30,000–₹60,000 / Semester",
    careers: ["Data Scientist", "Data Engineer", "ML Engineer", "Analytics Consultant", "BI Developer"],
    subjects: ["Statistics for Data Science", "Big Data (Hadoop/Spark)", "Python & R", "Data Visualization", "Predictive Analytics", "Deep Learning"],
  },
  "english": {
    parent: "MA", parentSlug: "ma",
    title: "MA in English",
    short: "MA English",
    about: "Explore English literature, linguistics, communication, and creative writing.",
    eligibility: "Graduation in English / Arts / any stream",
    duration: "2 Years", semesters: "4 Semesters",
    fee: "₹8,000–₹20,000 / Semester",
    careers: ["English Teacher", "Content Writer", "Editor", "Copywriter", "Lecturer"],
    subjects: ["British Literature", "American Literature", "Literary Criticism", "Linguistics", "Post-Colonial Studies", "Creative Writing"],
  },
  "economics": {
    parent: "MA", parentSlug: "ma",
    title: "MA in Economics",
    short: "MA Economics",
    about: "Study macroeconomics, microeconomics, econometrics, and economic policy.",
    eligibility: "Graduation in Economics / Commerce / Arts",
    duration: "2 Years", semesters: "4 Semesters",
    fee: "₹8,000–₹20,000 / Semester",
    careers: ["Economist", "Policy Analyst", "Research Analyst", "Banking Professional", "IAS/IPS aspirant"],
    subjects: ["Macro Economics", "Micro Economics", "Econometrics", "Development Economics", "International Trade", "Public Finance"],
  },
  "history": {
    parent: "MA", parentSlug: "ma",
    title: "MA in History",
    short: "MA History",
    about: "Deep dive into ancient, medieval, and modern history, historiography, and cultural studies.",
    eligibility: "Graduation in History / Arts",
    duration: "2 Years", semesters: "4 Semesters",
    fee: "₹7,000–₹18,000 / Semester",
    careers: ["History Teacher", "UPSC aspirant", "Archaeologist", "Museum Curator", "Research Scholar"],
    subjects: ["Ancient Indian History", "Medieval History", "Modern History", "Historiography", "World History", "Cultural Studies"],
  },
  "psychology": {
    parent: "MA", parentSlug: "ma",
    title: "MA in Psychology",
    short: "MA Psychology",
    about: "Study human behavior, mental health, counseling, and organizational psychology.",
    eligibility: "Graduation in Psychology / Arts / Science",
    duration: "2 Years", semesters: "4 Semesters",
    fee: "₹8,000–₹22,000 / Semester",
    careers: ["Clinical Psychologist", "Counselor", "HR Specialist", "School Psychologist", "Mental Health Advisor"],
    subjects: ["Clinical Psychology", "Abnormal Psychology", "Counseling Techniques", "Organizational Psychology", "Research Methods", "Psychotherapy"],
  },
  "sociology": {
    parent: "MA", parentSlug: "ma",
    title: "MA in Sociology",
    short: "MA Sociology",
    about: "Explore social structures, culture, and human societies.",
    eligibility: "Graduation in Sociology / Arts / Social Sciences",
    duration: "2 Years", semesters: "4 Semesters",
    fee: "₹7,000–₹18,000 / Semester",
    careers: ["Social Worker", "Research Analyst", "NGO Professional", "Policy Consultant", "Academician"],
    subjects: ["Sociological Theory", "Social Research Methods", "Indian Society", "Gender Studies", "Social Stratification", "Urban Sociology"],
  },
  "political-science": {
    parent: "MA", parentSlug: "ma",
    title: "MA in Political Science",
    short: "MA Political Science",
    about: "Study government, international relations, political theory, and public administration.",
    eligibility: "Graduation in Political Science / Arts",
    duration: "2 Years", semesters: "4 Semesters",
    fee: "₹7,000–₹18,000 / Semester",
    careers: ["UPSC aspirant", "Political Analyst", "Diplomat", "Policy Researcher", "Journalist"],
    subjects: ["Political Theory", "Indian Government & Politics", "International Relations", "Comparative Politics", "Public Administration", "Constitutional Law"],
  },
};

export function SpecializationDetail({ slug = "marketing" }) {
  const { openCounselingModal } = useModal();
  const data = specializationData[slug] || specializationData["marketing"];

  const faqItems = [
    {
      key: "1",
      label: `Is Distance ${data.short} recognized for jobs?`,
      children: `Yes! Distance ${data.short} from UGC-DEB approved universities is fully equivalent to regular degrees for both private and government sector jobs in India.`,
    },
    {
      key: "2",
      label: `What is the exam mode for Distance ${data.short}?`,
      children: `Exams are conducted in online remote proctored mode. Students can give exams from home using a laptop with webcam access.`,
    },
    {
      key: "3",
      label: `Can I pursue ${data.short} while working?`,
      children: `Absolutely! Distance and online education is specifically designed for working professionals. All classes are recorded and available 24/7 on the LMS portal.`,
    },
  ];

  const descItems = [
    { key: "1", label: "Duration", children: <Tag color="blue" style={{ fontWeight: 700, fontSize: 13 }}>{data.duration}</Tag> },
    { key: "2", label: "Semesters", children: <Tag color="purple" style={{ fontWeight: 700, fontSize: 13 }}>{data.semesters}</Tag> },
    { key: "3", label: "Eligibility", children: <Text strong>{data.eligibility}</Text> },
    { key: "4", label: "Mode", children: <Tag color="cyan" style={{ fontWeight: 700 }}>Distance / Online</Tag> },
    { key: "5", label: "Exam Mode", children: <Tag color="orange" style={{ fontWeight: 700 }}>Remote Proctored</Tag> },
    { key: "6", label: "Approvals", children: <><Tag color="green" style={{ fontWeight: 700 }}>UGC-DEB</Tag><Tag color="gold" style={{ fontWeight: 700 }}>NAAC</Tag></> },
    { key: "7", label: "Semester Fee", children: <Text strong style={{ color: "#059669", fontSize: 15 }}>{data.fee}</Text> },
  ];

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", paddingBottom: 64 }}>

      {/* HERO */}
      <div style={{ background: "linear-gradient(135deg, #063b71 0%, #0076ff 100%)", padding: "56px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Space size={4} style={{ marginBottom: 12 }}>
            <Link href="/online-courses" style={{ color: "#94a3b8", textDecoration: "none", fontSize: 12 }}>Courses</Link>
            <RightOutlined style={{ color: "#94a3b8", fontSize: 10 }} />
            <Link href={`/courses/${data.parentSlug}`} style={{ color: "#94a3b8", textDecoration: "none", fontSize: 12 }}>{data.parent}</Link>
            <RightOutlined style={{ color: "#94a3b8", fontSize: 10 }} />
            <Text style={{ color: "#e2e8f0", fontSize: 12 }}>{data.short}</Text>
          </Space>
          <Title level={1} style={{ color: "#fff", margin: 0, fontSize: 34, fontWeight: 900 }}>{data.title}</Title>
          <Paragraph style={{ color: "#bfdbfe", marginTop: 12, fontSize: 15, maxWidth: 700, marginBottom: 0 }}>{data.about}</Paragraph>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px 0" }}>

        {/* DESCRIPTIONS TABLE */}
        <Card style={{ borderRadius: 16, boxShadow: "0 2px 16px rgba(0,0,0,0.07)", marginBottom: 32 }} styles={{ body: { padding: 28 } }}>
          <Descriptions items={descItems} bordered column={{ xs: 1, sm: 2, md: 3 }} size="middle" />
        </Card>

        <Row gutter={[32, 32]} style={{ marginBottom: 32 }}>

          {/* SUBJECTS */}
          <Col xs={24} lg={12}>
            <Card
              title={<Space><BookOutlined style={{ color: "#0076ff" }} /><Text strong style={{ fontSize: 15 }}>Key Subjects</Text></Space>}
              style={{ borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", height: "100%", body: { padding: 24  } }}
            >
              <Space direction="vertical" size={12} style={{ width: "100%" }}>
                {data.subjects.map((s, i) => (
                  <Space key={i} align="start">
                    <CheckCircleFilled style={{ color: "#0076ff", fontSize: 14, marginTop: 2 }} />
                    <Text style={{ fontSize: 13, color: "#374151" }}>{s}</Text>
                  </Space>
                ))}
              </Space>
            </Card>
          </Col>

          {/* CAREER SCOPE */}
          <Col xs={24} lg={12}>
            <Card
              title={<Space><TrophyOutlined style={{ color: "#f59e0b" }} /><Text strong style={{ fontSize: 15 }}>Career Opportunities</Text></Space>}
              style={{ borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", height: "100%" }}
              styles={{ body: { padding: 24, display: "flex", flexDirection: "column" } }}
            >
              <Space wrap size={[8, 10]} style={{ marginBottom: "auto" }}>
                {data.careers.map((c, i) => (
                  <Tag key={i} color="blue" style={{ fontSize: 13, padding: "4px 14px", borderRadius: 20, fontWeight: 600 }}>{c}</Tag>
                ))}
              </Space>
              <Divider style={{ margin: "20px 0" }} />
              <Button
                type="primary"
                size="large"
                block
                onClick={openCounselingModal}
                style={{ background: "#008000", borderColor: "#008000", borderRadius: 10, fontWeight: 800, height: 48 }}
              >
                Get Free Admission Counseling
              </Button>
            </Card>
          </Col>

        </Row>

        {/* FAQs */}
        <Card
          title={<Text strong style={{ fontSize: 15 }}>Frequently Asked Questions</Text>}
          style={{ borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", body: { padding: 24  } }}
        >
          <Collapse items={faqItems} defaultActiveKey={["1"]} size="large" style={{ background: "transparent", border: "none" }} />
        </Card>

      </div>
    </div>
  );
}

export { specializationData };
export default SpecializationDetail;
