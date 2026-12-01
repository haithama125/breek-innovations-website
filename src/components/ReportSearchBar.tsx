"use client";

import { useState, type FormEvent } from "react";
import { useReportModal } from "./ReportModal";

type Props = {
  source?: string;
  placeholder?: string;
};

export function ReportSearchBar({
  source = "hero",
  placeholder = "Enter your business name",
}: Props) {
  const [value, setValue] = useState("");
  const report = useReportModal();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    report.open({ businessName: value.trim(), source });
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto flex w-full max-w-[560px] items-center gap-2 rounded-full border border-[#DCE3DA] bg-white p-1.5 shadow-[0_18px_40px_-18px_rgba(18,50,34,0.25)] transition-colors focus-within:border-[#2E6B47]"
    >
      <input
        type="text"
        name="businessName"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        autoComplete="organization"
        aria-label="Your business name"
        className="flex-1 bg-transparent px-5 py-3 text-[16px] text-[#13201A] outline-none placeholder:text-[#9FB8A7]"
      />
      <button
        type="submit"
        className="pill-primary inline-flex items-center gap-1.5 rounded-full px-5 py-3 text-[15px] font-semibold"
      >
        Get my AI report
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path
            d="M3 11L11 3M5 3h6v6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </form>
  );
}
