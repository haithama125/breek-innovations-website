"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";
import { CONTACT_EMAIL } from "@/lib/config";
import {
  POSTING_FREQUENCIES,
  VIDEO_HABITS,
  isPostingFrequencyId,
  isVideoHabitId,
  type ReportRequestPayload,
} from "@/lib/report/contract";
import { REPORT_CTA_LABEL, REPORT_NAME } from "@/lib/site";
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

type LookupState = "idle" | "looking-up" | "found" | "not-found";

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
  "We post but nobody sees it",
  "No time to make content",
  "Not sure what to post",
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

/** Fields the form checks before it sends, in the order they appear. */
const REQUIRED_FIELDS = [
  "businessName",
  "postingFrequency",
  "videoHabit",
  "challenge",
  "name",
  "email",
  "phone",
  "role",
] as const;

type FieldName = (typeof REQUIRED_FIELDS)[number];
type FieldErrors = Partial<Record<FieldName, string>>;

function isFieldName(value: string): value is FieldName {
  return (REQUIRED_FIELDS as readonly string[]).includes(value);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const GENERIC_ERROR = `We could not send that. Please try again, or email ${CONTACT_EMAIL}.`;

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Keeps Tab and Shift+Tab inside whichever step of the funnel is on screen.
 * It listens on the whole window, not only inside the dialog, because focus
 * can sit outside it: the generating screen has nothing to tab to, so without
 * this the next Tab would land on the page hidden behind.
 */
function trapTab(e: KeyboardEvent) {
  if (e.key !== "Tab") return;
  const dialog = document.querySelector<HTMLElement>(
    '[role="dialog"][aria-modal="true"]',
  );
  if (!dialog) return;
  const items = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => el.tabIndex !== -1 && el.getClientRects().length > 0,
  );
  if (items.length === 0) {
    e.preventDefault();
    dialog.focus();
    return;
  }
  const first = items[0];
  const last = items[items.length - 1];
  const active = document.activeElement;
  const outside = !dialog.contains(active);
  if (e.shiftKey && (outside || active === first || active === dialog)) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && (outside || active === last)) {
    e.preventDefault();
    first.focus();
  }
}

function focusField(form: HTMLFormElement, name: FieldName) {
  const el = form.elements.namedItem(name);
  const target = el instanceof RadioNodeList ? el[0] : el;
  if (target instanceof HTMLElement) target.focus();
}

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
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [lookupState, setLookupState] = useState<LookupState>("idle");
  const [place, setPlace] = useState<PlaceResult | null>(null);
  const [businessName, setBusinessName] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const requestIdRef = useRef(0);

  useEffect(() => {
    if (!isOpen) return;
    // Remember what opened the modal so focus can go back to it on close.
    // Text inputs are skipped: refocusing one reopens the phone keyboard.
    const opener =
      document.activeElement instanceof HTMLButtonElement
        ? document.activeElement
        : null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else trapTab(e);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      if (opener?.isConnected) opener.focus();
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
      setFieldErrors({});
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

  // Move focus into the form dialog when it appears and whenever a lookup
  // settles. The panel itself takes focus, not a text field, so a phone
  // keyboard does not cover the business card. When the business-name field
  // is showing (lookupState "idle") it focuses itself.
  useEffect(() => {
    if (!isOpen || mode !== "form") return;
    if (lookupState === "idle") return;
    const t = window.setTimeout(() => panelRef.current?.focus(), 30);
    return () => window.clearTimeout(t);
  }, [isOpen, mode, lookupState]);

  function clearFieldError(e: FormEvent<HTMLFormElement>) {
    const name = (e.target as HTMLInputElement | HTMLSelectElement).name ?? "";
    if (!isFieldName(name) || !fieldErrors[name]) return;
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // The button stays focusable while sending, so guard against a second tap.
    if (status === "submitting") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const text = (key: string) => String(data.get(key) ?? "").trim();

    // Honeypot: real people never see this field.
    if (text("company_website").length > 0) {
      setStatus("success");
      return;
    }

    const name = text("name");
    const email = text("email");
    const phone = text("phone");
    const role = text("role");
    const challenge = text("challenge");
    const socialHandle = text("socialHandle");
    const postingFrequency = data.get("postingFrequency");
    const videoHabit = data.get("videoHabit");
    // The matched business is the fallback: a suggestion picked from the list
    // can open the form with a place but no typed name.
    const business = (
      businessName ||
      text("businessName") ||
      place?.name ||
      ""
    ).trim();

    const errors: FieldErrors = {};
    if (business.length < 2) errors.businessName = "Enter your business name.";
    if (!isPostingFrequencyId(postingFrequency)) {
      errors.postingFrequency = "Pick the closest answer.";
    }
    if (!isVideoHabitId(videoHabit)) {
      errors.videoHabit = "Pick the closest answer.";
    }
    if (!challenge) errors.challenge = "Pick the one that fits best.";
    if (!name) errors.name = "Enter your name.";
    if (!email) errors.email = "Enter your email so we can send the report.";
    else if (!EMAIL_PATTERN.test(email)) {
      errors.email = "That email does not look right. Check it and try again.";
    }
    if (!phone) errors.phone = "Enter your phone number.";
    else if (phone.replace(/\D/g, "").length < 7) {
      errors.phone = "That phone number looks too short.";
    }
    if (!role) errors.role = "Pick your role.";

    if (
      !isPostingFrequencyId(postingFrequency) ||
      !isVideoHabitId(videoHabit) ||
      Object.keys(errors).length > 0
    ) {
      setFieldErrors(errors);
      setStatus("idle");
      setErrorMsg(null);
      const firstInvalid = REQUIRED_FIELDS.find((field) => errors[field]);
      if (firstInvalid) focusField(form, firstInvalid);
      return;
    }

    const payload: ReportRequestPayload = {
      businessName: business,
      name,
      email,
      phone,
      role,
      challenge,
      ...(socialHandle ? { socialHandle } : {}),
      postingFrequency,
      videoHabit,
      source: prefill.source ?? "",
      page: typeof window !== "undefined" ? window.location.href : "",
      placeId: place?.id ?? "",
      placeAddress: place?.address ?? "",
    };

    setFieldErrors({});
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
        if (json.error === "Invalid email") {
          setFieldErrors({
            email: "That email does not look right. Check it and try again.",
          });
          setStatus("idle");
          focusField(form, "email");
          return;
        }
        throw new Error(json.error || "Request failed");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      console.error("report request failed", err);
      setStatus("error");
      setErrorMsg(GENERIC_ERROR);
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
  const isSuccess = status === "success";
  const hasFieldErrors = Object.keys(fieldErrors).length > 0;
  const closeOnBackdrop = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="report-modal-motion fixed inset-0 z-[100] overflow-y-auto overscroll-contain"
      onMouseDown={closeOnBackdrop}
      style={{
        background: "rgba(10, 20, 14, 0.52)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        animation: "contactFade 180ms ease-out",
      }}
    >
      <ModalMotion />
      {/* min-h-full keeps a tall form scrollable from its top on small screens. */}
      <div
        className="flex min-h-full items-end justify-center px-3 pb-3 pt-6 sm:items-center sm:p-6"
        onMouseDown={closeOnBackdrop}
      >
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          tabIndex={-1}
          className="report-modal-motion relative w-full max-w-[560px] overflow-hidden rounded-[28px] bg-[#F5F6F0] shadow-[0_30px_80px_rgba(18,50,34,0.35)] outline-none"
          style={{ animation: "contactPop 240ms cubic-bezier(0.16,1,0.3,1)" }}
        >
          <div
            className="relative px-6 pb-6 pt-8 text-[#F0F4EF] sm:px-10 sm:pb-8 sm:pt-10"
            style={{
              background:
                "radial-gradient(120% 140% at 50% 0%, #4A8A61 0%, #245638 55%, #123222 100%)",
            }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-[#F0F4EF] transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
            <h2
              id={titleId}
              className="pr-8 font-display text-[26px] font-bold leading-[1.05] tracking-[-0.025em] sm:text-[32px]"
            >
              {isSuccess
                ? "You're all set."
                : isLooking
                  ? "Finding your business…"
                  : lookupState === "found"
                    ? "Is this your business?"
                    : "Where do we send your report?"}
            </h2>
            <p className="mt-2.5 max-w-[460px] text-[14.5px] leading-relaxed text-[#C9D6CD] sm:mt-3">
              {isSuccess
                ? `Your ${REPORT_NAME} is being put together now.`
                : isLooking
                  ? "Making sure your report is about the right place."
                  : lookupState === "found"
                    ? `Confirm it, then answer a few quick questions. Your ${REPORT_NAME} lands in your inbox in about 5 minutes.`
                    : `Answer a few quick questions. Your ${REPORT_NAME} lands in your inbox in about 5 minutes.`}
            </p>
          </div>

          <div className="px-6 pb-7 pt-6 sm:px-10 sm:pb-9 sm:pt-7">
            {isSuccess ? (
              <SuccessState onClose={onClose} />
            ) : (
              <>
                {isLooking && <LookingUpState query={businessName} />}

                {/* Hidden, not unmounted, while a lookup runs so answers
                    already given are still there when it comes back. */}
                <div hidden={isLooking}>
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

                  <form
                    onSubmit={handleSubmit}
                    onChange={clearFieldError}
                    noValidate
                    className={lookupState === "idle" ? "" : "mt-6"}
                  >
                    <input
                      type="text"
                      name="company_website"
                      tabIndex={-1}
                      autoComplete="off"
                      className="absolute left-[-9999px] h-0 w-0 opacity-0"
                      aria-hidden="true"
                    />

                    {lookupState === "idle" && (
                      <div className="mb-6">
                        <label className="block">
                          <FieldLabel required>Business name</FieldLabel>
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
                            invalid={!!fieldErrors.businessName}
                            describedBy={
                              fieldErrors.businessName
                                ? errorIdFor("businessName")
                                : undefined
                            }
                            containerClassName="relative"
                            rowClassName={`rounded-xl border bg-white focus-within:border-[#2E6B47] focus-within:ring-2 focus-within:ring-[#2E6B47]/20 ${
                              fieldErrors.businessName
                                ? "border-[#C0504D]"
                                : "border-[#DCE3DA]"
                            }`}
                            inputClassName="w-full bg-transparent px-3.5 py-2.5 text-[16px] text-[#13201A] outline-none placeholder:text-[#9FB8A7] sm:text-[15px]"
                          />
                        </label>
                        <FieldError name="businessName" message={fieldErrors.businessName} />
                      </div>
                    )}

                    <div className="grid gap-5">
                      <ChipGroup
                        legend="How often do you post?"
                        name="postingFrequency"
                        options={POSTING_FREQUENCIES}
                        error={fieldErrors.postingFrequency}
                      />
                      <ChipGroup
                        legend="Do you post Reels or TikToks?"
                        name="videoHabit"
                        options={VIDEO_HABITS}
                        error={fieldErrors.videoHabit}
                      />
                      <SelectField
                        label="Biggest challenge"
                        name="challenge"
                        required
                        error={fieldErrors.challenge}
                      >
                        <option value="">Select one…</option>
                        {CHALLENGES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </SelectField>
                      <ReportField
                        label="Instagram handle or main profile link"
                        name="socialHandle"
                        optional
                        placeholder="@yourbusiness"
                        autoComplete="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        maxLength={200}
                      />
                    </div>

                    <p className="mt-3 text-[12.5px] leading-[1.5] text-[#4D5A51]">
                      Your answers are what the estimate is based on. We never
                      ask for a login.
                    </p>

                    <div className="mt-6 border-t border-[#DCE3DA] pt-6">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <ReportField
                          label="Your name"
                          name="name"
                          required
                          autoComplete="name"
                          error={fieldErrors.name}
                        />
                        <ReportField
                          label="Email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          autoCapitalize="none"
                          spellCheck={false}
                          error={fieldErrors.email}
                        />
                        <ReportField
                          label="Phone"
                          name="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          error={fieldErrors.phone}
                        />
                        <SelectField
                          label="Your role"
                          name="role"
                          required
                          error={fieldErrors.role}
                        >
                          <option value="">Select one…</option>
                          {ROLES.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </SelectField>
                      </div>
                    </div>

                    {hasFieldErrors && (
                      <p
                        role="alert"
                        className="mt-4 rounded-xl border border-[#E8C7C7] bg-[#FBF1F1] px-3.5 py-2.5 text-[13.5px] text-[#8A2A2A]"
                      >
                        Please check the answers marked above.
                      </p>
                    )}

                    {status === "error" && errorMsg && (
                      <p
                        role="alert"
                        className="mt-4 rounded-xl border border-[#E8C7C7] bg-[#FBF1F1] px-3.5 py-2.5 text-[13.5px] text-[#8A2A2A]"
                      >
                        {errorMsg}
                      </p>
                    )}

                    <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-center text-[12.5px] text-[#6B776F] sm:text-left">
                        No spam. Unsubscribe any time.
                      </p>
                      {/* aria-disabled, not disabled: a disabled button drops
                          keyboard focus onto the page behind the dialog. */}
                      <button
                        type="submit"
                        aria-disabled={status === "submitting" ? true : undefined}
                        className="pill-primary inline-flex w-full items-center justify-center rounded-full px-7 py-3 text-[15px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6B47] aria-disabled:cursor-not-allowed aria-disabled:opacity-70 sm:w-auto"
                      >
                        {status === "submitting" ? "Sending…" : REPORT_CTA_LABEL}
                      </button>
                    </div>
                  </form>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * The two entrance animations that the inline styles in this file name.
 * globals.css does not define them, so without this the modal appears with
 * no transition. Anything animated this way carries report-modal-motion, so
 * it stays still for people who ask for reduced motion.
 */
function ModalMotion() {
  return (
    <style jsx global>{`
      @keyframes contactFade {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
      @keyframes contactPop {
        from {
          opacity: 0;
          transform: translateY(10px) scale(0.98);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .report-modal-motion {
          animation: none !important;
        }
      }
    `}</style>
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
  const titleId = useId();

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
      aria-labelledby={titleId}
      className="report-modal-motion fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto px-5 pb-8 pt-[14vh] sm:pt-[18vh]"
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
      <ModalMotion />
      <div
        className="report-modal-motion relative mx-auto w-full max-w-[620px]"
        style={{ animation: "contactPop 240ms cubic-bezier(0.16,1,0.3,1)" }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute -top-14 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#F0F4EF] transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>

        <div className="mb-6 text-center">
          <h2
            id={titleId}
            className="mx-auto max-w-[560px] text-balance font-display font-bold leading-[1.05] tracking-[-0.03em] text-white"
            style={{ fontSize: "clamp(26px, 4.4vw, 40px)" }}
          >
            How much of your local audience are you missing on social?
          </h2>
          <p className="mx-auto mt-3 max-w-[460px] text-pretty text-[14.5px] leading-[1.5] text-[#C9D6CD] sm:text-[15.5px]">
            Enter your business name to start your free {REPORT_NAME}.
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
          inputClassName="w-full min-w-0 flex-1 bg-transparent px-5 py-3 text-[16px] text-[#13201A] outline-none placeholder:text-[#9FB8A7]"
          suffix={
            <button
              type="button"
              onClick={() => handleFreeText(value, "")}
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
      </div>
    </div>
  );
}

function LookingUpState({ query }: { query: string }) {
  // Only what is really happening here: matching the name to a business.
  const steps = [
    "Searching for your business",
    "Matching the name and address",
    "Getting your questions ready",
  ];
  return (
    <div role="status" className="flex flex-col items-center py-6">
      <div className="relative flex h-16 w-16 items-center justify-center" aria-hidden="true">
        <div className="absolute inset-0 animate-ping rounded-full bg-[#9FD0AE] opacity-30 motion-reduce:animate-none" />
        <div
          className="absolute inset-2 animate-ping rounded-full bg-[#2E6B47] opacity-40 motion-reduce:animate-none"
          style={{ animationDelay: "0.4s" }}
        />
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="relative text-[#2E6B47]">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <path d="M16 16l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      <p className="mt-5 text-center font-display text-[18px] font-bold tracking-[-0.015em] text-[#13201A]">
        Looking up <span className="text-[#2E6B47]">&ldquo;{query}&rdquo;</span>
      </p>
      <ul className="m-0 mt-5 list-none space-y-2 p-0 text-[13.5px] text-[#4D5A51]">
        {steps.map((s, i) => (
          <li
            key={s}
            className="lookup-step flex items-center gap-2"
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
        @media (prefers-reduced-motion: reduce) {
          .lookup-step {
            opacity: 1;
            animation: none;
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
  state: LookupState;
  place: PlaceResult | null;
  businessName: string;
  onChange: () => void;
}) {
  if (state === "found" && place) {
    return (
      <div className="rounded-2xl border border-[#2E6B47]/40 bg-white px-4 py-4 sm:px-5">
        <div className="flex items-start gap-3.5">
          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E3EEE4] text-[#2E6B47]">
            <StorefrontIcon size={20} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <p className="m-0 font-display text-[17px] font-bold tracking-[-0.015em] text-[#13201A]">
                {place.name}
              </p>
              {place.primaryType && (
                <span className="text-[12px] text-[#6B776F]">{place.primaryType}</span>
              )}
            </div>
            {place.address && (
              <p className="m-0 mt-0.5 text-[13.5px] leading-[1.45] text-[#4D5A51]">
                {place.address}
              </p>
            )}
            {place.phone && (
              <p className="m-0 mt-0.5 text-[12.5px] text-[#6B776F]">{place.phone}</p>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={onChange}
          className="mt-3 rounded text-[12.5px] font-semibold text-[#2E6B47] underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6B47]"
        >
          Not your business? Change
        </button>
      </div>
    );
  }

  if (state === "not-found" && businessName) {
    return (
      <div className="rounded-2xl border border-[#E8D5A4] bg-[#FDF7E7] px-4 py-4 sm:px-5">
        <p className="m-0 font-display text-[15px] font-bold tracking-[-0.01em] text-[#13201A]">
          We couldn&apos;t find a match for &ldquo;{businessName}.&rdquo;
        </p>
        <p className="m-0 mt-1 text-[13.5px] leading-[1.5] text-[#4D5A51]">
          No problem. Answer the questions below and we will build your report
          from the name and your answers.
        </p>
        <button
          type="button"
          onClick={onChange}
          className="mt-2 rounded text-[12.5px] font-semibold text-[#2E6B47] underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6B47]"
        >
          Try a different name
        </button>
      </div>
    );
  }

  return null;
}

function SuccessState({ onClose }: { onClose: () => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // The form that had focus is gone, so hand focus to the confirmation.
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="py-4 text-center">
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
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="mt-4 font-display text-[22px] font-bold tracking-[-0.02em] text-[#13201A] outline-none"
      >
        Your report is on the way.
      </h3>
      <p className="mx-auto mt-2 max-w-[400px] text-[14.5px] leading-relaxed text-[#4D5A51]">
        Look for an email from Breek in about 5 minutes. It opens with our
        estimate of how much of your local audience you may be missing on
        social, then your score and your top 3 fixes.
      </p>
      <p className="mx-auto mt-2 max-w-[400px] text-[13px] leading-relaxed text-[#6B776F]">
        Nothing after 10 minutes? Check your spam folder.
      </p>
      <button
        type="button"
        onClick={onClose}
        className="pill-primary mt-6 inline-flex items-center justify-center rounded-full px-7 py-3 text-[15px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6B47]"
      >
        Done
      </button>
    </div>
  );
}

function StorefrontIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4.5 10.5V19a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-8.5M3 9.5l1.7-4.8A1 1 0 0 1 5.64 4h12.72a1 1 0 0 1 .94.7L21 9.5M10 20v-5h4v5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3 9.5a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function errorIdFor(name: string) {
  return `rf-${name}-error`;
}

function FieldLabel({
  children,
  required,
  optional,
}: {
  children: ReactNode;
  required?: boolean;
  optional?: boolean;
}) {
  return (
    <span className="mb-1.5 block font-mono text-[11px] uppercase leading-[1.45] tracking-[0.12em] text-[#6B776F]">
      {children}
      {required && (
        <span className="ml-1 text-[#2E6B47]" aria-hidden="true">
          *
        </span>
      )}
      {optional && (
        <span className="ml-1.5 normal-case tracking-normal text-[#6B776F]">
          (optional)
        </span>
      )}
    </span>
  );
}

function FieldError({ name, message }: { name: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={errorIdFor(name)} className="m-0 mt-1.5 text-[12.5px] leading-[1.4] text-[#8A2A2A]">
      {message}
    </p>
  );
}

const CONTROL_CLASS =
  "w-full rounded-xl border border-[#DCE3DA] bg-white px-3.5 py-2.5 text-[16px] text-[#13201A] outline-none transition-colors placeholder:text-[#9FB8A7] focus:border-[#2E6B47] focus:ring-2 focus:ring-[#2E6B47]/20 aria-[invalid=true]:border-[#C0504D] sm:text-[15px]";

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  optional?: boolean;
  placeholder?: string;
  autoComplete?: string;
  autoCapitalize?: string;
  spellCheck?: boolean;
  maxLength?: number;
  error?: string;
};

function ReportField({
  label,
  name,
  type = "text",
  required,
  optional,
  placeholder,
  autoComplete,
  autoCapitalize,
  spellCheck,
  maxLength,
  error,
}: FieldProps) {
  const id = `rf-${name}`;
  return (
    <div>
      <label htmlFor={id} className="block">
        <FieldLabel required={required} optional={optional}>
          {label}
        </FieldLabel>
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          placeholder={placeholder}
          autoComplete={autoComplete}
          autoCapitalize={autoCapitalize}
          spellCheck={spellCheck}
          maxLength={maxLength}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorIdFor(name) : undefined}
          className={CONTROL_CLASS}
        />
      </label>
      <FieldError name={name} message={error} />
    </div>
  );
}

function SelectField({
  label,
  name,
  required,
  error,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  const id = `rf-${name}`;
  return (
    <div>
      <label htmlFor={id} className="block">
        <FieldLabel required={required}>{label}</FieldLabel>
        <select
          id={id}
          name={name}
          required={required}
          defaultValue=""
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorIdFor(name) : undefined}
          className={`${CONTROL_CLASS} appearance-none pr-9`}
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
      <FieldError name={name} message={error} />
    </div>
  );
}

/**
 * A single-select question shown as tappable chips. Underneath it is a plain
 * group of radio buttons, so it gets the browser's own keyboard behaviour
 * (Tab into the group, arrow keys to move and select) and is read out by
 * screen readers as a named radio group, the same way the selects are.
 */
function ChipGroup({
  legend,
  name,
  options,
  error,
}: {
  legend: string;
  name: string;
  options: readonly { id: string; label: string }[];
  error?: string;
}) {
  const legendId = `rf-${name}-legend`;
  return (
    <div
      role="radiogroup"
      aria-labelledby={legendId}
      aria-required="true"
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? errorIdFor(name) : undefined}
    >
      <div id={legendId}>
        <FieldLabel required>{legend}</FieldLabel>
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option.id} className="relative inline-flex cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option.id}
              className="peer sr-only"
            />
            <span
              className={`inline-flex min-h-[42px] select-none items-center rounded-full border bg-white px-4 text-[14.5px] leading-none text-[#13201A] transition-colors hover:border-[#2E6B47] peer-checked:border-[#2E6B47] peer-checked:bg-[#2E6B47] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#2E6B47] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[#F5F6F0] ${
                error ? "border-[#C0504D]" : "border-[#DCE3DA]"
              }`}
            >
              {option.label}
            </span>
          </label>
        ))}
      </div>
      <FieldError name={name} message={error} />
    </div>
  );
}
