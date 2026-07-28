"use client";

import React from "react";
import { Layout as AntLayout } from "antd";
import Navbar from "./Navbar";
import Footer from "./Footer";
import LoginModal from "./LoginModal";
import CounselingModal from "./CounselingModal";
import { useModal } from "@/context";

const { Content } = AntLayout;

export function Layout({ children }) {
  const { counselingModalOpen, closeCounselingModal } = useModal();

  return (
    <AntLayout className="min-h-screen w-full bg-white text-slate-900">
      <Navbar />
      <Content className="w-full">
        {children}
      </Content>
      <Footer />
      {/* Admin Login Modal (for /admin access) */}
      <LoginModal open={false} onClose={() => {}} />
      {/* Global Counseling Form Modal — triggered by openCounselingModal() everywhere */}
      <CounselingModal open={counselingModalOpen} onClose={closeCounselingModal} />
    </AntLayout>
  );
}

export default Layout;
