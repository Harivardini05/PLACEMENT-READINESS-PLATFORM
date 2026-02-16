/**
 * Persist analysis history in localStorage. No external APIs.
 */

const STORAGE_KEY = "placement_jd_history";

// Standard entry schema validator
function validateEntry(entry) {
  const now = new Date().toISOString();
  
  return {
    id: entry.id || `jd_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
    createdAt: entry.createdAt || now,
    updatedAt: entry.updatedAt || now,
    company: (entry.company || "").toString().trim(),
    role: (entry.role || "").toString().trim(),
    jdText: (entry.jdText || "").toString().trim(),
    extractedSkills: {
      coreCS: Array.isArray(entry.extractedSkills?.coreCS) ? entry.extractedSkills.coreCS : [],
      languages: Array.isArray(entry.extractedSkills?.languages) ? entry.extractedSkills.languages : [],
      web: Array.isArray(entry.extractedSkills?.web) ? entry.extractedSkills.web : [],
      data: Array.isArray(entry.extractedSkills?.data) ? entry.extractedSkills.data : [],
      cloud: Array.isArray(entry.extractedSkills?.cloud) ? entry.extractedSkills.cloud : [],
      testing: Array.isArray(entry.extractedSkills?.testing) ? entry.extractedSkills.testing : [],
      other: Array.isArray(entry.extractedSkills?.other) ? entry.extractedSkills.other : [],
      // Legacy support for byCategory
      ...(entry.extractedSkills?.byCategory ? { byCategory: entry.extractedSkills.byCategory } : {})
    },
    roundMapping: Array.isArray(entry.roundMapping) ? entry.roundMapping : [],
    checklist: Array.isArray(entry.checklist) ? entry.checklist : [],
    plan7Days: Array.isArray(entry.plan7Days) ? entry.plan7Days : (Array.isArray(entry.plan) ? entry.plan : []),
    questions: Array.isArray(entry.questions) ? entry.questions : [],
    baseScore: typeof entry.baseScore === "number" ? entry.baseScore : (typeof entry.readinessScore === "number" ? entry.readinessScore : 0),
    skillConfidenceMap: typeof entry.skillConfidenceMap === "object" && entry.skillConfidenceMap !== null ? entry.skillConfidenceMap : {},
    finalScore: typeof entry.finalScore === "number" ? entry.finalScore : entry.baseScore || 0,
    // Legacy support
    ...(entry.readinessScore !== undefined ? { readinessScore: entry.readinessScore } : {}),
    ...(entry.plan !== undefined ? { plan: entry.plan } : {}),
    ...(entry.companyIntel !== undefined ? { companyIntel: entry.companyIntel } : {})
  };
}

function loadRaw() {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    if (!s) return [];
    
    const parsed = JSON.parse(s);
    if (!Array.isArray(parsed)) return [];
    
    // Filter and validate entries
    return parsed.filter(entry => {
      try {
        return validateEntry(entry);
      } catch (error) {
        console.warn('Skipping corrupted entry:', error);
        return false;
      }
    }).map(entry => validateEntry(entry));
  } catch (error) {
    console.warn('Failed to load history:', error);
    return [];
  }
}

function saveRaw(entries) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    return true;
  } catch {
    return false;
  }
}

/**
 * @param {object} entry - Raw entry data
 * @returns {{ id: string, createdAt: string, updatedAt: string, ... }}
 */
export function saveEntry(entry) {
  const validatedEntry = validateEntry(entry);
  const entries = loadRaw();
  entries.unshift(validatedEntry);
  saveRaw(entries);
  return validatedEntry;
}

/**
 * @returns {Array<{ id, createdAt, company, role, finalScore }>}
 */
export function listHistory() {
  return loadRaw().map(({ id, createdAt, company, role, finalScore, readinessScore }) => ({
    id,
    createdAt,
    company: company || "",
    role: role || "",
    finalScore: finalScore || readinessScore || 0,
  }));
}

/**
 * @param {string} id
 * @returns {object | null}
 */
export function getEntryById(id) {
  const entries = loadRaw();
  return entries.find((e) => e.id === id) ?? null;
}

/**
 * Latest entry (most recent by createdAt).
 */
export function getLatestEntry() {
  const entries = loadRaw();
  return entries.length ? entries[0] : null;
}

/**
 * Update an existing entry by ID.
 * @param {object} updatedEntry - The entry with updated fields
 * @returns {boolean} - true if successful, false otherwise
 */
export function updateEntry(updatedEntry) {
  const entries = loadRaw();
  const index = entries.findIndex(e => e.id === updatedEntry.id);
  if (index === -1) return false;
  
  const validatedEntry = validateEntry({ ...entries[index], ...updatedEntry, updatedAt: new Date().toISOString() });
  entries[index] = validatedEntry;
  return saveRaw(entries);
}

/**
 * Check if localStorage has corrupted entries and show warning
 * @returns {boolean} - true if there were corrupted entries
 */
export function hasCorruptedEntries() {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    if (!s) return false;
    
    const parsed = JSON.parse(s);
    if (!Array.isArray(parsed)) return true;
    
    const validCount = parsed.filter(entry => {
      try {
        validateEntry(entry);
        return true;
      } catch {
        return false;
      }
    }).length;
    
    return validCount < parsed.length;
  } catch {
    return true;
  }
}
