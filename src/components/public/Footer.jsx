"use client";

import React from "react";
import Link from "next/link";
import {
  FacebookFilled,
  InstagramOutlined,
  LinkedinFilled,
  YoutubeFilled,
  RightOutlined,
} from "@ant-design/icons";

export function Footer() {
  const col1Universities = [
    { name: "Online Manipal", link: "/universities/manipal" },
    { name: "Amity University", link: "/universities/amity" },
    { name: "Lovely Professional University", link: "/universities/lpu" },
    { name: "Chandigarh University", link: "/universities/cu" },
    { name: "DY Patil University", link: "/universities/dpu" },
    { name: "Vivekananda Global University", link: "/universities/vgu" },
    { name: "Sharda University", link: "/universities/sharda" },
    { name: "Shoolini University", link: "/universities/shoolini" },
    { name: "Jain University", link: "/universities/jain" },
    { name: "UPES University", link: "/universities/upes" },
    { name: "Jamia Hamdard University", link: "/universities/jamia" },
    { name: "Aligarh Muslim University", link: "/universities/amu" },
    { name: "Centurion University", link: "/universities/centurion" },
    { name: "KL University", link: "/universities/klu" },
    { name: "KIIT University", link: "/universities/kiit" },
    { name: "Andhra University", link: "/universities/andhra" },
    { name: "Galgotias University", link: "/universities/galgotias" },
  ];

  const col2DistanceCourses = [
    { name: "BA Distance Education", link: "/courses/ba" },
    { name: "BBA Distance Education", link: "/courses/bba" },
    { name: "BCA Distance Education", link: "/courses/bca" },
    { name: "BCOM Distance Education", link: "/courses/bcom" },
    { name: "BLIS Distance Education", link: "/courses/blis" },
    { name: "BJMC Distance Education", link: "/courses/bjmc" },
    { name: "BSC Distance Education", link: "/courses/bsc" },
    { name: "MA Distance Education", link: "/courses/ma" },
    { name: "MBA Distance Education", link: "/courses/mba" },
    { name: "MCA Distance Education", link: "/courses/mca" },
    { name: "MCOM Distance Education", link: "/courses/mcom" },
    { name: "MLIS Distance Education", link: "/courses/mlis" },
    { name: "MSC Distance Education", link: "/courses/msc" },
    { name: "MJMC Distance Education", link: "/courses/mjmc" },
  ];

  const col3OnlineCourses = [
    { name: "Online LLM Course", link: "/courses/llm" },
    { name: "Online MBA Course", link: "/courses/mba" },
    { name: "Online MCA Course", link: "/courses/mca" },
    { name: "Online MCOM Course", link: "/courses/mcom" },
    { name: "Online MA Course", link: "/courses/ma" },
    { name: "Online MSC Course", link: "/courses/msc" },
    { name: "Online MJMC Course", link: "/courses/mjmc" },
    { name: "Online BBA Course", link: "/courses/bba" },
    { name: "Online BCA Course", link: "/courses/bca" },
    { name: "Online BCOM Course", link: "/courses/bcom" },
    { name: "Online BA Course", link: "/courses/ba" },
    { name: "Online BSC Course", link: "/courses/bsc" },
    { name: "Online BJMC Course", link: "/courses/bjmc" },
  ];

  const col3DiplomaCourses = [
    { name: "PGP Courses", link: "/courses/pgp" },
    { name: "Certificate Course", link: "/courses/certificate" },
  ];

  const col4MbaSpecializations = [
    { name: "MBA (General Management)", link: "/courses/mba/general-management" },
    { name: "MBA (Finance)", link: "/courses/mba/finance" },
    { name: "MBA (Human Resource)", link: "/courses/mba/hr-management" },
    { name: "MBA (Marketing)", link: "/courses/mba/marketing" },
    { name: "MBA (Project Management)", link: "/courses/mba/project-management" },
    { name: "MBA (Operations)", link: "/courses/mba/operation" },
    { name: "MBA (IT)", link: "/courses/mba/information-technology" },
    { name: "MBA (Supply Chain)", link: "/courses/mba/supply-chain-management" },
    { name: "MBA (International Business)", link: "/courses/mba/international-business" },
    { name: "MBA (Retail Management)", link: "/courses/mba/retail-management" },
    { name: "MBA (Hospitality Management)", link: "/courses/mba/hospitality-management" },
    { name: "MBA (Hospital Administration)", link: "/courses/mba/healthcare-and-hospital" },
    { name: "MBA (Business Analytics)", link: "/courses/mba/business-analytics" },
    { name: "MBA (Data Analytics)", link: "/courses/mba/data-analytics" },
    { name: "MBA (Fintech)", link: "/courses/mba/fintech-management" },
    { name: "MBA (Data Science)", link: "/courses/mba/data-science-and-analytics" },
    { name: "MBA (Banking & Finance)", link: "/courses/mba/banking-and-finance" },
  ];

  return (
    <footer className="w-full font-sans">
      
      {/* MEDIA PRESS LOGOS RIBBON ABOVE FOOTER */}
      <div className="w-full bg-[#f4f6f8] py-5 border-t border-b border-slate-200 text-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-around flex-wrap gap-8 opacity-90 grayscale hover:grayscale-0 transition-all">
          
          {/* Hindustan Times */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-slate-800 text-white flex items-center justify-center text-xs font-black">HT</div>
            <span className="font-serif font-bold text-lg md:text-xl text-slate-800 tracking-tight">Hindustan Times</span>
          </div>

          {/* ThePrint */}
          <div className="font-serif font-black text-xl md:text-2xl text-slate-800 tracking-tighter">
            ThePrint
          </div>

          {/* ANI */}
          <div className="flex items-center gap-2">
            <span className="font-black text-xl md:text-2xl text-slate-900 tracking-widest">ANI</span>
            <span className="text-[9px] leading-tight text-slate-600 font-semibold max-w-25">
              South Asia Leading Multimedia News Agency
            </span>
          </div>

          {/* mid-day */}
          <div className="font-sans font-black text-2xl text-slate-800 tracking-tight italic">
            mid-day
          </div>

          {/* LATESTLY */}
          <div className="font-sans font-black text-xl md:text-2xl text-slate-900 tracking-wider">
            LATEST<span className="bg-slate-800 text-white px-1.5 py-0.5 rounded text-base ml-0.5">LY</span>
          </div>

        </div>
      </div>

      {/* 4-COLUMN LINKS SECTION */}
      <div className="w-full bg-[#121212] text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* COLUMN 1: Online & Distance Universities */}
            <div>
              <h3 className="text-white text-base font-bold pb-2 border-b border-slate-700 mb-4">
                Online & Distance Universities
              </h3>
              <ul className="space-y-2 text-xs">
                {col1Universities.map((item, idx) => (
                  <li key={idx}>
                    <Link
                      href={item.link}
                      className="no-underline text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                    >
                      <RightOutlined className="text-[10px] text-slate-500" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* COLUMN 2: Distance Courses */}
            <div>
              <h3 className="text-white text-base font-bold pb-2 border-b border-slate-700 mb-4">
                Distance Courses
              </h3>
              <ul className="space-y-2 text-xs">
                {col2DistanceCourses.map((item, idx) => (
                  <li key={idx}>
                    <Link
                      href={item.link}
                      className="no-underline text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                    >
                      <RightOutlined className="text-[10px] text-slate-500" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* COLUMN 3: Online Courses & Diploma Courses */}
            <div>
              <h3 className="text-white text-base font-bold pb-2 border-b border-slate-700 mb-4">
                Online Courses
              </h3>
              <ul className="space-y-2 text-xs mb-6">
                {col3OnlineCourses.map((item, idx) => (
                  <li key={idx}>
                    <Link
                      href={item.link}
                      className="no-underline text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                    >
                      <RightOutlined className="text-[10px] text-slate-500" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>

              <h3 className="text-white text-base font-bold pb-2 border-b border-slate-700 mb-4">
                Online & Distance Diploma Courses
              </h3>
              <ul className="space-y-2 text-xs">
                {col3DiplomaCourses.map((item, idx) => (
                  <li key={idx}>
                    <Link
                      href={item.link}
                      className="no-underline text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                    >
                      <RightOutlined className="text-[10px] text-slate-500" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* COLUMN 4: Online & Distance MBA Specializations */}
            <div>
              <h3 className="text-white text-base font-bold pb-2 border-b border-slate-700 mb-4">
                Online & Distance MBA Specializations
              </h3>
              <ul className="space-y-2 text-xs">
                {col4MbaSpecializations.map((item, idx) => (
                  <li key={idx}>
                    <Link
                      href={item.link}
                      className="no-underline text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                    >
                      <RightOutlined className="text-[10px] text-slate-500" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>

      {/* MIDDLE SECTION: SOCIAL ICONS & QUICK LINKS */}
      <div className="w-full bg-[#181818] py-8 border-t border-slate-800 text-center text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          {/* Social Media Icons */}
          <div className="flex items-center justify-center gap-4 text-slate-300 text-lg mb-6">
            <a href="#" className="hover:text-white transition-colors"><FacebookFilled /></a>
            <a href="#" className="hover:text-white transition-colors"><InstagramOutlined /></a>
            <a href="#" className="hover:text-white transition-colors"><LinkedinFilled /></a>
            <a href="#" className="hover:text-white transition-colors font-black text-base">𝕏</a>
            <a href="#" className="hover:text-white transition-colors"><YoutubeFilled /></a>
            <a href="#" className="hover:text-white transition-colors font-bold text-base">P</a>
          </div>

          {/* Blue Quick Links */}
          <div className="flex items-center justify-center flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-[#38bdf8] mb-6">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/about-us" className="hover:underline">About Us</Link>
            <Link href="/blog" className="hover:underline">Blogs</Link>
            <Link href="/contact" className="hover:underline">Contact Us</Link>
            <Link href="/pay-online" className="hover:underline">Pay Online</Link>
            <Link href="/reviews" className="hover:underline">Reviews</Link>
            <Link href="/disclaimer" className="hover:underline">Disclaimer</Link>
            <Link href="/refund-policy" className="hover:underline">Refund Policy</Link>
            <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:underline">Terms & Condition</Link>
            <Link href="/working-professionals" className="hover:underline">Working Professionals</Link>
            <Link href="/network-updates" className="hover:underline">Latest Network Updates</Link>
          </div>

          {/* Registered Office Address */}
          <p className="text-xs text-slate-500 font-medium mb-0">
            Registered Office: Unit No. 1, 3rd Floor Vardhman Trade Centre, Nehru Place, New Delhi - 110019
          </p>

        </div>
      </div>

      {/* BOTTOM BLUE COPYRIGHT BAR */}
      <div className="w-full bg-[#063b71] text-white py-3 text-center text-xs font-bold tracking-wide">
        © 2026 SODE Counseling Services LLP
      </div>

    </footer>
  );
}

export default Footer;
