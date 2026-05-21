"use client";
import { useState } from "react";
import Navbar from "../../component/Navbar";
import Sidebar from "@/component/Sidebar";

 
export default function MainLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
 
  return (
    <div className="bg-white">
      <Navbar  onMenuClick={() => setSidebarOpen(true)} />
         <Sidebar  open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex pt-12 min-h-screen">
        <main className="flex-1 lg:ml-64  px-4 py-1">
          {children}
        </main>
      </div>
    </div>
  );
}