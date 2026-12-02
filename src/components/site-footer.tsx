import Link from "next/link";
import { getCountry } from "@/lib/country";
import { DEPARTMENTS, getDepartmentByRole } from "@/lib/departments";

export function SiteFooter() {
  const country = getCountry();
  const year = new Date().getFullYear();
  const care = getDepartmentByRole("health") ?? DEPARTMENTS[0];
  const learning = getDepartmentByRole("education") ?? DEPARTMENTS[1];

  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--navy)] text-slate-100">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-semibold">{country.officialName}</h3>
          <p className="mt-2 text-sm text-slate-300">{country.tagline}</p>
          <p className="mt-4 text-xs text-slate-400">
            ISO {country.iso2} · Capital: {country.capital}
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-300">Portal</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/departments" className="text-slate-200 hover:text-white">
                Departments
              </Link>
            </li>
            <li>
              <Link href="/dashboard" className="text-slate-200 hover:text-white">
                Citizen Dashboard
              </Link>
            </li>
            <li>
              {care && (
                <Link href={`/departments/${care.slug}`} className="text-slate-200 hover:text-white">
                  {care.name}
                </Link>
              )}
            </li>
            <li>
              {learning && (
                <Link href={`/departments/${learning.slug}`} className="text-slate-200 hover:text-white">
                  {learning.name}
                </Link>
              )}
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-300">Support</h4>
          <p className="mt-3 text-sm text-slate-300">
            Official channels only. For emergencies, use national emergency numbers—not this portal.
          </p>
          <p className="mt-4 text-xs text-slate-400">
            © {year} {country.name}. Built by{" "}
            <a className="underline hover:text-white" href="https://imrandev.bd/" target="_blank" rel="noreferrer">
              Imran Ahmed
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}