/**
 * Generate checklist, 7-day plan, interview questions, and readiness score.
 * Template-based, adapted to extracted skills. No external APIs.
 */

import { extractSkills, countCategories } from "./skills";

const ROUNDS = [
  { id: "r1", title: "Round 1: Aptitude / Basics" },
  { id: "r2", title: "Round 2: DSA + Core CS" },
  { id: "r3", title: "Round 3: Tech interview (projects + stack)" },
  { id: "r4", title: "Round 4: Managerial / HR" },
];

function round1Items(extracted) {
  const base = [
    "Revise quantitative aptitude: percentages, ratios, time-speed-distance.",
    "Practice logical reasoning and pattern-based questions.",
    "Review basic English grammar and comprehension.",
    "Time yourself on sample aptitude tests.",
  ];
  if (extracted.byCategory["Core CS"]?.length) {
    base.push("Brush up CS fundamentals: OS, DBMS, Networks basics.");
  }
  if (extracted.byCategory["Languages"]?.length) {
    base.push("Review syntax and basics of mentioned programming languages.");
  }
  base.push("Prepare short self-introduction and career summary.");
  return base.slice(0, 8);
}

function round2Items(extracted) {
  const base = [
    "Revise arrays, strings, hash maps, and two-pointer techniques.",
    "Practice 5–10 medium DSA problems on arrays and trees.",
    "Review time/space complexity for common patterns.",
  ];
  if (extracted.byCategory["Core CS"]?.length) {
    base.push("Prepare OOP concepts: encapsulation, inheritance, polymorphism.");
    base.push("Revise DBMS: normalization, indexes, basic queries.");
    base.push("Review OS: processes, threads, scheduling, memory.");
  }
  base.push("Practice explaining your approach aloud while coding.");
  base.push("Revise recursion and backtracking basics.");
  return base.slice(0, 8);
}

function round3Items(extracted) {
  const base = [
    "Document 2–3 projects with problem, solution, tech stack, your role.",
    "Prepare STAR stories for project challenges and learnings.",
  ];
  const web = extracted.byCategory["Web"];
  const data = extracted.byCategory["Data"];
  const cloud = extracted.byCategory["Cloud/DevOps"];
  const testing = extracted.byCategory["Testing"];
  if (web?.length) {
    base.push("Revise core concepts of: " + (web.slice(0, 3).join(", ") || "frontend/backend") + ".");
    base.push("Prepare to explain one full-stack flow (request to response).");
  }
  if (data?.length) {
    base.push("Prepare to write and explain 2–3 sample SQL queries.");
  }
  if (cloud?.length) {
    base.push("Revise basics of: " + (cloud.slice(0, 2).join(", ") || "cloud") + ".");
  }
  if (testing?.length) {
    base.push("Prepare to explain testing approach for one project.");
  }
  base.push("Align resume bullet points with JD keywords.");
  return base.slice(0, 8);
}

function round4Items() {
  return [
    "Prepare 'Tell me about yourself' (2 min version).",
    "List 3 strengths and 3 weaknesses with examples.",
    "Prepare 'Why this company?' and 'Why this role?'.",
    "Think of 2–3 questions to ask the interviewer.",
    "Practice behavioral questions: conflict, failure, teamwork.",
    "Review your resume dates and facts for consistency.",
  ].slice(0, 8);
}

function buildChecklist(extracted) {
  return ROUNDS.map((round) => {
    let items = [];
    if (round.id === "r1") items = round1Items(extracted);
    else if (round.id === "r2") items = round2Items(extracted);
    else if (round.id === "r3") items = round3Items(extracted);
    else if (round.id === "r4") items = round4Items(extracted);
    return { ...round, items };
  });
}

const DAY_PLAN_TEMPLATE = [
  { day: 1, title: "Basics + Core CS", focus: "Aptitude, CS fundamentals, language basics." },
  { day: 2, title: "Core CS continued", focus: "OS, DBMS, Networks revision and short notes." },
  { day: 3, title: "DSA + Coding", focus: "Arrays, strings, hashing; 3–5 problems." },
  { day: 4, title: "DSA + Coding continued", focus: "Trees, recursion; 3–5 problems." },
  { day: 5, title: "Project + Resume", focus: "Align projects with JD; update resume bullets." },
  { day: 6, title: "Mock interview Q&A", focus: "Practice answering tech and behavioral questions." },
  { day: 7, title: "Revision + Weak areas", focus: "Revise weak topics; light mock." },
];

function build7DayPlan(extracted) {
  const plan = DAY_PLAN_TEMPLATE.map((d) => ({ ...d }));

  if (extracted.byCategory["Web"]?.length) {
    const web = extracted.byCategory["Web"].slice(0, 2).join(", ");
    plan[4].focus += ` Frontend/backend (${web}) revision.`;
  }
  if (extracted.byCategory["Data"]?.length) {
    plan[1].focus += " SQL and DB concepts.";
    plan[4].focus += " Resume: highlight DB/SQL experience.";
  }
  if (extracted.byCategory["Cloud/DevOps"]?.length) {
    plan[2].focus += " Review cloud/DevOps basics if time.";
  }
  const hasDSA = extracted.byCategory["Core CS"]?.some((skill) => new RegExp("DSA|Algorithms|Data Structures", "i").test(skill));
  if (extracted.byCategory["DSA"] || hasDSA) {
    plan[3].focus += " Focus on patterns from JD (e.g. graphs if mentioned).";
  }

  return plan;
}

function buildQuestions(extracted) {
  const out = [];
  const added = new Set();

  function addQuestion(question) {
    const key = question.slice(0, 50);
    if (!added.has(key)) {
      added.add(key);
      out.push(question);
    }
  }

  if (extracted.byCategory["Data"]?.length || extracted.byCategory["Core CS"]?.some((skill) => new RegExp("DBMS|SQL|Database", "i").test(skill))) {
    addQuestion("Explain indexing in databases and when it helps performance.");
  }
  if (extracted.byCategory["Web"]?.some((skill) => new RegExp("React", "i").test(skill))) {
    addQuestion("Explain state management options in React (useState, Context, Redux).");
  }
  if (extracted.byCategory["Core CS"]?.length || extracted.all.some((skill) => new RegExp("DSA|Algorithms|Data Structures", "i").test(skill))) {
    addQuestion("How would you optimize search in sorted data? Discuss approach and complexity.");
  }
  if (extracted.byCategory["Core CS"]?.length) {
    addQuestion("Describe process versus thread. When would you use multithreading?");
    addQuestion("What is normalization? Explain with a simple example.");
  }
  if (extracted.byCategory["Web"]?.length) {
    addQuestion("Describe the lifecycle of an HTTP request from browser to server and back.");
    addQuestion("What is the difference between REST and GraphQL? When would you choose one?");
  }
  if (extracted.byCategory["Languages"]?.length) {
    addQuestion("Explain pass-by-value versus pass-by-reference in your primary language.");
  }
  if (extracted.byCategory["Data"]?.length) {
    addQuestion("When would you choose SQL versus NoSQL for a project?");
  }
  if (extracted.byCategory["Testing"]?.length) {
    addQuestion("How do you approach unit testing for a new feature?");
  }

  addQuestion("Tell me about a time you faced a tight deadline. How did you handle it?");
  addQuestion("Where do you see yourself in 3 years? How does this role fit?");

  return out.slice(0, 10);
}

/**
 * Readiness score: start 35, +5 per category (max 30), +10 company, +10 role, +10 JD length > 800. Cap 100.
 */
function computeReadinessScore(extracted, company, role, jdText) {
  let score = 35;
  const catCount = Math.min(countCategories(extracted), 6);
  score += catCount * 5;
  if (company?.trim()) score += 10;
  if (role?.trim()) score += 10;
  if (typeof jdText === "string" && jdText.trim().length > 800) score += 10;
  return Math.min(100, Math.max(0, score));
}

/**
 * Full analysis from raw form inputs.
 * @param {{ company: string, role: string, jdText: string }}
 * @returns {{ extractedSkills, checklist, plan, questions, readinessScore }}
 */
export function runAnalysis({ company = "", role = "", jdText = "" }) {
  let extractedSkills = extractSkills(jdText);
  
  // Handle empty skills detection
  if (!extractedSkills.byCategory || Object.keys(extractedSkills.byCategory).length === 0 || 
      Object.values(extractedSkills.byCategory).every(arr => arr.length === 0)) {
    extractedSkills = {
      byCategory: {
        "Other": ["Communication", "Problem solving", "Basic coding", "Projects"]
      },
      all: ["Communication", "Problem solving", "Basic coding", "Projects"]
    };
  }
  
  const checklist = buildChecklist(extractedSkills);
  const plan = build7DayPlan(extractedSkills);
  const questions = buildQuestions(extractedSkills);
  const readinessScore = computeReadinessScore(extractedSkills, company, role, jdText);

  return {
    extractedSkills,
    checklist,
    plan,
    questions,
    readinessScore,
  };
}
