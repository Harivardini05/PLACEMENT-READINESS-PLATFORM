import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Link } from "react-router-dom";
import { CheckCircle, Circle, ExternalLink, Copy, Globe, Github, Rocket, AlertTriangle } from "lucide-react";

const STEPS = [
  { id: "1", name: "Interactive Results", completed: true },
  { id: "2", name: "Export Tools", completed: true },
  { id: "3", name: "Company Intel", completed: true },
  { id: "4", name: "Round Mapping", completed: true },
  { id: "5", name: "Input Validation", completed: true },
  { id: "6", name: "Data Model", completed: true },
  { id: "7", name: "Test Checklist", completed: true },
  { id: "8", name: "Proof System", completed: false }
];

const SUBMISSION_KEY = "prp_final_submission";
const TEST_CHECKLIST_KEY = "prp_test_checklist";

function loadSubmission() {
  try {
    const stored = localStorage.getItem(SUBMISSION_KEY);
    return stored ? JSON.parse(stored) : { lovable: "", github: "", deployed: "" };
  } catch {
    return { lovable: "", github: "", deployed: "" };
  }
}

function loadTestChecklist() {
  try {
    const stored = localStorage.getItem(TEST_CHECKLIST_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function saveSubmission(data) {
  try {
    localStorage.setItem(SUBMISSION_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

function isValidUrl(url) {
  try {
    new URL(url);
    return url.startsWith('http://') || url.startsWith('https://');
  } catch {
    return false;
  }
}

export default function Proof() {
  const [submission, setSubmission] = useState({ lovable: "", github: "", deployed: "" });
  const [errors, setErrors] = useState({ lovable: "", github: "", deployed: "" });

  useEffect(() => {
    setSubmission(loadSubmission());
  }, []);

  const validateAndSave = (field, value) => {
    const newSubmission = { ...submission, [field]: value };
    setSubmission(newSubmission);
    
    let error = "";
    if (value && !isValidUrl(value)) {
      error = "Please enter a valid URL (http:// or https://)";
    }
    setErrors({ ...errors, [field]: error });
    
    saveSubmission(newSubmission);
  };

  const testChecklist = loadTestChecklist();
  const allTestsPassed = Object.values(testChecklist).filter(Boolean).length === 10;
  const allStepsCompleted = STEPS.every(step => step.completed);
  const allLinksProvided = submission.lovable && submission.github && submission.deployed && 
                         Object.values(errors).every(error => !error);
  const isShipped = allTestsPassed && allStepsCompleted && allLinksProvided;

  const copySubmission = () => {
    const text = `------------------------------------------
Placement Readiness Platform — Final Submission

Lovable Project: ${submission.lovable || 'Not provided'}
GitHub Repository: ${submission.github || 'Not provided'}
Live Deployment: ${submission.deployed || 'Not provided'}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence
------------------------------------------`;
    
    navigator.clipboard.writeText(text);
    alert('Final submission copied to clipboard!');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-1">Project Proof</h2>
        <p className="text-gray-600">
          Final submission with deployment verification.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Step Completion Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {STEPS.map((step) => (
              <div key={step.id} className="flex items-center gap-3 p-3 border rounded-lg">
                {step.completed ? (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                ) : (
                  <Circle className="w-5 h-5 text-gray-400" />
                )}
                <span className={`font-medium ${step.completed ? 'text-green-700' : 'text-gray-600'}`}>
                  Step {step.id}: {step.name}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Artifact Inputs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <Globe className="w-4 h-4" />
                Lovable Project Link *
              </label>
              <input
                type="url"
                value={submission.lovable}
                onChange={(e) => validateAndSave('lovable', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary ${
                  errors.lovable ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="https://lovable.app/projects/..."
              />
              {errors.lovable && (
                <p className="text-sm text-red-600 mt-1">{errors.lovable}</p>
              )}
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <Github className="w-4 h-4" />
                GitHub Repository Link *
              </label>
              <input
                type="url"
                value={submission.github}
                onChange={(e) => validateAndSave('github', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary ${
                  errors.github ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="https://github.com/username/repo"
              />
              {errors.github && (
                <p className="text-sm text-red-600 mt-1">{errors.github}</p>
              )}
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <Rocket className="w-4 h-4" />
                Deployed URL *
              </label>
              <input
                type="url"
                value={submission.deployed}
                onChange={(e) => validateAndSave('deployed', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary ${
                  errors.deployed ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="https://your-app.vercel.app"
              />
              {errors.deployed && (
                <p className="text-sm text-red-600 mt-1">{errors.deployed}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Final Submission Export</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <button
              onClick={copySubmission}
              className="flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium text-white bg-primary hover:bg-primary-hover transition-colors"
            >
              <Copy className="w-4 h-4" />
              Copy Final Submission
            </button>
            <div className="flex items-center gap-2">
              {isShipped ? (
                <>
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="font-medium text-green-700">Status: Shipped</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  <span className="font-medium text-amber-700">Status: In Progress</span>
                </>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {isShipped && (
        <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
          <CardContent className="py-8 text-center">
            <div className="space-y-4">
              <Rocket className="w-16 h-16 text-green-600 mx-auto" />
              <div>
                <h3 className="text-xl font-bold text-green-900 mb-2">
                  You built a real product.
                </h3>
                <p className="text-green-800 space-y-2">
                  Not a tutorial. Not a clone.
                  <br />
                  A structured tool that solves a real problem.
                  <br />
                  This is your proof of work.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-between items-center">
        <Link
          to="/prp/08-ship"
          className="text-primary font-medium hover:underline"
        >
          ← Back to Ship
        </Link>
        <Link
          to="/dashboard"
          className="text-primary font-medium hover:underline"
        >
          Dashboard →
        </Link>
      </div>
    </div>
  );
}
