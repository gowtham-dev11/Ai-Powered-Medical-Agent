"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { UserButton, useUser } from "@clerk/nextjs";
import { usePathname } from "next/navigation";

function AppHeader() {
  const pathname = usePathname();
  const { user } = useUser();

  const menuOptions = [
    { id: 1, name: "Home", path: "/dashboard" },
    { id: 2, name: "History", path: "/dashboard/history" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white px-6 py-4 dark:border-neutral-800 dark:bg-black">
      <div className="flex items-center justify-between lg:px-40">
        
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center gap-2">
          <Image src="/logo.svg" alt="Logo" width={36} height={36} />
          <span className="hidden text-lg font-bold md:block">
            MediVoice AI
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-12 md:flex">
          {menuOptions.map((option) => {
            const isActive = pathname === option.path;

            return (
              <Link key={option.id} href={option.path}>
                <span
                  className={`cursor-pointer text-sm font-medium transition
                    ${
                      isActive
                        ? "font-semibold text-black dark:text-white"
                        : "text-neutral-500 hover:text-black dark:text-neutral-400 dark:hover:text-white"
                    }`}
                >
                  {option.name}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* User Profile Section */}
        <div className="flex items-center gap-3">
          {/* User Name */}
          {user && (
            <span className="hidden text-sm font-medium text-neutral-700 md:block dark:text-neutral-300">
              Hi, {user.firstName}
            </span>
          )}

          {/* User Avatar */}
          <UserButton afterSignOutUrl="/" />
        </div>
      </div>
    </header>
  );
}

export default AppHeader;
