import countryJson from "../../country.json";

export type GeoDistrict = {
  name: string;
  areas: string[];
};

export type GeoRegion = {
  name: string;
  districts: GeoDistrict[];
};

export type CountryConfig = {
  name: string;
  slug: string;
  iso2: string;
  accent: string;
  capital: string;
  officialName: string;
  tagline: string;
  population: string;
  departmentsOnline: number;
  languages: string[];
  heroVariant?: "classic" | "split" | "banner" | "minimal";
  valueProps?: string[];
  priorityServices?: string[];
  nationalFocus?: string;
  governmentForm?: string;
  executive?: string;
  repoDescription?: string;
  sources?: string[];
  geo: {
    levels: string[];
    regions: GeoRegion[];
  };
};

const country = countryJson as CountryConfig;

export function getCountry(): CountryConfig {
  return country;
}

export function getCountryName(): string {
  return country.name;
}

export function getAccentColor(): string {
  return country.accent;
}

export function getHeroVariant(): NonNullable<CountryConfig["heroVariant"]> {
  return country.heroVariant ?? "classic";
}
