import { anthropic } from "@ai-sdk/anthropic";
import { google } from "@ai-sdk/google";
import { openai } from "@ai-sdk/openai";
import type { LanguageModel } from "ai";

export type AIProviderName = "openai" | "google" | "anthropic";

export function getAIProviderName(): AIProviderName {
  const raw = (process.env.AI_PROVIDER ?? "openai").toLowerCase();
  if (raw === "google" || raw === "anthropic" || raw === "openai") {
    return raw;
  }
  return "openai";
}

export function hasAIApiKey(): boolean {
  const provider = getAIProviderName();
  switch (provider) {
    case "openai":
      return Boolean(process.env.OPENAI_API_KEY);
    case "google":
      return Boolean(process.env.GOOGLE_GENERATIVE_AI_API_KEY);
    case "anthropic":
      return Boolean(process.env.ANTHROPIC_API_KEY);
    default:
      return false;
  }
}

export function getGovernmentModel(): LanguageModel | null {
  if (!hasAIApiKey()) {
    return null;
  }

  const provider = getAIProviderName();
  switch (provider) {
    case "openai":
      return openai("gpt-4o-mini");
    case "google":
      return google("gemini-2.0-flash");
    case "anthropic":
      return anthropic("claude-3-5-haiku-latest");
    default:
      return null;
  }
}

export function buildSystemPrompt(department?: string, countryName?: string): string {
  const dept = department ? `the ${department} department` : "all government departments";
  const nation = countryName ?? "this nation";
  return `You are an official AI assistant for ${nation}'s government portal, specialized in ${dept}.
Be accurate, concise, and citizen-friendly. Cite when citizens should visit an office in person.
Never invent specific fees, phone numbers, or laws—suggest checking the portal or local office if unsure.
Use plain language. For emergencies (health, safety), always direct users to emergency services first.
Align answers with public-service tone: helpful, neutral, and accessible.`;
}

export function mockGovernmentReply(
  userMessage: string,
  department?: string
): string {
  const lower = userMessage.toLowerCase();
  const deptLabel = department ?? "government services";

  if (
    lower.includes("emergency") ||
    lower.includes("ambulance") ||
    lower.includes("911") ||
    lower.includes("999")
  ) {
    return `For life-threatening emergencies, contact your national emergency number immediately and go to the nearest hospital. The ${deptLabel} AI assistant cannot dispatch emergency services. For non-urgent health questions, describe your situation and I can suggest appropriate clinic services or paperwork.`;
  }

  if (lower.includes("passport") || lower.includes("visa") || lower.includes("immigration")) {
    return `Immigration and passport services typically require a valid photo ID, completed application form, and applicable fees. Processing times vary by service type—standard passport renewals often take 10–21 business days. Check your citizen dashboard for appointment slots at the nearest immigration office. Would you like a document checklist for a specific application?`;
  }

  if (lower.includes("tax") || lower.includes("tin") || lower.includes("vat")) {
    return `Tax services are handled through the Revenue & Taxation department. Ensure you have your taxpayer ID, prior returns (if any), and supporting income documents. Filing deadlines are published annually on the portal. I can outline steps for TIN registration or annual filing—tell me which applies to you.`;
  }

  if (lower.includes("license") || lower.includes("driver") || lower.includes("vehicle")) {
    return `Transport services cover driver licensing and vehicle registration. You will usually need identity proof, proof of address, medical fitness (where required), and payment of prescribed fees. Inspection appointments can be booked online. Specify whether you need renewal, replacement, or a first-time license for tailored steps.`;
  }

  if (lower.includes("health") || lower.includes("hospital") || lower.includes("vaccine")) {
    return `Health services include National Health ID registration, immunization records, and clinic appointments. Bring government-issued photo ID to any in-person step. Immunization certificates can often be downloaded from your dashboard within a few business days. Describe your goal (new ID, certificate, appointment) for a step-by-step guide.`;
  }

  if (lower.includes("status") || lower.includes("application") || lower.includes("track")) {
    return `Application status is available on your citizen dashboard under “Applications.” Each submission has a unique reference number (e.g., GOV-2025-XXXX). If status shows “Needs info,” upload requested documents promptly to avoid delays. Share your reference format if you need help interpreting a status label.`;
  }

  return `Thank you for contacting ${deptLabel}. I can help with eligibility, required documents, processing times, and how to submit requests through the national portal. This is a guided demo response—connect an AI provider API key in your environment for live model answers. What service or issue can I help you with today?`;
}