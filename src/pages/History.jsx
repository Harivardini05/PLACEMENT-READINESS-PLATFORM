import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { listHistory, hasCorruptedEntries } from "../lib/storage";
import { History as HistoryIcon, ChevronRight, AlertTriangle } from "lucide-react";

function formatDate(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, {
      dateStyle: "medium",
    });
  } catch {
    return iso ?? "";
  }
}

export default function History() {
  const [entries, setEntries] = useState([]);
  const [showCorruptedWarning, setShowCorruptedWarning] = useState(false);

  useEffect(() => {
    const historyEntries = listHistory();
    setEntries(historyEntries);
    setShowCorruptedWarning(hasCorruptedEntries());
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-1">History</h2>
        <p className="text-gray-600">
          Past JD analyses. Click an entry to view full results.
        </p>
      </div>

      {showCorruptedWarning && (
        <Card className="bg-amber-50 border-amber-200">
          <CardContent className="py-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-amber-800">
                  One saved entry couldn't be loaded. Create a new analysis.
                </p>
                <p className="text-xs text-amber-700 mt-1">
                  Corrupted entries have been automatically filtered out.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HistoryIcon className="w-5 h-5" />
            Saved analyses
          </CardTitle>
        </CardHeader>
        <CardContent>
          {entries.length === 0 ? (
            <p className="text-gray-500 py-6 text-center">
              No analyses yet.{" "}
              <Link to="/dashboard/analyze" className="text-primary font-medium hover:underline">
                Analyze a JD
              </Link>{" "}
              to get started.
            </p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {entries.map((e) => (
                <li key={e.id}>
                  <Link
                    to={`/dashboard/results?id=${e.id}`}
                    className="flex flex-wrap items-center justify-between gap-2 py-4 hover:bg-gray-50 -mx-2 px-2 rounded-lg transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-gray-900 truncate">
                        {e.company || "No company"} {e.role && `· ${e.role}`}
                      </p>
                      <p className="text-sm text-gray-500">{formatDate(e.createdAt)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-primary">
                        {e.finalScore || e.readinessScore}/100
                      </span>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
