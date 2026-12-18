"use client";

import { useState } from "react";
import { REPORT_CTA_LABEL } from "@/lib/site";
import {
  BusinessNameAutocomplete,
  type Suggestion,
} from "./BusinessNameAutocomplete";
import { useReportModal } from "./ReportModal";

type Props = {
  /** Where on the site this bar sits. Sent with the report request. */
  source?: string;
  /** Defaults to asking for the business name. */
  placeholder?: string;
};

/**
 * The entry point to the free report: type a business name, pick it from the
 * list (or press Enter), and the report modal opens.
 */
export function ReportSearchBar({ source = "hero", placeholder }: Props) {
  const [value, setValue] = useState("");
  const report = useReportModal();

  function pick(s: Suggestion, sessionToken: string) {
    report.open({
      businessName: s.mainText,
      placeId: s.placeId,
      sessionToken,
      source,
    });
  }

  function submitFreeText(v: string, sessionToken: string) {
    report.open({
      businessName: v,
      sessionToken,
      source,
    });
  }

  return (
    <BusinessNameAutocomplete
      value={value}
      onValueChange={setValue}
      onPick={pick}
      onSubmitFreeText={submitFreeText}
      placeholder={placeholder}
      containerClassName="relative z-30 mx-auto w-full max-w-[560px]"
      rowClassName="flex flex-col gap-2 rounded-[28px] border border-[#DCE3DA] bg-white p-2 shadow-[0_18px_40px_-18px_rgba(18,50,34,0.25)] transition-colors focus-within:border-[#2E6B47] sm:flex-row sm:items-center sm:gap-2 sm:rounded-full sm:p-1.5"
      inputClassName="w-full min-w-0 flex-1 bg-transparent px-5 py-3 text-[16px] text-[#13201A] outline-none placeholder:text-[#9FB8A7]"
      suffix={
        <button
          type="button"
          onClick={() => submitFreeText(value.trim(), "")}
          className="pill-primary inline-flex w-full shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-5 py-3 text-[15px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6B47] sm:w-auto"
        >
          {REPORT_CTA_LABEL}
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
      }
    />
  );
}
