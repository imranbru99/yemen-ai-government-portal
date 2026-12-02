import type { LucideIcon } from "lucide-react";
import {
  Anchor,
  Banknote,
  BookOpen,
  Briefcase,
  Building2,
  Bus,
  Car,
  Factory,
  Fish,
  Gavel,
  Globe,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Home,
  Landmark,
  Leaf,
  Mountain,
  Plane,
  Radio,
  Receipt,
  Scale,
  Shield,
  Ship,
  Stethoscope,
  Train,
  Trees,
  University,
  Users,
  Wheat,
  Zap,
} from "lucide-react";
import countryJson from "../../country.json";

export type DepartmentService = {
  name: string;
  description: string;
  sla?: string;
};

export type GuidedStep = {
  title: string;
  body: string;
};

export type DepartmentDefinition = {
  slug: string;
  name: string;
  description: string;
  icon: LucideIcon;
  accent?: string;
  role?: string;
  services: DepartmentService[];
  commonIssues: string[];
  documentTips: string[];
  guidedFlows: { title: string; steps: GuidedStep[] }[];
};

const ICONS: Record<string, LucideIcon> = {
  Anchor,
  Banknote,
  BookOpen,
  Briefcase,
  Building2,
  Bus,
  Car,
  Factory,
  Fish,
  Gavel,
  Globe,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Home,
  Landmark,
  Leaf,
  Mountain,
  Plane,
  Radio,
  Receipt,
  Scale,
  Shield,
  Ship,
  Stethoscope,
  Train,
  Trees,
  University,
  Users,
  Wheat,
  Zap,
};

type RawMinistry = {
  slug: string;
  name: string;
  description: string;
  icon?: string;
  role?: string;
  accent?: string;
  services?: DepartmentService[];
  commonIssues?: string[];
  documentTips?: string[];
  guidedFlows?: { title: string; steps: GuidedStep[] }[];
};

function loadMinistries(): DepartmentDefinition[] | null {
  const raw = (countryJson as { ministries?: RawMinistry[] }).ministries;
  if (!Array.isArray(raw) || raw.length < 4) return null;
  return raw.map((m) => ({
    slug: m.slug,
    name: m.name,
    description: m.description,
    icon: ICONS[m.icon || ""] ?? Building2,
    accent: m.accent,
    role: m.role,
    services: m.services ?? [],
    commonIssues: m.commonIssues ?? [],
    documentTips: m.documentTips ?? [],
    guidedFlows: m.guidedFlows ?? [],
  }));
}

function flow(
  title: string,
  steps: [string, string][],
): { title: string; steps: GuidedStep[] } {
  return {
    title,
    steps: steps.map(([t, body]) => ({ title: t, body })),
  };
}

const FALLBACK_DEPARTMENTS: DepartmentDefinition[] = [
  {
    slug: "health",
    name: "Health",
    description:
      "Primary care access, immunization records, health IDs, and clinic guidance for citizens.",
    icon: HeartPulse,
    accent: "#0d9488",
    services: [
      { name: "National Health ID", description: "Register or renew your digital health identifier.", sla: "3–5 business days" },
      { name: "Immunization Records", description: "Request certified vaccination history for travel or school.", sla: "1–2 business days" },
      { name: "Clinic Appointment", description: "Book public clinic visits by region and specialty.", sla: "Same day" },
      { name: "Emergency Triage Info", description: "AI guidance on when to call emergency services.", sla: "Instant" },
    ],
    commonIssues: [
      "Lost health ID card",
      "Updating dependent records",
      "Prescription refill eligibility",
      "Travel vaccination requirements",
    ],
    documentTips: [
      "Use PDF scans at 300 DPI with all four corners visible.",
      "National ID or passport required for new registrations.",
      "Medical referrals must include physician license number.",
    ],
    guidedFlows: [
      flow("Register for National Health ID", [
        ["Verify identity", "Prepare a valid government photo ID and proof of residence for your selected district."],
        ["Complete the online form", "Use the Health portal form or ask the AI assistant to walk you through each field."],
        ["Submit biometrics (if required)", "Visit your nearest public clinic within 30 days to complete optional biometric enrollment."],
        ["Receive digital credentials", "Your Health ID is issued to your citizen dashboard within 3–5 business days."],
      ]),
      flow("Request immunization certificate", [
        ["Select vaccine history scope", "Choose childhood, COVID-19, travel-specific, or full history."],
        ["Pay applicable fee", "Standard certificates are free; expedited notarized copies may incur a small fee."],
        ["Download from dashboard", "Signed PDF delivered to your documents vault with QR verification."],
      ]),
    ],
  },
  {
    slug: "education",
    name: "Education",
    description: "School enrollment, transcripts, scholarships, and teacher credential services.",
    icon: GraduationCap,
    accent: "#2563eb",
    services: [
      { name: "School Enrollment", description: "Register children for public schools by catchment area.", sla: "Seasonal" },
      { name: "Transcript Request", description: "Official academic records for study abroad or employment.", sla: "5–7 days" },
      { name: "Scholarship Application", description: "National merit and need-based programs." },
      { name: "Teacher License", description: "Renew or verify teaching credentials.", sla: "10–14 days" },
    ],
    commonIssues: ["Transfer between districts", "Exam reschedule", "Certificate name correction", "Missing school leaving certificate"],
    documentTips: [
      "Birth certificate and prior school leaving certificate are mandatory for enrollment.",
      "Transcripts require student ID and exam roll number.",
      "Scholarship forms need income proof dated within 90 days.",
    ],
    guidedFlows: [
      flow("Enroll a child in public school", [
        ["Confirm catchment school", "Use the location picker so the AI routes you to the correct district education office."],
        ["Upload identity documents", "Birth certificate, guardian ID, and prior academic record."],
        ["Submit enrollment packet", "Track status on the citizen dashboard until the school confirms a seat."],
        ["Collect admission letter", "Download the letter and report to orientation on the stated date."],
      ]),
      flow("Request official transcript", [
        ["Identify exam board / institution", "Select secondary, tertiary, or vocational board."],
        ["Verify student details", "Correct spelling must match national ID exactly."],
        ["Pay processing fee", "Standard vs expedited options shown before payment."],
        ["Receive certified PDF", "QR-signed transcript appears in Documents within SLA."],
      ]),
    ],
  },
  {
    slug: "transport",
    name: "Transport",
    description: "Driver licensing, vehicle registration, road tax, and commercial permits.",
    icon: Car,
    services: [
      { name: "Driver License", description: "Apply, renew, or replace licenses.", sla: "7–14 days" },
      { name: "Vehicle Registration", description: "Register new or imported vehicles.", sla: "5–10 days" },
      { name: "Road Tax", description: "Pay annual roadworthiness fees online.", sla: "Instant" },
      { name: "Permit Applications", description: "Commercial and oversize load permits." },
    ],
    commonIssues: ["Failed inspection", "Lost license plate", "International driving permit", "Address change on license"],
    documentTips: [
      "Bring original vehicle ownership papers and customs clearance for imports.",
      "Medical fitness certificate required for commercial licenses.",
      "Photos must meet ICAO-style passport standards.",
    ],
    guidedFlows: [
      flow("Renew a driver license", [
        ["Check expiry window", "Renewals open 90 days before expiry in most districts."],
        ["Upload ID and photo", "Match the name on your national ID."],
        ["Book eye test (if required)", "Select a certified clinic in your local area."],
        ["Collect digital + plastic card", "Digital card unlocks immediately; plastic ships to your address."],
      ]),
    ],
  },
  {
    slug: "immigration",
    name: "Immigration & Passports",
    description: "Passports, visas, residency permits, and border exit clearances.",
    icon: Plane,
    services: [
      { name: "Passport Renewal", description: "Standard and expedited passport processing.", sla: "10–21 days" },
      { name: "Visa Application", description: "Tourist, business, and student visas." },
      { name: "Residency Permit", description: "Long-stay and permanent residency.", sla: "30–60 days" },
      { name: "Border Exit Clearance", description: "Required documents checklist before travel." },
    ],
    commonIssues: ["Expired passport travel", "Name mismatch on visa", "Lost travel document", "Urgent appointment slots"],
    documentTips: [
      "Passport photos must be recent (last 6 months) on a white background.",
      "Name spellings must match birth certificate and national ID.",
      "Lost passport cases require a police report reference.",
    ],
    guidedFlows: [
      flow("Renew a passport", [
        ["Confirm booklet validity", "If less than 9 months remain, start renewal before booking travel."],
        ["Book biometrics slot", "Choose capital or regional immigration office."],
        ["Pay fees and upload forms", "Keep the payment reference for tracking."],
        ["Track courier delivery", "Status updates appear under Applications."],
      ]),
    ],
  },
  {
    slug: "taxation",
    name: "Tax & Revenue",
    description: "Income tax filing, TIN registration, VAT, and installment plans.",
    icon: Receipt,
    services: [
      { name: "Income Tax Return", description: "File annual personal or corporate returns.", sla: "Seasonal" },
      { name: "TIN Registration", description: "Obtain a taxpayer identification number.", sla: "2–5 days" },
      { name: "VAT Registration", description: "Register businesses for value-added tax." },
      { name: "Payment Plans", description: "Request installment arrangements for arrears." },
    ],
    commonIssues: ["Late filing penalties", "Refund status", "VAT invoice disputes", "Wrong TIN on payslips"],
    documentTips: [
      "Keep bank statements and salary certificates for the tax year.",
      "Corporate filers need audited financials where required.",
      "Upload clear scans of withholding certificates.",
    ],
    guidedFlows: [
      flow("Register for a TIN", [
        ["Choose individual or business", "Different document packs apply."],
        ["Submit identity and address proof", "AI checks completeness before you submit."],
        ["Receive TIN letter", "Download from Documents and share with your employer."],
      ]),
    ],
  },
  {
    slug: "land-property",
    name: "Land & Property",
    description: "Land titles, building permits, public housing, and rental mediation.",
    icon: Home,
    services: [
      { name: "Land Title Search", description: "Verify ownership and encumbrances.", sla: "3–7 days" },
      { name: "Building Permit", description: "Residential and commercial construction.", sla: "14–45 days" },
      { name: "Public Housing", description: "Apply for subsidized housing programs." },
      { name: "Rental Mediation", description: "Tenant–landlord dispute intake." },
    ],
    commonIssues: ["Boundary disputes", "Permit inspection scheduling", "Title transfer fees", "Missing deed pages"],
    documentTips: [
      "Survey maps must be stamped by a licensed surveyor.",
      "Title deeds should include all pages and schedules.",
      "Building plans require architect registration numbers.",
    ],
    guidedFlows: [
      flow("Request a land title search", [
        ["Enter plot / survey reference", "Use local registry codes for your district."],
        ["Pay search fee", "Fee varies by province."],
        ["Download certified extract", "Valid for banks and conveyancing."],
      ]),
    ],
  },
  {
    slug: "police",
    name: "Police / Public Safety",
    description: "Police clearances, incident reports, lost-document affidavits, and safety tips.",
    icon: Shield,
    services: [
      { name: "Police Clearance Certificate", description: "Background check for employment or visas.", sla: "7–14 days" },
      { name: "Incident Report", description: "File non-emergency incident reports online." },
      { name: "Lost Document Affidavit", description: "Support replacement of ID, passport, or licenses." },
      { name: "Community Safety Tips", description: "Localized guidance for your municipality." },
    ],
    commonIssues: ["Clearance for overseas jobs", "Stolen phone report", "Noise complaint follow-up", "Certificate apostille"],
    documentTips: [
      "Bring national ID and two passport photos for clearance certificates.",
      "Stolen item reports need approximate time, place, and serial numbers.",
      "Affidavits may require a notary stamp depending on district rules.",
    ],
    guidedFlows: [
      flow("Apply for a police clearance", [
        ["Confirm purpose", "Employment, immigration, adoption, or other."],
        ["Book fingerprint appointment", "Select station covering your local area."],
        ["Track certificate", "Digital copy lands in Documents; collect wet-ink if required."],
      ]),
    ],
  },
  {
    slug: "social-welfare",
    name: "Social Welfare",
    description: "Benefits, disability support, pensions, and food security programs.",
    icon: HandHeart,
    services: [
      { name: "Benefit Enrollment", description: "Apply for social safety-net programs.", sla: "14–30 days" },
      { name: "Pension Services", description: "Retirement and survivor benefits." },
      { name: "Disability Support", description: "Assessment and allowance applications." },
      { name: "Food Security Programs", description: "Subsidy eligibility and distribution points." },
    ],
    commonIssues: ["Benefit renewal dates", "Change of household", "Appeal rejected claims", "Missing medical assessment"],
    documentTips: [
      "Household composition forms must list all dependents.",
      "Disability claims need recent clinical assessments.",
      "Pension claims require employment history extracts.",
    ],
    guidedFlows: [
      flow("Enroll in a welfare benefit", [
        ["Check eligibility checklist", "AI walks through income and household rules."],
        ["Upload supporting documents", "Keep files under 5 MB each."],
        ["Attend verification (if called)", "Local welfare office may request an interview."],
        ["Track payment schedule", "Notifications alert you when the first payment posts."],
      ]),
    ],
  },
  {
    slug: "agriculture",
    name: "Agriculture",
    description: "Farmer registration, subsidies, crop insurance, and veterinary permits.",
    icon: Wheat,
    services: [
      { name: "Farmer ID", description: "Register for agricultural support programs.", sla: "5–10 days" },
      { name: "Subsidy Claims", description: "Fertilizer and seed subsidy applications." },
      { name: "Crop Insurance", description: "Weather and yield protection enrollment." },
      { name: "Veterinary Permits", description: "Livestock movement and health certificates." },
    ],
    commonIssues: ["Subsidy payment delays", "Pest outbreak reporting", "Organic certification", "Land lease proof"],
    documentTips: [
      "Land ownership or lease papers required for farmer ID.",
      "Subsidy claims need seasonal planting declarations.",
      "Livestock permits require recent veterinary inspection.",
    ],
    guidedFlows: [
      flow("Register for Farmer ID", [
        ["Declare farm location", "Use geo picker down to local area."],
        ["Upload land or lease proof", "AI flags missing pages before submit."],
        ["Receive Farmer ID", "Use it for subsidies and insurance."],
      ]),
    ],
  },
  {
    slug: "business",
    name: "Business Registration",
    description: "Company registration, trade licenses, export certificates, and SME grants.",
    icon: Briefcase,
    services: [
      { name: "Business Registration", description: "Incorporate sole traders and companies.", sla: "3–10 days" },
      { name: "Trade License", description: "Municipal and sector licenses." },
      { name: "Export Certificate", description: "Origin and compliance certificates." },
      { name: "Grants & Loans", description: "SME financing program intake." },
    ],
    commonIssues: ["Name reservation", "Annual return filing", "Import duty classification", "Director KYC delays"],
    documentTips: [
      "Proposed company names need at least three alternatives.",
      "Directors must provide ID and proof of address.",
      "Export certificates need commercial invoice drafts.",
    ],
    guidedFlows: [
      flow("Register a new business", [
        ["Reserve a business name", "Check uniqueness against the national registry."],
        ["Submit founder documents", "IDs, addresses, and share structure."],
        ["Pay registration fees", "Keep the receipt for banking KYC."],
        ["Download certificate of incorporation", "Appears in Documents when approved."],
      ]),
    ],
  },
  {
    slug: "utilities",
    name: "Utilities",
    description: "Water and electricity connections, billing disputes, and outage reports.",
    icon: Zap,
    services: [
      { name: "New Electricity Connection", description: "Request residential or commercial power.", sla: "7–21 days" },
      { name: "New Water Connection", description: "Municipal water service applications.", sla: "7–21 days" },
      { name: "Billing Dispute", description: "Contest incorrect meter readings or charges." },
      { name: "Outage Report", description: "Report local water or power outages." },
    ],
    commonIssues: ["High bill after meter change", "Connection deposit refund", "Shared meter disputes", "Outage ETA"],
    documentTips: [
      "Proof of property ownership or tenancy is required for new connections.",
      "Upload clear photos of meter dials for disputes.",
      "Commercial connections need trade license numbers.",
    ],
    guidedFlows: [
      flow("Request a new electricity connection", [
        ["Confirm property eligibility", "Select your local area for feeder routing."],
        ["Upload ownership / tenancy proof", "Plus national ID of the applicant."],
        ["Pay connection estimate", "Schedule site survey after payment."],
        ["Track activation", "Dashboard shows survey, wiring check, and energize dates."],
      ]),
    ],
  },
  {
    slug: "local-government",
    name: "Local Government",
    description: "Municipal services, birth/death certificates, waste, and local permits.",
    icon: Building2,
    services: [
      { name: "Civil Certificates", description: "Birth, marriage, and death certificate requests.", sla: "3–10 days" },
      { name: "Local Trade Permit", description: "Market stall and neighborhood business permits." },
      { name: "Waste & Sanitation", description: "Collection schedules and bulk pickup requests." },
      { name: "Community Hall Booking", description: "Reserve municipal venues." },
    ],
    commonIssues: ["Certificate spelling errors", "Missed waste collection", "Noise permit for events", "Address change on civil records"],
    documentTips: [
      "Civil certificate corrections need supporting court or hospital letters.",
      "Event permits require date, venue, and estimated attendance.",
      "Bulk waste pickup needs photos of the items.",
    ],
    guidedFlows: [
      flow("Request a birth certificate copy", [
        ["Search existing record", "Provide birth date, place, and parent names."],
        ["Pay certificate fee", "Standard and expedited options."],
        ["Collect or download", "QR-verified PDF for most districts; wet-ink on request."],
      ]),
    ],
  },
];

export const DEPARTMENTS: DepartmentDefinition[] = loadMinistries() ?? FALLBACK_DEPARTMENTS;

export function getDepartmentBySlug(slug: string): DepartmentDefinition | undefined {
  return DEPARTMENTS.find((d) => d.slug === slug);
}

export function getDepartmentByRole(role: string): DepartmentDefinition | undefined {
  return DEPARTMENTS.find((d) => d.role === role);
}

export function getAllServices(): Array<
  DepartmentService & { departmentSlug: string; departmentName: string }
> {
  return DEPARTMENTS.flatMap((d) =>
    d.services.map((s) => ({
      ...s,
      departmentSlug: d.slug,
      departmentName: d.name,
    })),
  );
}
