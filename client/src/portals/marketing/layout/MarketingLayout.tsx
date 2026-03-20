import { ReactNode, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Mail, MapPin, Phone, Linkedin, Send } from "lucide-react";

import { createPageUrl } from "../lib/utils";
import { SkipLink } from "../components/SkipLink";
import { MarketingHeader } from "../components/MarketingHeader";
import { MobileCTAStickyBar } from "../components/MobileCTAStickyBar";
import { FooterVisualShell } from "../components/FooterVisualShell";
import ChatBot from "../components/ChatBot";
import BackToTop from "../components/BackToTop";

interface MarketingLayoutProps {
  children: ReactNode;
}

export default function MarketingLayout({ children }: MarketingLayoutProps) {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  const servicesItems = [
    { name: "Stormwater Planning", path: createPageUrl("Services") },
    { name: "Inspections & Testing", path: createPageUrl("InspectionsTesting") },
    { name: "Special Inspections", path: createPageUrl("SpecialInspections") },
    { name: "Engineering Consulting", path: createPageUrl("StructuralEngineering") },
    { name: "Construction Services", path: createPageUrl("Construction") },
  ];

  const aboutItems = [
    { name: "About Us", path: createPageUrl("About") },
    { name: "Previous Work", path: createPageUrl("PreviousWork") },
    { name: "Project Gallery", path: createPageUrl("ProjectGallery") },
    { name: "Blog", path: createPageUrl("Blog") },
  ];

  const headerNav = [
    { label: "Home", type: "route" as const, to: createPageUrl("Home") },
    { label: "Services", type: "route" as const, to: createPageUrl("ServicesOverview") },
    { label: "Project Gallery", type: "route" as const, to: createPageUrl("ProjectGallery") },
    { label: "About", type: "route" as const, to: createPageUrl("About") },
    { label: "Contact", type: "route" as const, to: createPageUrl("Contact") },
  ];

  return (
    <div className="marketing-portal min-h-screen bg-white overflow-x-hidden">
      <SkipLink />

      <MarketingHeader
        logoSrc="/images/pe-logo.png"
        phoneLabel="(415) 689-4428"
        phoneHref="tel:+14156894428"
        primaryCta={{
          label: "Request Qualifications",
          to: createPageUrl("SWPPPChecker"),
        }}
        nav={headerNav}
      />

      <main
        id="main"
        className="pt-20 sm:pt-24 pb-24 sm:pb-0"
        data-testid="marketing-layout-main"
      >
        {children}
      </main>

      <MobileCTAStickyBar
        phoneHref="tel:+14156894428"
        primaryTo={createPageUrl("SWPPPChecker")}
        primaryLabel="Request Quote"
      />

      <div
        className="h-[3px]"
        style={{
          background:
            "linear-gradient(to right, var(--pe-navy), var(--pe-blue) 30%, var(--pe-cyan) 50%, var(--pe-blue-light) 70%, var(--pe-navy))",
        }}
        aria-hidden="true"
      />

      <FooterVisualShell overlayStrength={0.9} showBeams={false}>
        <div className="max-w-7xl mx-auto px-6 py-14 sm:py-16">
          <div className="grid gap-12 md:grid-cols-5 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-4 mb-6">
                <div className="rounded-lg bg-[color:var(--pe-blue)] p-1.5">
                  <img
                    src="/images/pe-logo.png"
                    alt="Pacific Engineering"
                    className="h-10 w-10 rounded object-contain"
                  />
                </div>

                <div>
                  <div className="text-lg font-bold text-white">Pacific Engineering</div>
                  <div className="text-xs font-medium tracking-wide text-cyan-300">
                    Consulting Engineers & Contractors
                  </div>
                </div>
              </div>

              <p className="mb-5 border-l-4 border-cyan-500/70 pl-4 text-sm font-medium leading-relaxed text-gray-300">
                Pacific Engineering & Construction Inc. provides full-scale civil
                and structural engineering, construction consulting, and plan
                implementation in a vertically integrated business model working on
                projects of all sizes from residential remodels to public utility
                and infrastructure projects.
              </p>

              <div className="flex items-center gap-3">
                <a
                  href="https://www.linkedin.com/in/a-mark-waldman-814b119"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-all hover:border-cyan-500/50 hover:bg-white/10"
                  aria-label="LinkedIn"
                  data-testid="link-linkedin-footer"
                >
                  <Linkedin className="h-4 w-4 text-gray-400" />
                </a>

                <p className="text-xs font-medium text-gray-500">
                  Contractor Lic. #: 1351235425
                </p>
              </div>
            </div>

            <div>
              <h4 className="mb-5 border-b border-cyan-500/20 pb-3 text-center text-base font-bold uppercase tracking-wider text-cyan-300">
                Services
              </h4>
              <ul className="space-y-2.5 text-center">
                {servicesItems.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="text-sm font-medium text-gray-300 transition-colors hover:text-cyan-300"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-5 border-b border-cyan-500/20 pb-3 text-center text-base font-bold uppercase tracking-wider text-cyan-300">
                Company
              </h4>
              <ul className="space-y-2.5 text-center">
                {aboutItems.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="text-sm font-medium text-gray-300 transition-colors hover:text-cyan-300"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to={createPageUrl("Contact")}
                    className="text-sm font-medium text-gray-300 transition-colors hover:text-cyan-300"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-5 border-b border-cyan-500/20 pb-3 text-center text-base font-bold uppercase tracking-wider text-cyan-300">
                Contact
              </h4>

              <ul className="space-y-3">
                <li className="group flex items-center gap-3 text-gray-300">
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-colors group-hover:border-cyan-500/50">
                    <Phone className="h-4 w-4 text-cyan-300" />
                  </div>
                  <a
                    href="tel:+14156894428"
                    className="text-sm font-medium transition-colors hover:text-cyan-300"
                  >
                    (415)-689-4428
                  </a>
                </li>

                <li className="group flex items-center gap-3 text-gray-300">
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-colors group-hover:border-cyan-500/50">
                    <Mail className="h-4 w-4 text-cyan-300" />
                  </div>
                  <a
                    href="mailto:amwaldman@sbcglobal.net"
                    className="whitespace-nowrap text-sm font-medium transition-colors hover:text-cyan-300"
                  >
                    amwaldman@sbcglobal.net
                  </a>
                </li>

                <li className="group flex items-center gap-3 text-gray-300">
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-colors group-hover:border-cyan-500/50">
                    <MapPin className="h-4 w-4 text-cyan-300" />
                  </div>
                  <span className="text-sm font-medium">
                    470 3rd St.
                    <br />
                    San Francisco, CA 94107
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mb-10 max-w-md mx-auto">
            <p className="mb-3 text-center text-sm font-medium text-gray-400">
              Stay updated with project insights & industry news
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex overflow-hidden rounded-full border border-white/10 bg-white/5 transition-colors focus-within:border-cyan-500/50"
              data-testid="form-newsletter"
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-transparent px-5 py-3 text-sm font-medium text-white placeholder:text-gray-500 outline-none"
                data-testid="input-newsletter-email"
              />
              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-3 text-sm font-bold text-white"
                style={{
                  background:
                    "linear-gradient(135deg, var(--pe-cyan), var(--pe-blue-light))",
                }}
                data-testid="button-newsletter-subscribe"
              >
                Subscribe
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>

          <div className="border-t border-white/10 pt-8">
            <div className="flex flex-col items-center justify-between gap-4 text-sm font-medium text-gray-400 md:flex-row">
              <p>&copy; {new Date().getFullYear()} Pacific Engineering. All rights reserved.</p>

              <div className="flex items-center gap-6">
                <a href="#" className="transition-colors hover:text-cyan-300">
                  Privacy Policy
                </a>
                <a href="#" className="transition-colors hover:text-cyan-300">
                  Terms of Service
                </a>
                <a
                  href="https://www.linkedin.com/in/a-mark-waldman-814b119"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-all hover:border-cyan-500/50 hover:bg-white/10"
                  aria-label="LinkedIn"
                  data-testid="link-linkedin"
                >
                  <Linkedin className="h-4 w-4 text-gray-400 hover:text-cyan-300" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </FooterVisualShell>

      <ChatBot />
      <BackToTop />
    </div>
  );
}