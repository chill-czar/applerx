import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-container-low full-width border-t border-outline-variant flat no-shadows">
      <div className="flex flex-col md:flex-row justify-between items-start gap-md w-full max-w-[1200px] mx-auto px-margin-mobile md:px-gutter py-lg">
        <div className="flex flex-col gap-sm">
          <div className="flex items-center gap-sm">
            <Image
              alt="AppleRx LLC Logo"
              className="h-6 w-6 object-contain rounded grayscale opacity-80"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBenJssq8lHxrNWAH0tgF36RtnAysEtfpUE6PBX94TcIWfb8G0YOUE0OLP6cLfbsfEljQAMDd_LKcWeZqzY2FJB14U6RZ4lZhHr5ECG4g2JXSBLKtQVKM0wFenTtMFoBnqgGJgGiPr6UZ0jpSUYLzFrn1pGhfIUErMP2WV21RIBDACTV7bdbPU9PPovbFi7m_e0SQGbf3DAR7VYFFzB5vRjLcS7TVgkj42udLh1MLG82mSSlEyltvAAovwR8Wd0003aJCzUNtpCNDMl"
              width={24}
              height={24}
            />
            <span className="font-headline-md text-headline-md font-bold text-primary">
              AppleRx LLC
            </span>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant mt-sm">
            Expert Tech Repair.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-lg gap-y-sm font-label-sm text-label-sm">
          <Link
            className="text-primary underline hover:text-tertiary transition-colors duration-200 active:opacity-80"
            href="/"
          >
            Home
          </Link>
          <Link
            className="text-on-surface-variant hover:text-tertiary transition-colors duration-200 active:opacity-80"
            href="/services"
          >
            Services
          </Link>
          <Link
            className="text-on-surface-variant hover:text-tertiary transition-colors duration-200 active:opacity-80"
            href="/about"
          >
            About
          </Link>
          <Link
            className="text-on-surface-variant hover:text-tertiary transition-colors duration-200 active:opacity-80"
            href="/locations"
          >
            Locations
          </Link>
          <Link
            className="text-on-surface-variant hover:text-tertiary transition-colors duration-200 active:opacity-80"
            href="/contact"
          >
            Contact
          </Link>
          <Link
            className="text-on-surface-variant hover:text-tertiary transition-colors duration-200 active:opacity-80"
            href="#"
          >
            Facebook
          </Link>
        </div>
        <div className="font-label-sm text-label-sm text-on-surface-variant w-full md:w-auto mt-md md:mt-0 pt-md md:pt-0 border-t border-outline-variant md:border-none">
          © 2024 AppleRx LLC. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
