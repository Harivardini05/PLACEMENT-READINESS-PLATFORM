/**
 * Skill extraction from JD text (case-insensitive keyword match).
 * Categories and keywords as specified. No external APIs.
 */

export const SKILL_CATEGORIES = {
  coreCS: {
    label: "Core CS",
    keywords: ["DSA", "OOP", "DBMS", "OS", "Networks", "Data Structures", "Algorithms", "Operating System", "Computer Networks"],
  },
  languages: {
    label: "Languages",
    keywords: ["Java", "Python", "JavaScript", "TypeScript", "C++", "C#", "C", "Go", "Kotlin", "Swift", "Rust"],
  },
  web: {
    label: "Web",
    keywords: ["React", "Next.js", "Node.js", "Express", "REST", "GraphQL", "Angular", "Vue", "HTML", "CSS"],
  },
  data: {
    label: "Data",
    keywords: ["SQL", "MongoDB", "PostgreSQL", "MySQL", "Redis", "NoSQL", "Database"],
  },
  cloudDevOps: {
    label: "Cloud/DevOps",
    keywords: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "CI/CD", "Linux", "DevOps", "Terraform", "Jenkins"],
  },
  testing: {
    label: "Testing",
    keywords: ["Selenium", "Cypress", "Playwright", "JUnit", "PyTest", "Jest", "Testing", "Unit testing"],
  },
};

const CATEGORY_KEYS = Object.keys(SKILL_CATEGORIES);

/**
 * @param {string} jdText - Raw JD text
 * @returns {{ byCategory: Record<string, string[]>, all: string[], isGeneralFresher: boolean }}
 */
export function extractSkills(jdText) {
  if (!jdText || typeof jdText !== "string") {
    return { byCategory: {}, all: [], isGeneralFresher: true };
  }

  const normalized = jdText.trim();
  const lower = normalized.toLowerCase();
  const byCategory = {};
  const allSet = new Set();

  for (const key of CATEGORY_KEYS) {
    const { label, keywords } = SKILL_CATEGORIES[key];
    const found = [];
    for (const kw of keywords) {
      const pattern = new RegExp(`\\b${escapeRegExp(kw)}\\b`, "gi");
      if (pattern.test(lower)) {
        const canonical = capitalizeMatch(kw);
        if (canonical === "C" && (allSet.has("C++") || allSet.has("C#"))) continue;
        if (!allSet.has(canonical)) found.push(canonical);
        allSet.add(canonical);
      }
    }
    if (found.length) byCategory[label] = [...new Set(found)];
  }

  const all = Array.from(allSet);
  const isGeneralFresher = all.length === 0;

  if (isGeneralFresher) {
    byCategory["General"] = ["General fresher stack"];
  }

  return { byCategory, all, isGeneralFresher };
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function capitalizeMatch(kw) {
  const special = {
    "c": "C", "c++": "C++", "c#": "C#",
    "sql": "SQL", "dsa": "DSA", "oop": "OOP", "dbms": "DBMS", "os": "OS",
    "rest": "REST", "aws": "AWS", "gcp": "GCP", "ci/cd": "CI/CD",
  };
  const k = kw.toLowerCase();
  return special[k] ?? kw.charAt(0).toUpperCase() + kw.slice(1).toLowerCase();
}

/**
 * @param {{ byCategory: Record<string, string[]>, isGeneralFresher: boolean }} extracted
 * @returns {number} Number of categories present (max 6 for +30)
 */
export function countCategories(extracted) {
  if (!extracted || extracted.isGeneralFresher) return 0;
  return Object.keys(extracted.byCategory).filter(
    (c) => c !== "General" && (extracted.byCategory[c]?.length ?? 0) > 0
  ).length;
}
