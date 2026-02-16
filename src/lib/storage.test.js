import { describe, it, expect, beforeEach } from "vitest";
import { saveEntry, listHistory, getEntryById } from "./storage";

const mockEntry = {
  company: "TechCorp",
  role: "SDE",
  jdText: "React, Node.js, SQL",
  extractedSkills: { byCategory: { Web: ["React", "Node.js"], Data: ["SQL"] }, all: ["React", "Node.js", "SQL"], isGeneralFresher: false },
  checklist: [{ id: "r1", title: "Round 1", items: ["Item 1"] }],
  plan: [{ day: 1, title: "Day 1", focus: "Basics" }],
  questions: ["Q1?", "Q2?"],
  readinessScore: 70,
};

describe("storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("saveEntry stores entry with id and createdAt", () => {
    const record = saveEntry(mockEntry);
    expect(record.id).toBeDefined();
    expect(record.createdAt).toBeDefined();
    expect(record.company).toBe("TechCorp");
    expect(record.readinessScore).toBe(70);
  });

  it("listHistory returns entries with date, company, role, score", () => {
    saveEntry(mockEntry);
    const list = listHistory();
    expect(list).toHaveLength(1);
    expect(list[0].createdAt).toBeDefined();
    expect(list[0].company).toBe("TechCorp");
    expect(list[0].role).toBe("SDE");
    expect(list[0].readinessScore).toBe(70);
    expect(list[0].id).toBeDefined();
  });

  it("getEntryById loads full saved analysis", () => {
    const record = saveEntry(mockEntry);
    const loaded = getEntryById(record.id);
    expect(loaded).not.toBeNull();
    expect(loaded.company).toBe(mockEntry.company);
    expect(loaded.extractedSkills).toEqual(mockEntry.extractedSkills);
    expect(loaded.checklist).toEqual(mockEntry.checklist);
    expect(loaded.plan).toEqual(mockEntry.plan);
    expect(loaded.questions).toEqual(mockEntry.questions);
    expect(loaded.readinessScore).toBe(mockEntry.readinessScore);
  });
});
