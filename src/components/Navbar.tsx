"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const getLinkClasses = (path: string) => {
    const isActive = pathname === path;
    const baseClasses = "font-label-md text-label-md transition-colors duration-200 active:scale-95 transition-transform duration-150";
    if (isActive) {
      return `${baseClasses} text-primary font-semibold border-b-2 border-primary pb-1 hover:text-primary`;
    }
    return `${baseClasses} text-on-surface-variant font-medium hover:text-primary`;
  };

  return (
    <nav className="bg-surface docked full-width top-0 sticky z-50 border-b border-outline-variant shadow-sm">
      <div className="flex justify-between items-center w-full max-w-[1200px] mx-auto px-margin-mobile md:px-gutter py-sm">
        <Link href="/" className="flex items-center gap-sm">
          <Image
            alt="AppleRx LLC Logo"
            className="h-8 w-8 object-contain rounded"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBenJssq8lHxrNWAH0tgF36RtnAysEtfpUE6PBX94TcIWfb8G0YOUE0OLP6cLfbsfEljQAMDd_LKcWeZqzY2FJB14U6RZ4lZhHr5ECG4g2JXSBLKtQVKM0wFenTtMFoBnqgGJgGiPr6UZ0jpSUYLzFrn1pGhfIUErMP2WV21RIBDACTV7bdbPU9PPovbFi7m_e0SQGbf3DAR7VYFFzB5vRjLcS7TVgkj42udLh1MLG82mSSlEyltvAAovwR8Wd0003aJCzUNtpCNDMl"
            width={32}
            height={32}
          />
          <span className="font-headline-md text-headline-md font-bold text-primary">
            AppleRx LLC
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-md">
          <Link className={getLinkClasses("/")} href="/">
            Home
          </Link>
          <Link className={getLinkClasses("/services")} href="/services">
            Services
          </Link>
          <Link className={getLinkClasses("/about")} href="/about">
            About
          </Link>
          <Link className={getLinkClasses("/locations")} href="/locations">
            Locations
          </Link>
          <Link className={getLinkClasses("/contact")} href="/contact">
            Contact
          </Link>
        </div>
        <button className="hidden md:block bg-primary text-on-primary font-label-md text-label-md px-md py-sm rounded-full hover:bg-primary-container hover:text-on-primary-container transition-colors duration-200 active:scale-95">
          Call Us
        </button>
        <button className="md:hidden text-on-surface p-xs">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </nav>
  );
}
