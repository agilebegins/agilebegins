import "server-only";

import aisheInstitutions from "aishe-institutions-list/data/institutions.json";
import { customColleges } from "@/data/custom-colleges";

interface AisheInstitution {
  aishe_code: string;
  name: string;
  state: string;
  district?: string;
}

export interface CollegeRecord {
  aisheCode: string;
  name: string;
  city: string;
  district: string;
  state: string;
  aliases: string;
}

export interface CollegeSearchResult extends CollegeRecord {
  isVerifiedCollege: true;
}

interface SearchableCollege extends CollegeRecord {
  searchFields: readonly string[];
}

const sourceInstitutions = aisheInstitutions as AisheInstitution[];
const customCodes = new Set(customColleges.map((college) => college.aisheCode));

function normalize(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function toSearchableCollege(college: CollegeRecord): SearchableCollege {
  return {
    ...college,
    searchFields: [
      college.aisheCode,
      college.name,
      college.city,
      college.district,
      college.state,
      college.aliases,
    ]
      .map(normalize)
      .filter(Boolean),
  };
}

function toSearchResult(college: SearchableCollege): CollegeSearchResult {
  return {
    aisheCode: college.aisheCode,
    name: college.name,
    city: college.city,
    district: college.district,
    state: college.state,
    aliases: college.aliases,
    isVerifiedCollege: true,
  };
}

const searchableColleges: readonly SearchableCollege[] = [
  ...customColleges.map(toSearchableCollege),
  ...sourceInstitutions
    .filter((institution) => !customCodes.has(institution.aishe_code))
    .map((institution) =>
      toSearchableCollege({
        aisheCode: institution.aishe_code,
        name: institution.name,
        city: "",
        district: institution.district ?? "",
        state: institution.state,
        aliases: "",
      })
    ),
];

const MAX_RESULTS = 50;

export function searchColleges(query: string): CollegeSearchResult[] {
  const normalizedQuery = normalize(query);
  if (normalizedQuery.length < 2) return [];

  const startsWithMatches: SearchableCollege[] = [];
  const partialMatches: SearchableCollege[] = [];

  for (const college of searchableColleges) {
    if (college.searchFields.some((field) => field.startsWith(normalizedQuery))) {
      if (startsWithMatches.length < MAX_RESULTS) {
        startsWithMatches.push(college);
      }
    } else if (
      partialMatches.length < MAX_RESULTS &&
      college.searchFields.some((field) => field.includes(normalizedQuery))
    ) {
      partialMatches.push(college);
    }
  }

  return [...startsWithMatches, ...partialMatches]
    .slice(0, MAX_RESULTS)
    .map(toSearchResult);
}

export function findVerifiedCollege(
  aisheCode: string,
  collegeName: string
): CollegeSearchResult | undefined {
  const normalizedName = normalize(collegeName);
  const college = searchableColleges.find(
    (record) =>
      record.aisheCode === aisheCode && normalize(record.name) === normalizedName
  );
  return college ? toSearchResult(college) : undefined;
}
