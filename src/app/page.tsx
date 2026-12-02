import Link from "next/link";
import { DepartmentCard } from "@/components/department-card";
import { LocationPicker } from "@/components/location-picker";
import { SearchServices } from "@/components/search-services";
import { StatsStrip } from "@/components/stats-strip";
import { Button } from "@/components/ui/button";
import { getCountry, getHeroVariant } from "@/lib/country";
import { DEPARTMENTS, getDepartmentByRole } from "@/lib/departments";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HomePage() {
  const country = getCountry();
  const variant = getHeroVariant();
  const featuredSlugs = country.priorityServices?.length
    ? country.priorityServices
    : DEPARTMENTS.slice(0, 6).map((d) => d.slug);
  const featured = featuredSlugs
    .map((slug) => DEPARTMENTS.find((d) => d.slug === slug))
    .filter(Boolean)
    .slice(0, 6) as typeof DEPARTMENTS;

  const care = getDepartmentByRole("health") ?? DEPARTMENTS[0];
  const learning = getDepartmentByRole("education") ?? DEPARTMENTS[1] ?? care;

  const valueProps =
    country.valueProps?.length === 3
      ? country.valueProps
      : [
          "Ask AI instead of waiting in line",
          "Track applications in one dashboard",
          "Localized guidance by region",
        ];

  return (
    <div>
      {variant === "split" ? (
        <section className="hero-panel text-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-14 md:grid-cols-2 md:pb-20 md:pt-20">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/80">
                {country.officialName}
              </p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-balance md:text-5xl">
                {country.name}
              </h1>
              <p className="mt-3 text-lg text-white/90 md:text-xl">{country.tagline}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/departments">
                  <Button className="bg-white text-[var(--navy)] hover:bg-white/90">
                    Browse departments
                  </Button>
                </Link>
                <Link href={`/departments/${learning.slug}`}>
                  <Button variant="outline" className="border-white text-white hover:bg-white/10">
                    {learning.name}
                  </Button>
                </Link>
              </div>
            </div>
            <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-wide text-white/80">
                Why this portal
              </p>
              <ul className="mt-4 space-y-3 text-sm text-white/90">
                {valueProps.map((v) => (
                  <li key={v} className="flex gap-2">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0" />
                    {v}
                  </li>
                ))}
              </ul>
              {country.nationalFocus && (
                <p className="mt-6 border-t border-white/20 pt-4 text-sm text-white/80">
                  National focus: {country.nationalFocus}
                </p>
              )}
            </div>
          </div>
        </section>
      ) : variant === "banner" ? (
        <section className="hero-panel text-white">
          <div className="mx-auto max-w-6xl px-4 pb-14 pt-10 md:pb-16 md:pt-14">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/80">
                {country.iso2} · {country.capital}
              </p>
              <p className="text-sm text-white/70">{country.officialName}</p>
            </div>
            <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight md:text-6xl">
              {country.tagline}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/85">
              Official AI service desk for {country.name} — {DEPARTMENTS.length} departments online.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/departments/${care.slug}`}>
                <Button className="bg-white text-[var(--navy)] hover:bg-white/90">{care.name}</Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="outline" className="border-white text-white hover:bg-white/10">
                  Citizen dashboard
                </Button>
              </Link>
            </div>
          </div>
        </section>
      ) : variant === "minimal" ? (
        <section className="border-b border-[var(--border)] bg-[var(--surface)]">
          <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              {country.name}
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-[var(--foreground)] md:text-5xl">
              {country.tagline}
            </h1>
            <p className="mt-4 max-w-2xl text-[var(--muted-foreground)]">
              {country.nationalFocus ||
                `Practical AI assistance across ${DEPARTMENTS.length} government departments.`}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/departments">
                <Button>Explore services</Button>
              </Link>
              <Link href="/auth/signin">
                <Button variant="secondary">Sign in</Button>
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <section className="hero-panel text-white">
          <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 md:pb-20 md:pt-20">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/80">
              {country.officialName}
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-balance md:text-5xl">
              {country.name}
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-white/90 md:text-xl">{country.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/departments">
                <Button className="bg-white text-[var(--navy)] hover:bg-white/90">
                  Browse departments
                </Button>
              </Link>
              <Link href={`/departments/${care.slug}`}>
                <Button variant="outline" className="border-white text-white hover:bg-white/10">
                  {care.name}
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-14">
        <section className="-mt-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-lg md:p-8">
          <h2 className="text-lg font-semibold">Find a government service</h2>
          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            Search across {DEPARTMENTS.length} departments configured for {country.name}.
          </p>
          <div className="mt-5">
            <SearchServices />
          </div>
        </section>

        {(country.governmentForm || country.executive) && (
          <section>
            <h2 className="text-2xl font-semibold">Present government</h2>
            {country.governmentForm && (
              <p className="mt-3 max-w-3xl text-[var(--muted-foreground)]">{country.governmentForm}</p>
            )}
            {country.executive && (
              <p className="mt-2 max-w-3xl text-sm text-[var(--muted-foreground)]">{country.executive}</p>
            )}
          </section>
        )}

        <section>
          <h2 className="text-2xl font-semibold">National snapshot</h2>
          <div className="mt-6">
            <StatsStrip />
          </div>
        </section>

        <section>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold">Featured departments</h2>
              <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                AI-assisted guidance for everyday citizen services.
              </p>
            </div>
            <Link
              href="/departments"
              className="hidden items-center gap-1 text-sm font-medium text-[var(--accent)] sm:inline-flex"
            >
              View all
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((dept) => (
              <DepartmentCard key={dept.slug} department={dept} />
            ))}
          </div>
        </section>

        <section className="grid gap-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:grid-cols-2 md:p-8">
          <div>
            <div className="flex items-center gap-2 text-[var(--accent)]">
              <Sparkles className="h-5 w-5" />
              <h2 className="text-xl font-semibold">Local service area</h2>
            </div>
            <p className="mt-2 text-sm text-[var(--muted-foreground)]">
              Select your {country.geo.levels.join(" → ")} so AI answers and office routing match your
              locality.
            </p>
            <div className="mt-6">
              <LocationPicker />
            </div>
          </div>
          <div className="flex flex-col justify-center rounded-xl bg-[var(--muted)]/60 p-6">
            <h3 className="font-semibold">Citizen dashboard</h3>
            <p className="mt-2 text-sm text-[var(--muted-foreground)]">
              Track applications, documents, AI conversations, and notifications in one place.
            </p>
            <Link href="/dashboard" className="mt-4 inline-flex">
              <Button variant="secondary">Open dashboard</Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
