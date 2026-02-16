import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { runAnalysis } from "../lib/analysis";
import { saveEntry } from "../lib/storage";
import { FileText, AlertTriangle } from "lucide-react";

export default function Analyze() {
  const navigate = useNavigate();
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [jdText, setJdText] = useState("");
  const [loading, setLoading] = useState(false);
  const [showWarning, setShowWarning] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    
    // Validation
    if (!jdText.trim()) {
      return;
    }
    
    if (jdText.trim().length < 200) {
      setShowWarning(true);
      return;
    }
    
    setShowWarning(false);
    setLoading(true);
    try {
      const result = runAnalysis({ company, role, jdText });
      const record = saveEntry({
        company: company.trim(),
        role: role.trim(),
        jdText: jdText.trim(),
        extractedSkills: result.extractedSkills,
        checklist: result.checklist,
        plan: result.plan,
        questions: result.questions,
        readinessScore: result.readinessScore,
      });
      navigate(`/dashboard/results?id=${record.id}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-1">Analyze JD</h2>
        <p className="text-gray-600">
          Paste a job description to extract skills and get a preparation plan.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Job details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
                Company (optional)
              </label>
              <input
                id="company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="e.g. Google, Microsoft"
              />
            </div>
            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
                Role (optional)
              </label>
              <input
                id="role"
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="e.g. SDE 1, Full Stack Developer"
              />
            </div>
            <div>
              <label htmlFor="jd" className="block text-sm font-medium text-gray-700 mb-1">
                Job description <span className="text-red-500">*</span>
              </label>
              <textarea
                id="jd"
                value={jdText}
                onChange={(e) => {
                  setJdText(e.target.value);
                  setShowWarning(false);
                }}
                rows={12}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary resize-y"
                placeholder="Paste full job description here..."
                required
              />
              {showWarning && (
                <div className="mt-2 p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-amber-800">
                    This JD is too short to analyze deeply. Paste full JD for better output.
                  </p>
                </div>
              )}
            </div>
            <button
              type="submit"
              disabled={loading || !jdText.trim()}
              className="px-6 py-2.5 rounded-lg font-medium text-white bg-primary hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? "Analyzing…" : "Analyze"}
            </button>
            <p className="text-xs text-gray-500 text-center">
              Minimum 200 characters recommended for accurate analysis
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
