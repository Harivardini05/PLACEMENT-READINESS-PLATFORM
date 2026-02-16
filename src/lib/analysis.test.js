import { describe, it, expect } from "vitest";
import { runAnalysis } from "./analysis.js";

describe("runAnalysis", () => {
  const jdWithReactNodeSql = "We need React, Node.js and SQL. Full stack role.";

  it("generates 4-round preparation checklist", () => {
    const result = runAnalysis({ company: "X", role: "SDE", jdText: jdWithReactNodeSql });
    expect(result.checklist).toHaveLength(4);
    expect(result.checklist[0].title).toMatch(/Round 1|Aptitude/);
    expect(result.checklist[1].title).toMatch(/Round 2|DSA/);
    expect(result.checklist[2].title).toMatch(/Round 3|Tech/);
    expect(result.checklist[3].title).toMatch(/Round 4|Managerial|HR/);
    result.checklist.forEach((round) => {
      expect(round.items).toBeDefined();
      expect(round.items.length).toBeGreaterThanOrEqual(5);
      expect(round.items.length).toBeLessThanOrEqual(8);
    });
  });

  it("generates 7-day preparation plan based on detected skills", () => {
    const result = runAnalysis({ jdText: jdWithReactNodeSql });
    expect(result.plan).toHaveLength(7);
    expect(result.plan[0].day).toBe(1);
    expect(result.plan[6].day).toBe(7);
    expect(result.plan[4].title).toMatch(/Project|Resume/);
  });

  it("generates up to 10 likely interview questions based on detected skills", () => {
    const result = runAnalysis({ jdText: jdWithReactNodeSql });
    expect(result.questions.length).toBeGreaterThanOrEqual(1);
    expect(result.questions.length).toBeLessThanOrEqual(10);
  });

  it("calculates readiness score 0-100", () => {
    const result = runAnalysis({
      company: "TechCorp",
      role: "SDE 1",
      jdText: jdWithReactNodeSql,
    });
    expect(typeof result.readinessScore).toBe("number");
    expect(result.readinessScore).toBeGreaterThanOrEqual(0);
    expect(result.readinessScore).toBeLessThanOrEqual(100);
  });
});
