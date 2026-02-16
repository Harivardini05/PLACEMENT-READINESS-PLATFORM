import { describe, it, expect } from "vitest";
import { extractSkills, countCategories } from "./skills.js";

describe("extractSkills", () => {
  it("detects React, Node.js, SQL from JD text and shows as tags", () => {
    const jd = "We need React, Node.js and SQL for this role.";
    const { byCategory, all } = extractSkills(jd);
    expect(all.some((s) => /react/i.test(s))).toBe(true);
    expect(all.some((s) => /node/i.test(s))).toBe(true);
    expect(all.some((s) => /sql/i.test(s))).toBe(true);
  });

  it("groups extracted skills by category (Web, Data, etc.)", () => {
    const jd = "Experience with React, Node.js, SQL and PostgreSQL required.";
    const { byCategory } = extractSkills(jd);
    expect(byCategory["Web"]).toBeDefined();
    expect(byCategory["Web"]).toContain("React");
    expect(byCategory["Web"]).toContain("Node.js");
    expect(byCategory["Data"]).toBeDefined();
    expect(byCategory["Data"]).toContain("SQL");
  });
});

describe("countCategories", () => {
  it("returns 0 for empty JD", () => {
    expect(countCategories(extractSkills(""))).toBe(0);
  });
  it("returns correct count for React, Node, SQL (Web + Data = 2)", () => {
    const ext = extractSkills("React Node.js SQL");
    expect(countCategories(ext)).toBe(2);
  });
});
