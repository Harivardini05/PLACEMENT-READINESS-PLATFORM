import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Link } from "react-router-dom";
import { CheckSquare, Square, AlertTriangle, CheckCircle, RotateCcw } from "lucide-react";

const TEST_ITEMS = [
  {
    id: "jd-validation",
    label: "JD required validation works",
    hint: "Go to /dashboard/analyze, leave JD empty, try to submit"
  },
  {
    id: "short-jd-warning",
    label: "Short JD warning shows for <200 chars",
    hint: "Enter <200 characters in JD field, warning should appear"
  },
  {
    id: "skills-extraction",
    label: "Skills extraction groups correctly",
    hint: "Analyze a JD with technical skills, check categories in results"
  },
  {
    id: "round-mapping",
    label: "Round mapping changes based on company + skills",
    hint: "Test with different company sizes (Startup vs Enterprise)"
  },
  {
    id: "score-calculation",
    label: "Score calculation is deterministic",
    hint: "Analyze same JD twice, baseScore should be identical"
  },
  {
    id: "skill-toggles",
    label: "Skill toggles update score live",
    hint: "Click skill tags in results, watch score change immediately"
  },
  {
    id: "persistence",
    label: "Changes persist after refresh",
    hint: "Toggle skills, refresh page, selections should remain"
  },
  {
    id: "history-functionality",
    label: "History saves and loads correctly",
    hint: "Create analysis, check /dashboard/history, open entry"
  },
  {
    id: "export-buttons",
    label: "Export buttons copy correct content",
    hint: "Test each export button, verify clipboard content"
  },
  {
    id: "no-console-errors",
    label: "No console errors on core pages",
    hint: "Open browser console, navigate all pages, check for errors"
  }
];

const TEST_CHECKLIST_KEY = "prp_test_checklist";

function loadChecklist() {
  try {
    const stored = localStorage.getItem(TEST_CHECKLIST_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function saveChecklist(checklist) {
  try {
    localStorage.setItem(TEST_CHECKLIST_KEY, JSON.stringify(checklist));
    return true;
  } catch {
    return false;
  }
}

export default function TestChecklist() {
  const [checklist, setChecklist] = useState({});

  useEffect(() => {
    setChecklist(loadChecklist());
  }, []);

  const toggleCheck = (id) => {
    const newChecklist = {
      ...checklist,
      [id]: !checklist[id]
    };
    setChecklist(newChecklist);
    saveChecklist(newChecklist);
  };

  const resetChecklist = () => {
    const emptyChecklist = {};
    setChecklist(emptyChecklist);
    saveChecklist(emptyChecklist);
  };

  const passedCount = Object.values(checklist).filter(Boolean).length;
  const totalCount = TEST_ITEMS.length;
  const allPassed = passedCount === totalCount;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-1">Test Checklist</h2>
        <p className="text-gray-600">
          Verify all functionality before shipping the platform.
        </p>
      </div>

      <Card className={allPassed ? "bg-green-50 border-green-200" : "bg-amber-50 border-amber-200"}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {allPassed ? (
              <CheckCircle className="w-5 h-5 text-green-600" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            )}
            Test Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-semibold text-gray-900">
                Tests Passed: {passedCount} / {totalCount}
              </p>
              {!allPassed && (
                <p className="text-sm text-amber-700 mt-1">
                  Fix issues before shipping.
                </p>
              )}
              {allPassed && (
                <p className="text-sm text-green-700 mt-1">
                  All tests passed! Ready to ship.
                </p>
              )}
            </div>
            <button
              onClick={resetChecklist}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reset checklist
            </button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckSquare className="w-5 h-5" />
            Test Items
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {TEST_ITEMS.map((item) => {
              const isChecked = checklist[item.id] || false;
              return (
                <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => toggleCheck(item.id)}
                      className="mt-1 flex-shrink-0"
                    >
                      {isChecked ? (
                        <CheckSquare className="w-5 h-5 text-green-600" />
                      ) : (
                        <Square className="w-5 h-5 text-gray-400" />
                      )}
                    </button>
                    <div className="flex-1">
                      <label
                        htmlFor={item.id}
                        className={`font-medium cursor-pointer ${
                          isChecked ? "text-green-700" : "text-gray-900"
                        }`}
                      >
                        {item.label}
                      </label>
                      <p className="text-sm text-gray-600 mt-1">
                        <span className="font-medium">How to test:</span> {item.hint}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between items-center">
        <Link
          to="/dashboard"
          className="text-primary font-medium hover:underline"
        >
          ← Back to Dashboard
        </Link>
        {allPassed ? (
          <Link
            to="/prp/08-ship"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium text-white bg-green-600 hover:bg-green-700 transition-colors"
          >
            Proceed to Ship →
          </Link>
        ) : (
          <div className="text-gray-500 text-sm">
            Complete all tests to unlock shipping
          </div>
        )}
      </div>
    </div>
  );
}
