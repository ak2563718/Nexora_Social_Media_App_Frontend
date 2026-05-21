"use client";
import { useState } from "react";
import Navbar from "../../../component/Navbar";
import Footer from "@/component/Footer";

 
export default function MainLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
 
  return (
    <div className="bg-white">
      <Navbar  onMenuClick={() => setSidebarOpen(true)} />
      <div className="flex pt-12 min-h-screen">
        <main className="flex-1 lg:ml-64 xl:mr-70 px-4 py-1">
          {children}
        </main>
      </div>
      <Footer/>
    </div>
  );
}