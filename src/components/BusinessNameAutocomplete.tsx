"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

export type Suggestion = {
  placeId: string;
  mainText: string;
  secondaryText: string;
  fullText: string;
};

type Props = {
  value: string;
  onValueChange: (v: string) => void;
  onPick: (s: Suggestion, sessionToken: string) => void;
  /** Called when the user hits Enter without a highlighted suggestion. */
  onSubmitFreeText?: (v: string, sessionToken: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  inputClassName?: string;
  rowClassName?: string;
  containerClassName?: string;
  required?: boolean;
  autoFocus?: boolean;
  /** Marks the field as failing validation for assistive tech. */
  invalid?: boolean;
  /** Id of the element that describes the field, such as its error message. */
  describedBy?: string;
  /** Suffix element rendered inside the input row, such as a submit button. */
  suffix?: React.ReactNode;
};

const DEBOUNCE_MS = 250;

export type BusinessNameAutocompleteHandle = {
  /** Resets the session token so the next search is billed as a new session. */
  resetSession: () => void;
};

export const BusinessNameAutocomplete = forwardRef<
  BusinessNameAutocompleteHandle,
  Props
>(function BusinessNameAutocomplete(
  {
    value,
    onValueChange,
    onPick,
    onSubmitFreeText,
    placeholder = "Enter your business name",
    ariaLabel = "Your business name",
    inputClassName,
    rowClassName,
    containerClassName,
    required,
    autoFocus,
    invalid,
    describedBy,
    suffix,
  },
  ref,
) {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const sessionTokenRef = useRef<string>("");
  const requestIdRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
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

  useImperativeHandle(
    ref,
    () => ({
      resetSession() {
        sessionTokenRef.current = "";
      },
    }),
    [],
  );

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

  useEffect(() => {
    if (autoFocus) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 30);
      return () => window.clearTimeout(t);
    }
  }, [autoFocus]);

  function pickSuggestion(s: Suggestion) {
    const token = ensureSessionToken();
    sessionTokenRef.current = "";
    setIsOpen(false);
    setSuggestions([]);
    onValueChange(s.mainText);
    onPick(s, token);
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      if (isOpen && activeIndex >= 0 && suggestions[activeIndex]) {
        e.preventDefault();
        pickSuggestion(suggestions[activeIndex]);
        return;
      }
      if (onSubmitFreeText) {
        e.preventDefault();
        const token = ensureSessionToken();
        sessionTokenRef.current = "";
        setIsOpen(false);
        setSuggestions([]);
        onSubmitFreeText(value.trim(), token);
      }
      return;
    }
    if (!isOpen || suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
    } else if (e.key === "Escape") {
      // First Escape only closes the suggestions. Without this it would also
      // reach the report modal's own Escape handler and close the whole thing.
      e.stopPropagation();
      setIsOpen(false);
    }
  }

  const showDropdown = isOpen && suggestions.length > 0;

  return (
    <div
      ref={containerRef}
      className={containerClassName ?? "relative"}
    >
      <div className={rowClassName ?? "flex items-center gap-2"}>
        <input
          ref={inputRef}
          type="text"
          name="businessName"
          value={value}
          onChange={(e) => {
            onValueChange(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          autoComplete="off"
          spellCheck={false}
          required={required}
          role="combobox"
          aria-expanded={showDropdown}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={
            showDropdown && activeIndex >= 0
              ? `${listboxId}-opt-${activeIndex}`
              : undefined
          }
          aria-label={ariaLabel}
          aria-invalid={invalid ? true : undefined}
          aria-describedby={describedBy}
          className={
            inputClassName ??
            "flex-1 bg-transparent px-5 py-3 text-[16px] text-[#13201A] outline-none placeholder:text-[#9FB8A7]"
          }
        />
        {suffix}
      </div>

      {showDropdown && (
        <ul
          id={listboxId}
          role="listbox"
          className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 overflow-hidden rounded-[22px] border border-[#DCE3DA] bg-white shadow-[0_24px_60px_-20px_rgba(18,50,34,0.25)]"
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
});
