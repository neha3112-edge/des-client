"use client";

import React from "react";
import { Hero } from "./Hero";
import { Categories } from "./Categories";
import { Universities } from "./Universities";
import { Specializations } from "./Specializations";
import { Counselors } from "./Counselors";
import { CounselingCta } from "./CounselingCta";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Distance Education School Hero Section */}
      <Hero />

      {/* 6-Column Course Categories Grid */}
      <Categories />

      {/* Top Online & Distance Education Universities Section */}
      <Universities />

      {/* Explore Popular MBA Specializations Section */}
      <Specializations />

      {/* Our Trusted and Experienced Education Counselling Team Carousel */}
      <Counselors />

      {/* 100% Free Expert Counselling CTA & Media Features Banner */}
      <CounselingCta />
    </div>
  );
}

export default LandingPage;
