import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle,
  ClipboardCheck,
  Compass,
  Droplets,
  HardHat,
} from "lucide-react";

import { createPageUrl } from "../lib/utils";
import { GradientBar } from "./GradientBar";

export type ServiceTheme =
  | "construction"
  | "engineering"
  | "inspections"
  | "stormwater";

export const SERVICES = [
  {
    icon: HardHat,
    title: "Construction Service",
    desc: "Field-driven construction support for site improvements, utility work, rehabilitation, and phased project delivery. We help teams move work forward with constructable planning, disciplined coordination, and execution aligned with real Bay Area field conditions.",
    items: [
      "Class A License",
      "Class B License",
      "Infrastructure & Public Works",
      "Residential, Commercial, and Municipal Infrastructure",
    ],
    page: "Construction",
    theme: "construction" as const,
  },
  {
    icon: Compass,
    title: "Engineering Consulting",
    desc: "Civil and structural engineering support shaped by constructability, site realities, and jurisdictional requirements. Our approach helps bridge the gap between design intent, approvals, and what it actually takes to deliver the work.",
    items: [
      "Civil Engineering Consulting",
      "Structural Consulting",
      "Site Assessment & Design",
      "Development Management & Support",
    ],
    page: "StructuralEngineering",
    theme: "engineering" as const,
  },
  {
    icon: ClipboardCheck,
    title: "Inspections & Testing",
    desc: "Inspection, observation, testing coordination, and quality documentation to support compliance, accountability, and closeout. We help teams maintain clear records and dependable field communication throughout active project delivery.",
    items: [
      "Structural Systems Inspections",
      "Stormwater Testing and Inspections",
      "Materials Sampling & Testing",
      "Environmental Compliance",
    ],
    page: "InspectionsTesting",
    theme: "inspections" as const,
  },
  {
    icon: Droplets,
    title: "Stormwater Services",
    desc: "Stormwater planning and compliance support for projects that require practical drainage thinking, permit awareness, and coordinated documentation. We help teams address erosion control, runoff strategy, and submittal-related requirements with clarity.",
    items: [
      "In-house PE/QSD/QSP site assessment",
      "BMP design and maintenance",
      "Clear documentation with action items",
      "Full local, state, and Federal compliance assurance",
    ],
    page: "Services",
    theme: "stormwater" as const,
  },
];

const THEME: Record<
  ServiceTheme,
  {
    gradient: string;
    check: string;
    iconBg: string;
    iconFg: string;
    learnHover: string;
  }
> = {
  construction: {
    gradient: "linear-gradient(90deg, var(--pe-blue), var(--pe-blue-light))",
    check: "text-[color:var(--pe-blue)]",
    iconBg: "bg-[color:rgba(34,83,218,0.07)]",
    iconFg: "text-[color:var(--pe-blue)]",
    learnHover: "group-hover:text-[color:var(--pe-blue)]",
  },
  engineering: {
    gradient: "linear-gradient(90deg, var(--pe-blue-light), var(--pe-teal))",
    check: "text-[color:var(--pe-teal)]",
    iconBg: "bg-[color:rgba(19,197,165,0.08)]",
    iconFg: "text-[color:var(--pe-teal)]",
    learnHover: "group-hover:text-[color:var(--pe-teal)]",
  },
  inspections: {
    gradient:
      "linear-gradient(90deg, var(--pe-teal) 0%, var(--pe-cyan-teal) 55%, var(--pe-cyan) 100%)",
    check: "text-[color:var(--pe-cyan-teal)]",
    iconBg: "bg-[color:rgba(12,183,214,0.08)]",
    iconFg: "text-[color:var(--pe-cyan)]",
    learnHover: "group-hover:text-[color:var(--pe-cyan)]",
  },
  stormwater: {
    gradient:
      "linear-gradient(90deg, var(--pe-cyan) 0%, var(--pe-blue-light) 55%, var(--pe-blue-bright) 100%)",
    check: "text-[color:var(--pe-blue-bright)]",
    iconBg: "bg-[color:rgba(47,139,255,0.08)]",
    iconFg: "text-[color:var(--pe-blue-bright)]",
    learnHover: "group-hover:text-[color:var(--pe-blue-bright)]",
  },
};

function ServiceCardDetailed(props: { svc: (typeof SERVICES)[number] }) {
  const { svc } = props;
  const Icon = svc.icon;
  const t = THEME[svc.theme];

  return (
    <Link
      to={createPageUrl(svc.page)}
      className="group block h-full overflow-hidden rounded-2xl border border-[color:var(--pe-border)] bg-white shadow-[var(--pe-shadow-sm)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--pe-shadow-md)] hover:border-[color:var(--pe-border-strong)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--pe-cyan)] focus-visible:ring-offset-2"
      data-testid={`service-card-${svc.title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <GradientBar height={6} gradientCss={t.gradient} />

      <div className="flex h-full flex-col items-center px-6 py-7 text-center sm:px-7 sm:py-8 lg:px-8 lg:py-9">
        <div
          className={`mb-5 flex h-16 w-16 items-center justify-center rounded-2xl sm:h-18 sm:w-18 lg:h-20 lg:w-20 ${t.iconBg}`}
        >
          <Icon
            className={`h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 ${t.iconFg}`}
            aria-hidden="true"
          />
        </div>

        <h3 className="mb-3 text-lg font-extrabold tracking-tight text-[color:var(--pe-text)] sm:text-xl">
          {svc.title}
        </h3>

        <p className="mb-6 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
          {svc.desc}
        </p>

        <ul className="w-full space-y-2.5 text-left">
          {svc.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-slate-600"
            >
              <CheckCircle
                className={`mt-[2px] h-4 w-4 flex-shrink-0 ${t.check}`}
                aria-hidden="true"
              />
              <span className="text-sm font-medium leading-relaxed sm:text-[15px]">
                {item}
              </span>
            </li>
          ))}
        </ul>

        <div
          className={`mt-auto flex items-center justify-center gap-2 pt-7 text-sm font-bold text-slate-700 transition-colors ${t.learnHover}`}
        >
          <span>Learn more</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </div>
      </div>
    </Link>
  );
}

export function ServiceCardsGrid({
  className,
}: {
  className?: string;
} = {}) {
  return (
    <div
      className={
        className ||
        "mx-auto grid max-w-6xl grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4"
      }
    >
      {SERVICES.map((svc) => (
        <ServiceCardDetailed key={svc.title} svc={svc} />
      ))}
    </div>
  );
}

export default ServiceCardsGrid;