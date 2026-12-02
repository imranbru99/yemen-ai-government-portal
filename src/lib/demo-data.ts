import { format, subDays } from "date-fns";

export const demoApplications = [
  {
    id: "1",
    title: "National Health ID — Renewal",
    reference: "GOV-2025-HLT-0042",
    status: "IN_REVIEW",
    department: "Health & Wellness",
    updatedAt: format(subDays(new Date(), 2), "MMM d, yyyy"),
  },
  {
    id: "2",
    title: "Driver License Renewal",
    reference: "GOV-2025-TRN-1198",
    status: "NEEDS_INFO",
    department: "Transport & Roads",
    updatedAt: format(subDays(new Date(), 5), "MMM d, yyyy"),
  },
  {
    id: "3",
    title: "Income Tax Return 2024",
    reference: "GOV-2025-TAX-3301",
    status: "APPROVED",
    department: "Revenue & Taxation",
    updatedAt: format(subDays(new Date(), 12), "MMM d, yyyy"),
  },
];

export const demoChats = [
  {
    id: "c1",
    title: "Immunization certificate question",
    department: "Health & Wellness",
    updatedAt: format(subDays(new Date(), 1), "MMM d, yyyy"),
  },
  {
    id: "c2",
    title: "Passport renewal timeline",
    department: "Immigration & Passports",
    updatedAt: format(subDays(new Date(), 4), "MMM d, yyyy"),
  },
];

export const demoDocuments = [
  {
    id: "d1",
    name: "National_ID_Scan.pdf",
    size: "1.2 MB",
    updatedAt: format(subDays(new Date(), 30), "MMM d, yyyy"),
  },
  {
    id: "d2",
    name: "Immunization_Record_2024.pdf",
    size: "840 KB",
    updatedAt: format(subDays(new Date(), 8), "MMM d, yyyy"),
  },
];

export const demoNotifications = [
  {
    id: "n1",
    title: "Application needs additional documents",
    body: "Transport — upload recent proof of address for GOV-2025-TRN-1198.",
    read: false,
    href: "/dashboard",
  },
  {
    id: "n2",
    title: "Health ID review update",
    body: "Your renewal is being reviewed by the Central Province office.",
    read: true,
    href: "/dashboard",
  },
];