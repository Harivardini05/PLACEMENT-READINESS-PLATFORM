import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Link } from "react-router-dom";
import { Lock, CheckCircle, Ship, AlertTriangle } from "lucide-react";

const TEST_CHECKLIST_KEY = "prp_test_checklist";

function loadChecklist() {
  try {
    const stored = localStorage.getItem(TEST_CHECKLIST_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

export default function ShipLock() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [checklist, setChecklist] = useState({});

  useEffect(() => {
    const currentChecklist = loadChecklist();
    setChecklist(currentChecklist);
    
    const passedCount = Object.values(currentChecklist).filter(Boolean).length;
    const totalCount = 10; // Total test items
    setIsUnlocked(passedCount === totalCount);
  }, []);

  const passedCount = Object.values(checklist).filter(Boolean).length;
  const totalCount = 10;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-1">Ship Platform</h2>
        <p className="text-gray-600">
          Final validation before deploying to production.
        </p>
      </div>

      {isUnlocked ? (
        <Card className="bg-green-50 border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-900">
              <CheckCircle className="w-5 h-5" />
              Ready to Ship
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              <Ship className="w-16 h-16 text-green-600 mx-auto" />
              <div>
                <p className="text-lg font-semibold text-green-900 mb-2">
                  🎉 All Tests Passed!
                </p>
                <p className="text-green-700">
                  The Placement Readiness Platform is ready for production deployment.
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-green-200">
                <h3 className="font-semibold text-gray-900 mb-3">Pre-Deployment Checklist</h3>
                <div className="text-left space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Review all test results one final time</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Verify production environment is ready</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Backup current version</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Notify stakeholders</span>
                  </label>
                </div>
              </div>
              <div className="flex justify-center gap-4 pt-4">
                <Link
                  to="/dashboard"
                  className="px-6 py-2.5 rounded-lg font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  Back to Dashboard
                </Link>
                <Link
                  to="/prp/proof"
                  className="px-6 py-2.5 rounded-lg font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                >
                  Add Proof Links
                </Link>
                <button
                  onClick={() => alert('🚀 Platform deployed successfully!')}
                  className="px-6 py-2.5 rounded-lg font-medium text-white bg-green-600 hover:bg-green-700 transition-colors"
                >
                  Deploy to Production
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="bg-red-50 border-red-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-900">
              <Lock className="w-5 h-5" />
              Shipping Locked
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              <Lock className="w-16 h-16 text-red-600 mx-auto" />
              <div>
                <p className="text-lg font-semibold text-red-900 mb-2">
                  Tests Not Completed
                </p>
                <p className="text-red-700">
                  Complete all test items before shipping the platform.
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-red-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Test Progress</span>
                  <span className="text-sm font-semibold text-red-600">
                    {passedCount} / {totalCount}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-red-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(passedCount / totalCount) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div className="text-left bg-amber-50 rounded-lg p-4 border border-amber-200">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-amber-800 mb-1">
                      Required Actions:
                    </p>
                    <ul className="text-sm text-amber-700 space-y-1">
                      <li>• Complete all {totalCount - passedCount} remaining test(s)</li>
                      <li>• Fix any identified issues</li>
                      <li>• Verify all functionality works correctly</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="flex justify-center pt-4">
                <Link
                  to="/prp/07-test"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium text-white bg-red-600 hover:bg-red-700 transition-colors"
                >
                  Return to Testing →
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
