"use client";

import React, { Fragment } from "react";
import { usePathname } from "next/navigation";
import  Link from 'next/link'
import { ChevronRight, Home } from "lucide-react";
const Breadcrumb: React.FC = () => {
const pathname = usePathname();
  const formatPathname = (pathname: string) => {
    return pathname
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
        <li>
          <Link
            href="/"
            className="flex items-center hover:text-[#00388F] dark:hover:text-white"
          >
            <Home size={16} />
            <span className="sr-only">Home</span>
          </Link>
        </li>
        {pathname
          ?.split("/")
          .filter((path) => path !== "")
          .map((value, index) => {
            const to = `/${pathname
              ?.split("/")
              .slice(0, index + 1)
              .join("/")}`;
            const isLast = index === pathname?.split("/").length - 1;
            return (
              <Fragment key={to}>
                <li className="flex items-center">
                  <ChevronRight size={14} />
                </li>
                <li>
                  {isLast ? (
                    <span className="font-medium text-[#00388F] dark:text-white">
                      {formatPathname(value)}
                    </span>
                  ) : (
                    <Link
                      href={to}
                      className="hover:text-[#00388F] dark:hover:text-white"
                    >
                      {formatPathname(value)}
                    </Link>
                  )}
                </li>
              </Fragment>
            );
          })}
      </ol>
    </nav>
  );
};
export default Breadcrumb;
