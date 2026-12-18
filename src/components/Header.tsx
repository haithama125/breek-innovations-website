"use client";

import Image from "next/image";
import { REPORT_CTA_LABEL_LONG } from "@/lib/site";
import { useReportModal } from "./ReportModal";

const navItems = [
  { href: "/#services", label: "Services" },
  { href: "/#work", label: "Work" },
  { href: "/#pricing", label: "Plans" },
  { href: "/faq/", label: "FAQ" },
];

export function Header() {
  const report = useReportModal();

  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{
        background: "rgba(245,246,240,0.82)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        borderBottomColor: "rgba(19,32,26,0.06)",
      }}
    >
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 py-3 md:gap-6 md:px-7 md:py-4">
        <a href="/" className="flex items-center gap-2.5 text-[#13201A]">
          <Image
            src="/logo-green.png"
            alt="Breek logo"
            width={34}
            height={34}
            priority
            className="h-[30px] w-[30px] rounded-lg md:h-[34px] md:w-[34px]"
          />
          <span
            className="font-display text-[18px] font-bold md:text-[20px]"
            style={{ letterSpacing: "-0.02em" }}
          >
            breek
          </span>
        </a>
        <nav className="hidden md:flex md:flex-wrap md:gap-x-[30px] md:gap-y-2 md:text-[15px] md:font-medium md:text-[#3C4A41]">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[#3C4A41] hover:text-[#13201A] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => report.open({ source: "header" })}
            className="pill-dark inline-flex items-center justify-center rounded-full px-4 py-[9px] text-[13.5px] font-semibold md:px-5 md:py-[11px] md:text-[15px]"
          >
            <span className="md:hidden">Free report</span>
            <span className="hidden md:inline">{REPORT_CTA_LABEL_LONG}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
