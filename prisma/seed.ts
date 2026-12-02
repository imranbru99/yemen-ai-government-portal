import { readFileSync } from "fs";
import { join } from "path";
import { PrismaClient, Role } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

const departments = [
  {
    slug: "health",
    name: "Health",
    description:
      "Primary care access, immunization records, health IDs, and clinic guidance for citizens.",
    icon: "HeartPulse",
    accent: "#0d9488",
  },
  {
    slug: "education",
    name: "Education",
    description: "School enrollment, transcripts, scholarships, and teacher credential services.",
    icon: "GraduationCap",
    accent: "#2563eb",
  },
  {
    slug: "transport",
    name: "Transport",
    description: "Driver licensing, vehicle registration, road tax, and commercial permits.",
    icon: "Car",
  },
  {
    slug: "immigration",
    name: "Immigration & Passports",
    description: "Passports, visas, residency permits, and border exit clearances.",
    icon: "Plane",
  },
  {
    slug: "taxation",
    name: "Tax & Revenue",
    description: "Income tax filing, TIN registration, VAT, and installment plans.",
    icon: "Receipt",
  },
  {
    slug: "land-property",
    name: "Land & Property",
    description: "Land titles, building permits, public housing, and rental mediation.",
    icon: "Home",
  },
  {
    slug: "police",
    name: "Police / Public Safety",
    description: "Police clearances, incident reports, lost-document affidavits, and safety tips.",
    icon: "Shield",
  },
  {
    slug: "social-welfare",
    name: "Social Welfare",
    description: "Benefits, disability support, pensions, and food security programs.",
    icon: "HandHeart",
  },
  {
    slug: "agriculture",
    name: "Agriculture",
    description: "Farmer registration, subsidies, crop insurance, and veterinary permits.",
    icon: "Wheat",
  },
  {
    slug: "business",
    name: "Business Registration",
    description: "Company registration, trade licenses, export certificates, and SME grants.",
    icon: "Briefcase",
  },
  {
    slug: "utilities",
    name: "Utilities",
    description: "Water and electricity connections, billing disputes, and outage reports.",
    icon: "Zap",
  },
  {
    slug: "local-government",
    name: "Local Government",
    description: "Municipal services, birth/death certificates, waste, and local permits.",
    icon: "Building2",
  },
];

function loadDepartments() {
  try {
    const country = JSON.parse(readFileSync(join(process.cwd(), "country.json"), "utf8")) as {
      ministries?: {
        slug: string;
        name: string;
        description: string;
        icon?: string;
        accent?: string;
      }[];
    };
    if (Array.isArray(country.ministries) && country.ministries.length >= 4) {
      return country.ministries.map((m) => ({
        slug: m.slug,
        name: m.name,
        description: m.description,
        icon: m.icon || "Building2",
        accent: m.accent || "#0F766E",
      }));
    }
  } catch {
    /* fall through to the demo catalog */
  }
  return departments;
}

async function main() {
  const passwordHash = await hash("password123", 10);

  for (const dept of loadDepartments()) {
    await prisma.department.upsert({
      where: { slug: dept.slug },
      update: {
        name: dept.name,
        description: dept.description,
        icon: dept.icon,
        accent: dept.accent,
      },
      create: dept,
    });
  }

  const citizen = await prisma.user.upsert({
    where: { email: "citizen@gov.demo" },
    update: { passwordHash, name: "Demo Citizen", role: Role.CITIZEN },
    create: {
      email: "citizen@gov.demo",
      name: "Demo Citizen",
      passwordHash,
      role: Role.CITIZEN,
      region: "Central Province",
      district: "Capital District",
      localArea: "Downtown",
    },
  });

  await prisma.user.upsert({
    where: { email: "admin@gov.demo" },
    update: { passwordHash, name: "Demo Administrator", role: Role.ADMIN },
    create: {
      email: "admin@gov.demo",
      name: "Demo Administrator",
      passwordHash,
      role: Role.ADMIN,
    },
  });

  const health = await prisma.department.findUnique({ where: { slug: "health" } });
  const education = await prisma.department.findUnique({ where: { slug: "education" } });
  const transport = await prisma.department.findUnique({ where: { slug: "transport" } });

  if (health) {
    await prisma.knowledgeItem.createMany({
      data: [
        {
          departmentId: health.id,
          title: "National Health ID eligibility",
          content:
            "Citizens and legal residents may apply with government photo ID and proof of address.",
          tags: ["health-id", "eligibility"],
        },
        {
          departmentId: health.id,
          title: "Immunization certificate processing",
          content: "Standard certificates are issued within 1–2 business days after verification.",
          tags: ["immunization", "certificates"],
        },
      ],
      skipDuplicates: true,
    });

    await prisma.application.upsert({
      where: { reference: "GOV-2025-HLT-0042" },
      update: { status: "IN_REVIEW" },
      create: {
        userId: citizen.id,
        departmentId: health.id,
        title: "National Health ID — Renewal",
        reference: "GOV-2025-HLT-0042",
        status: "IN_REVIEW",
      },
    });
  }

  if (education) {
    await prisma.knowledgeItem.createMany({
      data: [
        {
          departmentId: education.id,
          title: "Public school enrollment window",
          content:
            "Enrollment typically opens 60–90 days before term start. Catchment rules follow the citizen location picker.",
          tags: ["enrollment", "schools"],
        },
      ],
      skipDuplicates: true,
    });
  }

  if (transport) {
    await prisma.application.upsert({
      where: { reference: "GOV-2025-TRN-1198" },
      update: { status: "NEEDS_INFO" },
      create: {
        userId: citizen.id,
        departmentId: transport.id,
        title: "Driver License Renewal",
        reference: "GOV-2025-TRN-1198",
        status: "NEEDS_INFO",
      },
    });
  }

  await prisma.notification.createMany({
    data: [
      {
        userId: citizen.id,
        title: "Application needs additional documents",
        body: "Transport — upload recent proof of address for GOV-2025-TRN-1198.",
        href: "/dashboard",
      },
      {
        userId: citizen.id,
        title: "Health ID review update",
        body: "Your renewal is being reviewed by the Central Province office.",
        read: true,
        href: "/dashboard",
      },
    ],
    skipDuplicates: true,
  });

  await prisma.conversation.create({
    data: {
      userId: citizen.id,
      departmentId: health?.id,
      title: "Immunization certificate question",
      anonymized: true,
      messages: {
        create: [
          { role: "user", content: "How long does a travel immunization certificate take?" },
          {
            role: "assistant",
            content:
              "Standard immunization certificates are typically available within 1–2 business days in your documents vault.",
          },
        ],
      },
    },
  });

  console.log("Seed complete.", { citizen: citizen.email });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
