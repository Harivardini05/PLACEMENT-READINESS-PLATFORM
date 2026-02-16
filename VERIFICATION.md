# JD Analysis Verification Checklist

Use this to verify the Placement Readiness Platform analysis flow.

---

## 1. React, Node.js, SQL detected and shown as tags

**How to verify:**  
Go to **Dashboard → Analyze**. Paste this in the JD field:

```
We are looking for a developer with React, Node.js and SQL experience.
```

Click **Analyze**. On the **Results** page, under **Key skills extracted** you should see:

- **Web:** tags for **React** and **Node.js**
- **Data:** tag for **SQL**

**Code:** `src/lib/skills.js` – keywords "React", "Node.js" in Web, "SQL" in Data. Results page renders `extractedSkills.byCategory` as tags per category.

---

## 2. Extracted skills grouped by category (Languages, Web, Data, etc.)

**How to verify:**  
Same as above. The Results page shows each category as a heading with its tags below (e.g. "Web", "Data"). No category = "General fresher stack".

**Code:** `src/pages/Results.jsx` – `Object.entries(byCategory).map(([cat, skills]) => ...)`.

---

## 3. 4-round preparation checklist generated

**How to verify:**  
After any analysis, on **Results** scroll to **Round-wise preparation checklist**. You should see exactly 4 rounds:

- Round 1: Aptitude / Basics  
- Round 2: DSA + Core CS  
- Round 3: Tech interview (projects + stack)  
- Round 4: Managerial / HR  

Each round has 5–8 bullet items.

**Code:** `src/lib/analysis.js` – `buildChecklist()` returns 4 rounds; `src/pages/Results.jsx` renders `checklist.map(round => ...)`.

---

## 4. 7-day preparation plan generated from detected skills

**How to verify:**  
On **Results**, find **7-day plan**. You should see Day 1–Day 7, each with a title and focus. If the JD had Web (e.g. React), Day 5 should mention frontend/backend or React. If it had Data (e.g. SQL), Day 2 and Day 5 should mention SQL/DB.

**Code:** `src/lib/analysis.js` – `build7DayPlan(extracted)`; `src/pages/Results.jsx` renders `plan.map(d => ...)`.

---

## 5. 10 likely interview questions generated from detected skills

**How to verify:**  
On **Results**, find **Likely interview questions**. There should be exactly 10 numbered questions. With React in the JD you should see a React-related question (e.g. state management). With SQL, an indexing/SQL question.

**Code:** `src/lib/analysis.js` – `buildQuestions(extracted)` returns up to 10; Results renders `questions.map(...)`.

---

## 6. Readiness score (0–100) calculated and displayed

**How to verify:**  
On **Results**, the **Readiness score** card shows a circular gauge and a number (e.g. 72/100). Score is between 0 and 100. With company + role + JD with React/Node/SQL you should see a score above the base (e.g. 35 + category bonus + company + role).

**Code:** `src/lib/analysis.js` – `computeReadinessScore()`; `src/pages/Results.jsx` – `ReadinessCircle` and `entry.readinessScore`.

---

## 7. After analyzing, entry appears in History (date, company, role, score)

**How to verify:**  
After running **Analyze** once, go to **Dashboard → History**. You should see one row with:

- **Date** (e.g. "Feb 14, 2026")
- **Company** and **Role** (if you filled them)
- **Score** (e.g. "70/100")

**Code:** `src/lib/storage.js` – `saveEntry()` on Analyze; `listHistory()` returns `{ id, createdAt, company, role, readinessScore }`. `src/pages/History.jsx` shows these and uses `formatDate(e.createdAt)`.

---

## 8. Clicking a history entry loads the full saved analysis

**How to verify:**  
From **History**, click one row. The app navigates to **Results** with `?id=...`. The Results page should show the **same** content as when you first saw that analysis: same skills tags, same 4-round checklist, same 7-day plan, same 10 questions, same readiness score.

**Code:** `src/pages/History.jsx` – `Link to={/dashboard/results?id=${e.id}}`. `src/pages/Results.jsx` – `getEntryById(id)` returns full entry (including `extractedSkills`, `checklist`, `plan`, `questions`, `readinessScore`); that entry is rendered in full.

---

## 9. Persistence after refresh

**How to verify:**  
After analyzing at least once, **refresh the page** (F5). Go to **History** again. The same entries should still be there. Click one and confirm Results still loads.

**Code:** `src/lib/storage.js` uses `localStorage` key `placement_jd_history`. No server; all client-side.

---

## Automated verification (run automatically)

From the project root run:

```bash
cd placement-app
npm run verify
```

or

```bash
npm run test
```

This runs all 11 Vitest tests for:

- **skills.test.js** – React/Node.js/SQL detected; skills grouped by category.
- **analysis.test.js** – 4-round checklist, 7-day plan, 10 questions, readiness score 0–100.
- **storage.test.js** – save entry, list history (date, company, role, score), get by id returns full analysis.
