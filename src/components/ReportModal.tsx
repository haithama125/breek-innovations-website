"use client";

import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { CONTACT_EMAIL } from "@/lib/config";
import {
  BusinessNameAutocomplete,
  type Suggestion,
} from "./BusinessNameAutocomplete";
import { ReportGenerationOverlay } from "./ReportGenerationOverlay";

type OpenArgs = {
  businessName?: string;
  source?: string;
  placeId?: string;
  sessionToken?: string;
};

type ReportModalContextValue = {
  open: (args?: OpenArgs) => void;
  close: () => void;
};

const ReportModalContext = createContext<ReportModalContextValue | null>(null);

export function useReportModal() {
  const ctx = useContext(ReportModalContext);
  if (!ctx) {
    throw new Error("useReportModal must be used inside <ReportModalProvider>");
  }
  return ctx;
}

type Status = "idle" | "submitting" | "success" | "error";

type PlaceResult = {
  id: string;
  name: string;
  address: string;
  rating: number | null;
  reviewCount: number | null;
  website: string | null;
  phone: string | null;
  primaryType: string | null;
  mapsUrl: string;
};

const CHALLENGES = [
  "Not enough new customers",
  "Marketing isn't paying off",
  "Hard to show up on Google",
  "No idea what's working",
  "Something else",
] as const;

const ROLES = [
  "Owner / Founder",
  "Co-owner / Partner",
  "Manager / GM",
  "Marketing / Social",
  "Operations / Front of house",
  "Something else",
] as const;

export function ReportModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<OpenArgs>({});
  const open = useCallback((args?: OpenArgs) => {
    setPrefill(args ?? {});
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);
  const value = useMemo(() => ({ open, close }), [open, close]);

  return (
    <ReportModalContext.Provider value={value}>
      {children}
      <ReportModal isOpen={isOpen} onClose={close} prefill={prefill} />
    </ReportModalContext.Provider>
  );
}

function ReportModal({
  isOpen,
  onClose,
  prefill,
}: {
  isOpen: boolean;
  onClose: () => void;
  prefill: OpenArgs;
}) {
  const [mode, setMode] = useState<"prompt" | "generating" | "form">("prompt");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lookupState, setLookupState] = useState<
    "idle" | "looking-up" | "found" | "not-found"
  >("idle");
  const [place, setPlace] = useState<PlaceResult | null>(null);
  const [businessName, setBusinessName] = useState("");
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const requestIdRef = useRef(0);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  const runLookup = useCallback(
    async (args: { q?: string; placeId?: string; sessionToken?: string }) => {
      const reqId = ++requestIdRef.current;
      setLookupState("looking-up");
      setPlace(null);
      try {
        const res = await fetch("/api/business-lookup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(args),
        });
        const json = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          result?: PlaceResult | null;
        };
        if (reqId !== requestIdRef.current) return;
        if (json.ok && json.result) {
          setPlace(json.result);
          setLookupState("found");
        } else {
          setLookupState("not-found");
        }
      } catch {
        if (reqId !== requestIdRef.current) return;
        setLookupState("not-found");
      }
    },
    [],
  );

  const startGenerating = useCallback(
    (args: { businessName: string; placeId?: string; sessionToken?: string }) => {
      setBusinessName(args.businessName);
      setMode("generating");
      if (args.placeId) {
        runLookup({
          placeId: args.placeId,
          sessionToken: args.sessionToken,
          q: args.businessName,
        });
      } else {
        runLookup({ q: args.businessName, sessionToken: args.sessionToken });
      }
    },
    [runLookup],
  );

  useEffect(() => {
    if (!isOpen) {
      setMode("prompt");
      setStatus("idle");
      setErrorMsg(null);
      setLookupState("idle");
      setPlace(null);
      setBusinessName("");
      requestIdRef.current++;
      return;
    }
    const q = (prefill.businessName ?? "").trim();
    if (prefill.placeId || q.length >= 2) {
      startGenerating({
        businessName: q,
        placeId: prefill.placeId,
        sessionToken: prefill.sessionToken,
      });
    } else {
      setMode("prompt");
      setBusinessName("");
      setLookupState("idle");
      setPlace(null);
    }
    // Only run on open; prefill is a fresh object each time but we don't
    // support mid-open prefill changes, so keep deps minimal.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    if (lookupState === "found" || lookupState === "not-found" || lookupState === "idle") {
      const t = window.setTimeout(() => firstFieldRef.current?.focus(), 30);
      return () => window.clearTimeout(t);
    }
  }, [lookupState]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if ((data.get("company_website") as string)?.length) {
      setStatus("success");
      return;
    }

    const payload = {
      businessName: businessName || String(data.get("businessName") || "").trim(),
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      role: String(data.get("role") || "").trim(),
      challenge: String(data.get("challenge") || "").trim(),
      source: prefill.source ?? "",
      page: typeof window !== "undefined" ? window.location.href : "",
      placeId: place?.id ?? "",
      placeAddress: place?.address ?? "",
    };

    setStatus("submitting");
    setErrorMsg(null);
    try {
      const res = await fetch("/api/report-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Something went wrong");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : `Something went wrong. Please try again or email ${CONTACT_EMAIL}.`,
      );
    }
  }

  if (!isOpen) return null;

  if (mode === "prompt") {
    return (
      <PromptPhase
        onClose={onClose}
        onSubmit={(name, placeId, sessionToken) =>
          startGenerating({ businessName: name, placeId, sessionToken })
        }
      />
    );
  }

  if (mode === "generating") {
    return (
      <ReportGenerationOverlay
        businessName={businessName}
        place={place}
        onComplete={() => setMode("form")}
      />
    );
  }

  const isLooking = lookupState === "looking-up";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-[100] flex items-end justify-center overflow-y-auto px-4 pb-4 pt-8 sm:items-center sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        background: "rgba(10, 20, 14, 0.52)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        animation: "contactFade 180ms ease-out",
      }}
    >
      <div
        className="relative w-full max-w-[560px] overflow-hidden rounded-[28px] bg-[#F5F6F0] shadow-[0_30px_80px_rgba(18,50,34,0.35)]"
        style={{ animation: "contactPop 240ms cubic-bezier(0.16,1,0.3,1)" }}
      >
        <div
          className="relative px-8 pb-8 pt-9 text-[#F0F4EF] sm:px-10 sm:pt-10"
          style={{
            background:
              "radial-gradient(120% 140% at 50% 0%, #4A8A61 0%, #245638 55%, #123222 100%)",
          }}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-[#F0F4EF] transition-colors hover:bg-white/15"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3 3l10 10M13 3L3 13"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C9D6CD]">
            Free AI visibility report
          </p>
          <h2
            id={titleId}
            className="mt-2 font-display text-[28px] font-bold leading-[1.05] tracking-[-0.025em] sm:text-[32px]"
          >
            {isLooking
              ? "Finding your business…"
              : lookupState === "found"
                ? "Is this your business?"
                : "Where do we send your report?"}
          </h2>
          <p className="mt-3 max-w-[460px] text-[14.5px] leading-relaxed text-[#C9D6CD]">
            {isLooking
              ? "Checking Google so we're looking at the right place."
              : lookupState === "found"
                ? "Confirm and tell us where to send your scored report across Google, Maps and AI."
                : "Tell us about your business — your scored report hits your inbox in 5 minutes."}
          </p>
        </div>

        <div className="px-8 pb-9 pt-7 sm:px-10">
          {status === "success" ? (
            <SuccessState onClose={onClose} />
          ) : (
            <>
              {isLooking && <LookingUpState query={businessName} />}

              {!isLooking && (
                <>
                  <BusinessPreview
                    state={lookupState}
                    place={place}
                    businessName={businessName}
                    onChange={() => {
                      setLookupState("idle");
                      setPlace(null);
                      setBusinessName("");
                    }}
                  />

                  <form onSubmit={handleSubmit} noValidate className="mt-5">
                    <input
                      type="text"
                      name="company_website"
                      tabIndex={-1}
                      autoComplete="off"
                      className="absolute left-[-9999px] h-0 w-0 opacity-0"
                      aria-hidden="true"
                    />

                    {lookupState === "idle" && (
                      <label className="block">
                        <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#6B776F]">
                          Business name
                          <span className="ml-1 text-[#2E6B47]">*</span>
                        </span>
                        <BusinessNameAutocomplete
                          value={businessName}
                          onValueChange={setBusinessName}
                          onPick={(s: Suggestion, sessionToken) => {
                            setBusinessName(s.mainText);
                            runLookup({
                              placeId: s.placeId,
                              sessionToken,
                              q: s.mainText,
                            });
                          }}
                          onSubmitFreeText={(v, sessionToken) => {
                            if (v.length >= 2) {
                              runLookup({ q: v, sessionToken });
                            }
                          }}
                          placeholder="Enter your business name"
                          ariaLabel="Business name"
                          autoFocus
                          required
                          containerClassName="relative"
                          rowClassName="rounded-xl border border-[#DCE3DA] bg-white focus-within:border-[#2E6B47] focus-within:ring-2 focus-within:ring-[#2E6B47]/20"
                          inputClassName="w-full bg-transparent px-3.5 py-2.5 text-[15px] text-[#13201A] outline-none placeholder:text-[#9FB8A7]"
                        />
                      </label>
                    )}

                    <div
                      className={`${lookupState === "idle" ? "mt-4" : ""} grid gap-4 sm:grid-cols-2`}
                    >
                      <ReportField
                        label="Your name"
                        name="name"
                        required
                        autoComplete="name"
                        ref={lookupState === "idle" ? undefined : firstFieldRef}
                      />
                      <ReportField
                        label="Email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                      />
                    </div>

                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <ReportField
                        label="Phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                      />
                      <SelectField label="Your role" name="role" required>
                        <option value="">Select one…</option>
                        {ROLES.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </SelectField>
                    </div>

                    <div className="mt-4">
                      <SelectField label="Biggest challenge" name="challenge" required>
                        <option value="">Select one…</option>
                        {CHALLENGES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </SelectField>
                    </div>

                    {status === "error" && errorMsg && (
                      <p
                        role="alert"
                        className="mt-4 rounded-xl border border-[#E8C7C7] bg-[#FBF1F1] px-3.5 py-2.5 text-[13.5px] text-[#8A2A2A]"
                      >
                        {errorMsg}
                      </p>
                    )}

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-[12.5px] text-[#6B776F]">
                        No spam. Unsubscribe any time.
                      </p>
                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="pill-primary inline-flex items-center justify-center rounded-full px-7 py-3 text-[15px] font-semibold disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {status === "submitting" ? "Sending…" : "Get my report"}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function PromptPhase({
  onSubmit,
  onClose,
}: {
  onSubmit: (businessName: string, placeId?: string, sessionToken?: string) => void;
  onClose: () => void;
}) {
  const [value, setValue] = useState("");

  function handlePick(s: Suggestion, sessionToken: string) {
    onSubmit(s.mainText, s.placeId, sessionToken);
  }

  function handleFreeText(v: string, sessionToken: string) {
    const trimmed = v.trim();
    if (trimmed.length < 2) return;
    onSubmit(trimmed, undefined, sessionToken);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Enter your business name"
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto px-5 pb-8 pt-[14vh] sm:pt-[18vh]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        background: "rgba(10, 20, 14, 0.55)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        animation: "contactFade 180ms ease-out",
      }}
    >
      <div
        className="relative mx-auto w-full max-w-[620px]"
        style={{ animation: "contactPop 240ms cubic-bezier(0.16,1,0.3,1)" }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute -top-14 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#F0F4EF] transition-colors hover:bg-white/20"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>

        <div className="mb-5 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9FD0AE]">
            Free AI visibility report
          </p>
          <h2
            className="mx-auto mt-3 max-w-[520px] font-display font-bold leading-[1.05] tracking-[-0.03em] text-white"
            style={{ fontSize: "clamp(26px, 4.4vw, 40px)" }}
          >
            See how customers find your business.
          </h2>
          <p className="mx-auto mt-3 max-w-[460px] text-[14.5px] leading-relaxed text-[#C9D6CD]">
            Scored across Google, Maps and AI. Arrives in your inbox in 5 minutes.
          </p>
        </div>

        <BusinessNameAutocomplete
          value={value}
          onValueChange={setValue}
          onPick={handlePick}
          onSubmitFreeText={handleFreeText}
          placeholder="Enter your business name"
          ariaLabel="Business name"
          autoFocus
          containerClassName="relative z-30 mx-auto w-full"
          rowClassName="flex flex-col gap-2 rounded-[28px] border border-[#DCE3DA] bg-white p-2 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.5)] transition-colors focus-within:border-[#2E6B47] sm:flex-row sm:items-center sm:gap-2 sm:rounded-full sm:p-1.5"
          inputClassName="w-full flex-1 bg-transparent px-5 py-3 text-[16px] text-[#13201A] outline-none placeholder:text-[#9FB8A7]"
          suffix={
            <button
              type="button"
              onClick={() => handleFreeText(value, "")}
              className="pill-primary inline-flex w-full items-center justify-center gap-1.5 rounded-full px-5 py-3 text-[15px] font-semibold sm:w-auto"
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
          }
        />

        <p className="mx-auto mt-4 max-w-[480px] text-center text-[12.5px] text-[#9FB8A7]">
          No credit card. No spam. Unsubscribe any time.
        </p>
      </div>
    </div>
  );
}

function LookingUpState({ query }: { query: string }) {
  const steps = ["Searching Google Places", "Checking Maps listing", "Scoring AI visibility"];
  return (
    <div className="flex flex-col items-center py-6">
      <div className="relative flex h-16 w-16 items-center justify-center">
        <div className="absolute inset-0 animate-ping rounded-full bg-[#9FD0AE] opacity-30" />
        <div className="absolute inset-2 animate-ping rounded-full bg-[#2E6B47] opacity-40" style={{ animationDelay: "0.4s" }} />
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="relative text-[#2E6B47]">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <path d="M16 16l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      <p className="mt-5 text-center font-display text-[18px] font-bold tracking-[-0.015em] text-[#13201A]">
        Looking up <span className="text-[#2E6B47]">&ldquo;{query}&rdquo;</span>
      </p>
      <ul className="mt-5 space-y-2 text-[13.5px] text-[#4D5A51]">
        {steps.map((s, i) => (
          <li
            key={s}
            className="flex items-center gap-2 lookup-step"
            style={{ animationDelay: `${i * 0.35}s` }}
          >
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#E3EEE4] text-[#2E6B47]">
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2 6.5L5 9.5L10 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            {s}
          </li>
        ))}
      </ul>
      <style jsx>{`
        .lookup-step {
          opacity: 0;
          animation: stepIn 0.4s ease forwards;
        }
        @keyframes stepIn {
          to {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}

function BusinessPreview({
  state,
  place,
  businessName,
  onChange,
}: {
  state: "idle" | "looking-up" | "found" | "not-found";
  place: PlaceResult | null;
  businessName: string;
  onChange: () => void;
}) {
  if (state === "found" && place) {
    return (
      <div className="rounded-2xl border border-[#2E6B47]/40 bg-white px-5 py-4">
        <div className="flex items-start gap-4">
          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E3EEE4] text-[#2E6B47]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <p className="font-display text-[17px] font-bold tracking-[-0.015em] text-[#13201A]">
                {place.name}
              </p>
              {place.primaryType && (
                <span className="text-[12px] text-[#6B776F]">{place.primaryType}</span>
              )}
            </div>
            <p className="mt-0.5 text-[13.5px] leading-[1.45] text-[#4D5A51]">
              {place.address}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-[#4D5A51]">
              {place.rating !== null && (
                <span className="inline-flex items-center gap-1">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="#F4B942" aria-hidden="true">
                    <path d="M6 1l1.6 3.2 3.4.5-2.5 2.4.6 3.4L6 8.9 2.9 10.5l.6-3.4L1 4.7l3.4-.5L6 1z" />
                  </svg>
                  <span className="font-semibold text-[#13201A]">{place.rating.toFixed(1)}</span>
                  {place.reviewCount !== null && (
                    <span>· {place.reviewCount.toLocaleString()} reviews</span>
                  )}
                </span>
              )}
              {place.phone && <span>· {place.phone}</span>}
              {place.website && (
                <a
                  href={place.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2E6B47] underline-offset-2 hover:underline"
                >
                  Website ↗
                </a>
              )}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onChange}
          className="mt-3 text-[12.5px] font-semibold text-[#2E6B47] underline-offset-2 hover:underline"
        >
          Not your business? Change
        </button>
      </div>
    );
  }

  if (state === "not-found" && businessName) {
    return (
      <div className="rounded-2xl border border-[#E8D5A4] bg-[#FDF7E7] px-5 py-4">
        <p className="font-display text-[15px] font-bold tracking-[-0.01em] text-[#13201A]">
          We couldn&apos;t find a match for &ldquo;{businessName}.&rdquo;
        </p>
        <p className="mt-1 text-[13.5px] leading-[1.5] text-[#4D5A51]">
          No problem — fill in your details below and a strategist will find your
          business manually before building your report.
        </p>
        <button
          type="button"
          onClick={onChange}
          className="mt-2 text-[12.5px] font-semibold text-[#2E6B47] underline-offset-2 hover:underline"
        >
          Try a different name
        </button>
      </div>
    );
  }

  return null;
}

function SuccessState({ onClose }: { onClose: () => void }) {
  return (
    <div className="py-6 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E3EEE4]">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 12.5l4.5 4.5L19 7.5"
            stroke="#2E6B47"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h3 className="mt-4 font-display text-[22px] font-bold tracking-[-0.02em] text-[#13201A]">
        Your report is on the way.
      </h3>
      <p className="mx-auto mt-2 max-w-[380px] text-[14.5px] leading-relaxed text-[#4D5A51]">
        A senior strategist is pulling it now. Expect it in your inbox within 5 minutes
        from {CONTACT_EMAIL}.
      </p>
      <button
        type="button"
        onClick={onClose}
        className="pill-primary mt-6 inline-flex items-center justify-center rounded-full px-7 py-3 text-[15px] font-semibold"
      >
        Done
      </button>
    </div>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  defaultValue?: string;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
};

const ReportField = forwardRef<HTMLInputElement, FieldProps>(function ReportField(
  { label, name, type = "text", required, autoComplete, defaultValue, onBlur },
  ref,
) {
  const id = `rf-${name}`;
  return (
    <label htmlFor={id} className="block">
      <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#6B776F]">
        {label}
        {required && <span className="ml-1 text-[#2E6B47]">*</span>}
      </span>
      <input
        ref={ref}
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        onBlur={onBlur}
        className="w-full rounded-xl border border-[#DCE3DA] bg-white px-3.5 py-2.5 text-[15px] text-[#13201A] outline-none transition-colors placeholder:text-[#9FB8A7] focus:border-[#2E6B47] focus:ring-2 focus:ring-[#2E6B47]/20"
      />
    </label>
  );
});

function SelectField({
  label,
  name,
  required,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  children: ReactNode;
}) {
  const id = `rf-${name}`;
  return (
    <label htmlFor={id} className="block">
      <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#6B776F]">
        {label}
        {required && <span className="ml-1 text-[#2E6B47]">*</span>}
      </span>
      <select
        id={id}
        name={name}
        required={required}
        defaultValue=""
        className="w-full appearance-none rounded-xl border border-[#DCE3DA] bg-white px-3.5 py-2.5 pr-9 text-[15px] text-[#13201A] outline-none transition-colors focus:border-[#2E6B47] focus:ring-2 focus:ring-[#2E6B47]/20"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8' fill='none'><path d='M1 1.5L6 6.5L11 1.5' stroke='%236B776F' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/></svg>\")",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 14px center",
        }}
      >
        {children}
      </select>
    </label>
  );
}
