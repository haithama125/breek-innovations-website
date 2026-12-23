import { CONTACT_EMAIL } from "@/lib/config";

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-4 px-5 pb-9 pt-6 text-sm text-[#6B776F] md:px-7 md:pb-11 md:pt-7">
      <span>© 2026 Breek Innovations LLC · Virginia</span>
      <div className="flex flex-wrap gap-x-5 gap-y-2 md:gap-6">
        <a href="/#services" className="text-[#6B776F] hover:text-[#13201A]">
          Services
        </a>
        <a href="/#work" className="text-[#6B776F] hover:text-[#13201A]">
          Work
        </a>
        <a href="/pricing/" className="text-[#6B776F] hover:text-[#13201A]">
          Pricing
        </a>
        <a href="/about/" className="text-[#6B776F] hover:text-[#13201A]">
          About
        </a>
        <a href="/contact/" className="text-[#6B776F] hover:text-[#13201A]">
          Contact
        </a>
        <a href="/insights/" className="text-[#6B776F] hover:text-[#13201A]">
          Insights
        </a>
        <a href="/faq/" className="text-[#6B776F] hover:text-[#13201A]">
          FAQ
        </a>
        <a href="/privacy/" className="text-[#6B776F] hover:text-[#13201A]">
          Privacy
        </a>
        <a href="/terms/" className="text-[#6B776F] hover:text-[#13201A]">
          Terms
        </a>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="text-[#6B776F] hover:text-[#13201A]"
        >
          {CONTACT_EMAIL}
        </a>
      </div>
    </footer>
  );
}
