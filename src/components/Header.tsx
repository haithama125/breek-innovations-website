"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { REPORT_CTA_LABEL_LONG } from "@/lib/site";
import { useReportModal } from "./ReportModal";

const navItems = [
  { href: "/#services", label: "Services" },
  { href: "/#work", label: "Work" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/about/", label: "About" },
  { href: "/faq/", label: "FAQ" },
  { href: "/contact/", label: "Contact" },
];

export function Header() {
  const report = useReportModal();
  const [menuOpen, setMenuOpen] = useState(false);

  // Escape closes the phone menu.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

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
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[#DCE3DA] bg-white text-[#13201A] md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path
                d={menuOpen ? "M4 4l10 10M14 4L4 14" : "M3 5.5h12M3 9h12M3 12.5h12"}
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav
          id="site-menu"
          aria-label="Site"
          className="border-t border-[#E6EBE4] bg-[#F5F6F0] px-5 pb-4 pt-2 md:hidden"
        >
          <ul className="m-0 list-none divide-y divide-[#E6EBE4] p-0">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3.5 font-display text-[20px] font-bold tracking-[-0.02em] text-[#13201A]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
