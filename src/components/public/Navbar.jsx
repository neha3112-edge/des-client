"use client";

import React, { useState } from "react";
import {
  Layout,
  Button,
  Drawer,
  Input,
  Dropdown,
  Space,
} from "antd";
import {
  DownOutlined,
  MenuOutlined,
  PhoneOutlined,
  SearchOutlined,
  SafetyCertificateOutlined,
  StarFilled,
  RightOutlined,
  ReadOutlined,
  TrophyOutlined,
  CheckCircleFilled,
  BookOutlined,
  InfoCircleOutlined,
  CustomerServiceOutlined,
} from "@ant-design/icons";
import { useAuth } from "@/context";
import { useRouter } from "next/navigation";
import Link from "next/link";

const { Header } = Layout;

// --- MEGA MENU DATA ---

const COURSE_TABS = [
  { id: "online", label: "Online Courses", badge: "Hot", badgeColor: "rose" },
  { id: "distance", label: "Distance Courses", badge: "", badgeColor: "" },
  { id: "executive", label: "Executive Program", badge: "1 Year", badgeColor: "emerald" },
  { id: "mba", label: "Top MBA Specializations", badge: "2 Year", badgeColor: "blue" },
  { id: "pgd", label: "Post Graduate Diploma", badge: "10 Months", badgeColor: "amber" },
];

const COURSES_DATA = {
  online: [
    { title: "MBA", desc: "Master of Business Administration", link: "/courses/mba", duration: "2 Years" },
    { title: "MCA", desc: "Master of Computer Applications", link: "/courses/mca", duration: "2 Years" },
    { title: "MCOM", desc: "Master of Commerce", link: "/courses/mcom", duration: "2 Years" },
    { title: "MA", desc: "Master of Arts", link: "/courses/ma", duration: "2 Years" },
    { title: "MSC", desc: "Master of Science", link: "/courses/msc", duration: "2 Years" },
    { title: "BBA", desc: "Bachelor of Business Administration", link: "/courses/bba", duration: "3 Years" },
  ],
  distance: [
    { title: "BA Distance", desc: "Bachelor of Arts (Distance Mode)", link: "/courses/ba", duration: "3 Years" },
    { title: "BSc Distance", desc: "Bachelor of Science (Distance)", link: "/courses/bsc", duration: "3 Years" },
    { title: "MA Distance", desc: "Master of Arts (Distance)", link: "/courses/ma", duration: "2 Years" },
    { title: "MCom Distance", desc: "Master of Commerce (Distance)", link: "/courses/mcom", duration: "2 Years" },
  ],
  executive: [
    { title: "Exec MBA", desc: "Executive MBA for Working Professionals", link: "/courses/mba", duration: "1 Year" },
    { title: "PGPM", desc: "Post Graduate Program in Management", link: "/courses/pgp", duration: "1 Year" },
    { title: "Exec Leadership", desc: "Executive Leadership Certification", link: "/courses/certificate", duration: "6 Months" },
  ],
  mba: [
    { title: "MBA Finance", desc: "Financial Management & Advisory", link: "/courses/mba/finance", duration: "2 Years" },
    { title: "MBA Marketing", desc: "Digital & Strategic Marketing", link: "/courses/mba/marketing", duration: "2 Years" },
    { title: "MBA HR", desc: "Human Resource Management", link: "/courses/mba/hr-management", duration: "2 Years" },
    { title: "MBA Analytics", desc: "Big Data & AI Analytics", link: "/courses/mba/business-analytics", duration: "2 Years" },
  ],
  pgd: [
    { title: "PGDCA", desc: "PG Diploma in Computer Applications", link: "/pg-diploma", duration: "1 Year" },
    { title: "PGD Data Science", desc: "Data Analytics & ML Certification", link: "/pg-diploma", duration: "10 Months" },
    { title: "PGD Marketing", desc: "Post Graduate Diploma in Marketing", link: "/pg-diploma", duration: "1 Year" },
  ],
};

const UNIVERSITY_TABS = [
  { id: "top_online", label: "Online Universities", badge: "UGC-DEB", badgeColor: "blue" },
  { id: "global", label: "Global Universities", badge: "New", badgeColor: "amber" },
  { id: "approvals", label: "University Approvals", badge: "Verified", badgeColor: "emerald" },
  { id: "top_10", label: "Top 10 Universities", badge: "NIRF", badgeColor: "purple" },
];

const UNIVERSITIES_DATA = {
  top_online: [
    { name: "Lovely Professional University", rank: "NIRF #27", approval: "UGC-DEB, NAAC A++", logo: "LPU", rating: "4.8" },
    { name: "Amity University Online", rank: "NIRF #35", approval: "UGC-DEB, WASC (USA)", logo: "AMITY", rating: "4.9" },
    { name: "Chandigarh University", rank: "NIRF #38", approval: "NAAC A+, AICTE", logo: "CU", rating: "4.7" },
    { name: "Jain University Online", rank: "NIRF #68", approval: "UGC-DEB, NAAC A++", logo: "JAIN", rating: "4.8" },
    { name: "Manipal University", rank: "NIRF #16", approval: "UGC-DEB, NAAC A+", logo: "MU", rating: "4.9" },
    { name: "NMIMS Global Access", rank: "Top B-School", approval: "UGC-DEB, NAAC A+", logo: "NMIMS", rating: "4.9" },
  ],
  global: [
    { name: "Liverpool John Moores Univ", rank: "UK Ranked", approval: "QAA UK Accredited", logo: "LJMU", rating: "4.8" },
    { name: "Golden Gate University", rank: "Silicon Valley", approval: "WASC Accredited", logo: "GGU", rating: "4.9" },
    { name: "Deakin University", rank: "Top 1%", approval: "TEQSA Australia", logo: "DEAKIN", rating: "4.8" },
  ],
  approvals: [
    { name: "UGC-DEB Approved List 2026", rank: "Official", approval: "Entitled Universities", logo: "UGC", rating: "5.0" },
    { name: "NAAC A+ & A++ Universities", rank: "Top Grade", approval: "Accredited Centers", logo: "NAAC", rating: "5.0" },
    { name: "AICTE Approved Technical Courses", rank: "Official", approval: "Valid Technical Degree", logo: "AICTE", rating: "5.0" },
  ],
  top_10: [
    { name: "Top 10 Distance MBA Universities", rank: "#1 Ranking", approval: "UGC & WES Approved", logo: "TOP", rating: "4.9" },
    { name: "Top 10 Online MCA Colleges", rank: "#1 Ranking", approval: "AICTE & DEB", logo: "TOP", rating: "4.8" },
  ],
};

import { useModal } from "@/context";

export function Navbar() {
  const { openCounselingModal } = useModal();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCourseTab, setActiveCourseTab] = useState("online");
  const [activeUniTab, setActiveUniTab] = useState("top_online");

  const router = useRouter();

  // --- MEGA MENU CONTENT RENDERERS ---
  const renderCoursesMegaMenu = () => (
    <div className="w-205 p-2 rounded-2xl shadow-2xl border border-slate-100 bg-white text-slate-900 transition-all mt-2">
      <div className="flex gap-5">
        {/* Left Category Tabs */}
        <div className="w-64 border-r border-slate-100 pr-4 flex flex-col justify-between shrink-0">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5 px-2 block">
              Categories
            </span>
            <div className="flex flex-col gap-1">
              {COURSE_TABS.map((tab) => {
                const isActive = activeCourseTab === tab.id;
                return (
                  <Button
                    key={tab.id}
                    onClick={() => setActiveCourseTab(tab.id)}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-left transition-all ${isActive
                      ? "bg-blue-50 text-blue-600 border-l-2 border-blue-600"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                  >
                    <span className="whitespace-nowrap">{tab.label}</span>
                    {tab.badge && (
                      <span
                        className={`whitespace-nowrap text-[9px] px-1.5 py-0.5 rounded font-bold ${tab.badgeColor === "rose"
                          ? "bg-rose-100 text-rose-600"
                          : tab.badgeColor === "emerald"
                            ? "bg-emerald-100 text-emerald-600"
                            : tab.badgeColor === "blue"
                              ? "bg-blue-100 text-blue-600"
                              : "bg-amber-100 text-amber-600"
                          }`}
                      >
                        {tab.badge}
                      </span>
                    )}
                  </Button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 px-2 mt-3">
            <Link
              href="/courses"
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
            >
              View All Courses <RightOutlined className="text-[9px]" />
            </Link>
          </div>
        </div>

        {/* Right Content Cards */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
            <span className="text-sm font-bold text-slate-800">
              {COURSE_TABS.find((t) => t.id === activeCourseTab)?.label}
            </span>
            <span className="text-[11px] text-slate-400 font-medium">UGC-DEB Approved</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {COURSES_DATA[activeCourseTab]?.map((course, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl border border-slate-100 bg-white hover:border-blue-200 hover:shadow-sm transition-all"
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="font-bold text-xs text-slate-900 hover:text-blue-600 transition-colors">
                    {course.title}
                  </span>
                  <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 whitespace-nowrap">
                    {course.duration}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 line-clamp-1 mb-2">{course.desc}</p>
                <div className="flex items-center justify-between text-[11px] font-semibold pt-1.5 border-t border-slate-50">
                  <Link href={course.link} className="text-blue-600 hover:underline">
                    Explore
                  </Link>
                  <Link href="/universities" className="text-slate-400 hover:text-slate-700">
                    Universities
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderUniversitiesMegaMenu = () => (
    <div className="w-205 p-5 rounded-2xl shadow-2xl border border-slate-100 bg-white text-slate-900 transition-all mt-2">
      <div className="flex gap-5">
        {/* Left Tabs */}
        <div className="w-64 border-r border-slate-100 pr-4 flex flex-col justify-between shrink-0">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5 px-2 block">
              University Partners
            </span>
            <div className="flex flex-col gap-1">
              {UNIVERSITY_TABS.map((tab) => {
                const isActive = activeUniTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveUniTab(tab.id)}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-left transition-all ${isActive
                      ? "bg-blue-50 text-blue-600 border-l-2 border-blue-600"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                  >
                    <span className="whitespace-nowrap">{tab.label}</span>
                    {tab.badge && (
                      <span
                        className={`whitespace-nowrap text-[9px] px-1.5 py-0.5 rounded font-bold ${tab.badgeColor === "purple"
                          ? "bg-purple-100 text-purple-600"
                          : tab.badgeColor === "emerald"
                            ? "bg-emerald-100 text-emerald-600"
                            : tab.badgeColor === "blue"
                              ? "bg-blue-100 text-blue-600"
                              : "bg-amber-100 text-amber-600"
                          }`}
                      >
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 px-2 mt-3">
            <Link
              href="/universities"
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
            >
              Compare All <RightOutlined className="text-[9px]" />
            </Link>
          </div>
        </div>

        {/* Right Content Cards */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
            <span className="text-sm font-bold text-slate-800">
              {UNIVERSITY_TABS.find((t) => t.id === activeUniTab)?.label}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 font-semibold whitespace-nowrap">
              <CheckCircleFilled className="text-[10px]" /> UGC & DEB Entitled
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {UNIVERSITIES_DATA[activeUniTab]?.map((uni, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl border border-slate-100 bg-white hover:border-blue-200 hover:shadow-sm transition-all"
              >
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-7 h-7 rounded-md bg-blue-50 text-blue-600 font-bold text-[10px] flex items-center justify-center shrink-0 border border-blue-100">
                    {uni.logo}
                  </div>
                  <div className="overflow-hidden">
                    <span className="font-bold text-xs block text-slate-900 line-clamp-1 leading-tight">{uni.name}</span>
                    <span className="text-[10px] text-slate-400 block line-clamp-1">{uni.approval}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-[11px] font-semibold pt-1.5 border-t border-slate-50">
                  <span className="text-amber-500 inline-flex items-center gap-1 text-[10px]">
                    <StarFilled className="text-[9px]" /> {uni.rating} | {uni.rank}
                  </span>
                  <Link href="/universities" className="text-blue-600 hover:underline text-[11px]">
                    View Courses
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <Header
        className="w-full border-b border-gray-200 sticky top-0 z-50 bg-white"
      >
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-4 h-full">
          {/* Logo & SODE Tagline */}
          <Link href="/" className="no-underline shrink-0">
            <div className="flex items-center gap-3 cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shrink-0">
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
                  <path d="M12 10v4" />
                </svg>
              </div>

              <div className="flex flex-col justify-center leading-none">
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-xl font-extrabold tracking-tight text-slate-900">
                    Distance
                  </span>
                  <span className="text-xl font-extrabold text-blue-600 tracking-tight">
                    Education School<span className="text-xs font-semibold text-slate-400">.com</span>
                  </span>
                </div>
                <div className="flex items-center text-[10px] leading-none">
                  <span className="bg-slate-900 text-white font-bold px-1.5 py-0.5 rounded-l-md uppercase tracking-wider">
                    SODE
                  </span>
                  <span className="bg-slate-100 text-slate-600 font-semibold px-2 py-0.5 rounded-r-md border-y border-r border-slate-200">
                    School Of Online & Distance Education
                  </span>
                </div>
              </div>
            </div>
          </Link>

          {/* AntD Dropdowns with Space Component */}
          <div className="hidden lg:flex items-center gap-6">
            <Dropdown
              popupRender={renderCoursesMegaMenu}
              placement="bottomRight"
              trigger={["hover"]}
            >
              <a
                onClick={(e) => e.preventDefault()}
                className="cursor-pointer text-base font-medium text-gray-700 hover:text-blue-500 transition-colors"
              >
                <div className="flex items-center gap-1">
                  Courses
                  <DownOutlined className="text-xs text-gray-600" />
                </div>
              </a>
            </Dropdown>

            <Dropdown
              popupRender={renderUniversitiesMegaMenu}
              placement="bottomRight"
              trigger={["hover"]}
            >
              <a
                onClick={(e) => e.preventDefault()}
                className="cursor-pointer text-base font-medium text-gray-700 hover:text-blue-600 transition-colors"
              >
                <div className="flex items-center gap-1">
                  Universities
                  <DownOutlined className="text-xs text-slate-400" />
                </div>
              </a>
            </Dropdown>

            <Button
              onClick={openCounselingModal}
              className="rounded-lg text-white text-sm font-medium shadow-xs hover:opacity-90 transition-all whitespace-nowrap bg-green-600"
            >
              Compare
            </Button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <Button
              type="primary"
              onClick={openCounselingModal}
              style={{ backgroundColor: "#16a34a", borderColor: "#16a34a" }}
              className="ounded-lg text-white text-xs font-bold bg-green-600"
            >
              Compare
            </Button>

            <Button
              type="text"
              icon={<MenuOutlined className="text-xl" />}
              onClick={() => setMobileMenuOpen(true)}
              className="h-9 w-9 p-0 flex items-center justify-center text-slate-800"
            />
          </div>
        </div>
      </Header>

      {/* MOBILE DRAWER MENU */}
      <Drawer
        title={
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
              <ReadOutlined />
            </div>
            <div>
              <span className="text-sm font-bold block leading-tight text-slate-900">
                Distance Education School
              </span>
              <span className="text-[10px] text-slate-400 block">School Of Online & Distance Education</span>
            </div>
          </div>
        }
        placement="right"
        onClose={() => setMobileMenuOpen(false)}
        open={mobileMenuOpen}
        size={300}
      >
        <div className="flex flex-col gap-4 py-1">
          <Input
            placeholder="Search Courses or Universities..."
            prefix={<SearchOutlined className="text-slate-400" />}
            className="rounded-xl text-xs h-9 bg-slate-100 border-slate-200 text-slate-900"
          />

          <div className="flex flex-col gap-3">
            <Link
              href="/online-courses"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-bold flex items-center gap-2 text-blue-600"
            >
              <ReadOutlined /> Courses & Programs
            </Link>

            <Link
              href="/universities"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-bold flex items-center gap-2 text-amber-500"
            >
              <TrophyOutlined /> Universities & Approvals
            </Link>

            <Link
              href="/ugc-deb-approved-universities"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold flex items-center gap-2 text-slate-700"
            >
              <SafetyCertificateOutlined className="text-emerald-500" /> UGC-DEB Approvals
            </Link>

            <Link
              href="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold flex items-center gap-2 text-slate-700"
            >
              <BookOutlined className="text-purple-500" /> Blogs & Articles
            </Link>

            <Link
              href="/about-us"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold flex items-center gap-2 text-slate-700"
            >
              <InfoCircleOutlined className="text-cyan-500" /> About Us
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold flex items-center gap-2 text-slate-700"
            >
              <CustomerServiceOutlined className="text-pink-500" /> Contact Support
            </Link>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100">
            <a
              href="tel:+917065777755"
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs mb-3 no-underline"
            >
              <PhoneOutlined /> Call Counselor: +91 7065777755
            </a>

            <Button
              type="primary"
              block
              size="large"
              onClick={() => {
                setMobileMenuOpen(false);
                openCounselingModal();
              }}
              style={{ backgroundColor: "#16a34a", borderColor: "#16a34a" }}
              className="h-10 rounded-xl font-bold text-xs text-white"
            >
              Compare Universities
            </Button>
          </div>
        </div>
      </Drawer>
    </>
  );
}

export default Navbar;
