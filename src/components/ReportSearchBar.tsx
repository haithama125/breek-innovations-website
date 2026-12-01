"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { useReportModal } from "./ReportModal";

type Suggestion = {
  placeId: string;
  mainText: string;
  secondaryText: string;
  fullText: string;
};

type Props = {
  source?: string;
  placeholder?: string;
};

const DEBOUNCE_MS = 250;

export function ReportSearchBar({
  source = "hero",
  placeholder = "Enter your business name",
}: Props) {
  const [value, setValue] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const sessionTokenRef = useRef<string>("");
  const requestIdRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const report = useReportModal();
  const listboxId = useId();

  const ensureSessionToken = useCallback(() => {
    if (!sessionTokenRef.current) {
      sessionTokenRef.current =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    }
    return sessionTokenRef.current;
  }, []);

  useEffect(() => {
    const q = value.trim();
    if (q.length < 2) {
      setSuggestions([]);
      setActiveIndex(-1);
      return;
    }

    const reqId = ++requestIdRef.current;
    const handle = window.setTimeout(async () => {
      try {
        const res = await fetch("/api/places-autocomplete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ input: q, sessionToken: ensureSessionToken() }),
        });
        const json = (await res.json().catch(() => ({}))) as {
          suggestions?: Suggestion[];
        };
        if (reqId !== requestIdRef.current) return;
        const list = json.suggestions ?? [];
        setSuggestions(list);
        setActiveIndex(list.length > 0 ? 0 : -1);
      } catch {
        if (reqId !== requestIdRef.current) return;
        setSuggestions([]);
        setActiveIndex(-1);
      }
    }, DEBOUNCE_MS);

    return () => window.clearTimeout(handle);
  }, [value, ensureSessionToken]);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  function pickSuggestion(s: Suggestion) {
    const token = ensureSessionToken();
    sessionTokenRef.current = "";
    setIsOpen(false);
    setSuggestions([]);
    setValue(s.mainText);
    report.open({
      businessName: s.mainText,
      placeId: s.placeId,
      sessionToken: token,
      source,
    });
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (activeIndex >= 0 && suggestions[activeIndex]) {
      pickSuggestion(suggestions[activeIndex]);
      return;
    }
    const token = ensureSessionToken();
    sessionTokenRef.current = "";
    setIsOpen(false);
    setSuggestions([]);
    report.open({
      businessName: value.trim(),
      sessionToken: token,
      source,
    });
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (!isOpen || suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
    } else if (e.key === "Escape") {
      setIsOpen(false);
    }
  }

  const showDropdown = isOpen && suggestions.length > 0;

  return (
    <div ref={containerRef} className="relative z-30 mx-auto w-full max-w-[560px]">
      <form
        onSubmit={onSubmit}
        className="flex items-center gap-2 rounded-full border border-[#DCE3DA] bg-white p-1.5 shadow-[0_18px_40px_-18px_rgba(18,50,34,0.25)] transition-colors focus-within:border-[#2E6B47]"
        role="search"
      >
        <input
          ref={inputRef}
          type="text"
          name="businessName"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          autoComplete="off"
          spellCheck={false}
          role="combobox"
          aria-expanded={showDropdown}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={
            showDropdown && activeIndex >= 0
              ? `${listboxId}-opt-${activeIndex}`
              : undefined
          }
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

      {showDropdown && (
        <ul
          id={listboxId}
          role="listbox"
          className="absolute left-0 right-0 top-[calc(100%+8px)] z-20 overflow-hidden rounded-[22px] border border-[#DCE3DA] bg-white shadow-[0_24px_60px_-20px_rgba(18,50,34,0.25)]"
        >
          {suggestions.map((s, i) => {
            const active = i === activeIndex;
            return (
              <li
                key={s.placeId}
                id={`${listboxId}-opt-${i}`}
                role="option"
                aria-selected={active}
                onMouseEnter={() => setActiveIndex(i)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  pickSuggestion(s);
                }}
                className={`cursor-pointer px-5 py-3 text-left transition-colors ${
                  active ? "bg-[#F1F5EF]" : "bg-white"
                }`}
              >
                <div className="truncate font-semibold text-[#13201A]">
                  {s.mainText || s.fullText}
                </div>
                {s.secondaryText && (
                  <div className="mt-0.5 truncate text-[13.5px] text-[#6B776F]">
                    {s.secondaryText}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
