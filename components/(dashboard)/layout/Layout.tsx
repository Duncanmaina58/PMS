"use client";

import React, { useState } from "react";
import Sidebar from "@/components/(dashboard)/layout/Sidebar";
import Navbar from "@/components/(dashboard)/layout/Navbar";
import Breadcrumb from "@/components/(dashboard)/layout/Breadcrumb";
interface LayoutProps {
  children: React.ReactNode;
}
const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };
  return (
    <div className="flex h-screen bg-background">
      <Sidebar isCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Navbar toggleSidebar={toggleSidebar} />
        <div className="px-6 py-4">
          <Breadcrumb />
        </div>
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  );
};
export default Layout;
