"use client";

import React from "react";
import Link from "next/link";
// import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Activity,
  Boxes,
  ShoppingCart,
  Barcode,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
interface SidebarProps {
  isCollapsed: boolean;
  toggleSidebar: () => void;
}
const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, toggleSidebar }) => {
  //   const pathname = usePathname();
  const menuItems = [
    {
      path: "/",
      icon: <LayoutDashboard size={20} />,
      label: "Dashboard",
    },
    {
      path: "/",
      icon: <Activity size={20} />,
      label: "Menu Item 2",
    },
    {
      path: "/",
      icon: <Boxes size={20} />,
      label: "Menu Item 3",
    },
    {
      path: "/",
      icon: <ShoppingCart size={20} />,
      label: "Menu Item 4",
    },
    {
      path: "/",
      icon: <Barcode size={20} />,
      label: "Menu Item 5",
    },
  ];
  return (
    <aside
      className={`bg-primary text-white transition-all duration-300 ${
        isCollapsed ? "w-16" : "w-64"
      }`}
    >
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        {!isCollapsed && <h2 className="font-bold text-xl">Dashboard</h2>}
        <button
          onClick={toggleSidebar}
          className="p-1 rounded-full hover:bg-white/10"
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>
      <nav className="py-4">
        <ul>
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                href={item.path}
                className={`flex items-center py-3 px-4 ${
                  isCollapsed ? "justify-center" : "space-x-3"
                } ${
                  location.pathname === item.path
                    ? "bg-white/10 border-l-4 border-[#FFBD59]"
                    : "hover:bg-white/5"
                }`}
              >
                <span
                  className={
                    location.pathname === item.path ? "text-[#FFBD59]" : ""
                  }
                >
                  {item.icon}
                </span>
                {!isCollapsed && <span>{item.label}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};
export default Sidebar;
