import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { getEntryById, getLatestEntry, updateEntry } from "../lib/storage";
import { generateCompanyIntel } from "../lib/companyIntel";
import { Link } from "react-router-dom";
import {
  Tag,
  ListChecks,
  Calendar,
  MessageCircle,
  Gauge,
  ArrowLeft,
  Copy,
  Download,
  CheckCircle,
  AlertCircle,
  Building,
  Users,
  TrendingUp,
  Clock,
  Target,
  Info,
} from "lucide-react";

function ReadinessCircle({ score }) {
  const r = 72;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - score / 100);
  return (
    <div className="relative w-40 h-40">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 180 180">
        <circle cx="90" cy="90" r={r} fill="none" stroke="#e5e7eb" strokeWidth="12" />
        <circle
          cx="90"
          cy="90"
          r={r}
          fill="none"
          stroke="hsl(245, 58%, 51%)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-gray-900">{score}</span>
        <span className="text-xs text-gray-500">/ 100</span>
      </div>
    </div>
  );
}

export default function Results() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const [entry, setEntry] = useState(null);
  const [skillConfidenceMap, setSkillConfidenceMap] = useState({});
  const [liveScore, setLiveScore] = useState(0);
  const [companyIntel, setCompanyIntel] = useState(null);

  useEffect(() => {
    const data = id ? getEntryById(id) : getLatestEntry();
    setEntry(data);
    if (data) {
      const initialConfidence = data.skillConfidenceMap || {};
      const allSkills = data.extractedSkills?.byCategory ? 
        Object.values(data.extractedSkills.byCategory).flat() : [];
      
      const defaultConfidence = {};
      allSkills.forEach(skill => {
        if (!(skill in initialConfidence)) {
          defaultConfidence[skill] = "practice";
        }
      });
      
      setSkillConfidenceMap({ ...defaultConfidence, ...initialConfidence });
      
      // Score stability: baseScore computed only on analyze, finalScore changes based on skillConfidenceMap
      const baseScore = data.baseScore || data.readinessScore || 0;
      const knowCount = Object.values(initialConfidence).filter(v => v === "know").length;
      const practiceCount = Object.values(initialConfidence).filter(v => v === "practice").length;
      const finalScore = Math.max(0, Math.min(100, baseScore + (knowCount * 2) - (practiceCount * 2)));
      setLiveScore(finalScore);
      
      // Generate or load company intel
      const intel = data.companyIntel || generateCompanyIntel(data.company, data.extractedSkills);
      setCompanyIntel(intel);
      
      // Save intel if newly generated
      if (!data.companyIntel && intel) {
        const updatedEntry = { ...data, companyIntel: intel };
        setEntry(updatedEntry);
        updateEntry(updatedEntry);
      }
    }
  }, [id]);

  if (!entry) {
    return (
      <div className="space-y-6">
        <Link
          to="/dashboard/analyze"
          className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Analyze a JD
        </Link>
        <Card>
          <CardContent className="py-12 text-center text-gray-600">
            No analysis yet. Analyze a job description to see results, or open one from History.
          </CardContent>
        </Card>
      </div>
    );
  }

  const { company, role, extractedSkills, checklist, plan, questions, readinessScore, baseScore, finalScore } = entry;
  const byCategory = extractedSkills?.byCategory ?? {};

  const toggleSkillConfidence = (skill) => {
    const newConfidence = skillConfidenceMap[skill] === "know" ? "practice" : "know";
    const newMap = { ...skillConfidenceMap, [skill]: newConfidence };
    setSkillConfidenceMap(newMap);
    
    // Score stability: update finalScore based on skillConfidenceMap changes
    const baseScore = entry.baseScore || entry.readinessScore || 0;
    const knowCount = Object.values(newMap).filter(v => v === "know").length;
    const practiceCount = Object.values(newMap).filter(v => v === "practice").length;
    const finalScore = Math.max(0, Math.min(100, baseScore + (knowCount * 2) - (practiceCount * 2)));
    setLiveScore(finalScore);
    
    // Persist changes with updatedAt timestamp
    const updatedEntry = { 
      ...entry, 
      skillConfidenceMap: newMap, 
      finalScore,
      updatedAt: new Date().toISOString()
    };
    setEntry(updatedEntry);
    updateEntry(updatedEntry);
  };

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    alert(`${type} copied to clipboard!`);
  };

  const downloadAsTxt = () => {
    const content = `Analysis Results\n${company ? `Company: ${company}\n` : ''}${role ? `Role: ${role}\n` : ''}Readiness Score: ${liveScore}\n\nKey Skills:\n${Object.entries(byCategory).map(([cat, skills]) => 
      `${cat}:\n${skills.map(s => `- ${s} (${skillConfidenceMap[s] || 'practice'})`).join('\n')}`
    ).join('\n\n')}\n\n7-Day Plan:\n${plan.map(d => `Day ${d.day}: ${d.title} - ${d.focus}`).join('\n')}\n\nInterview Questions:\n${questions.map((q, i) => `${i + 1}. ${q}`).join('\n')}`;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `placement-readiness-${Date.now()}.txt`;
    a.click();
  };

  const getWeakSkills = () => {
    return Object.entries(skillConfidenceMap)
      .filter(([_, confidence]) => confidence === "practice")
      .map(([skill]) => skill)
      .slice(0, 3);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-1">Analysis results</h2>
          <p className="text-gray-600">
            {company && `${company}${role ? " · " : ""}`}
            {role && role}
            {!company && !role && "Job description analysis"}
          </p>
        </div>
        <Link
          to="/dashboard/history"
          className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
        >
          View history
        </Link>
      </div>

      {companyIntel && (
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-900">
              <Building className="w-5 h-5" />
              Company Intelligence
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Company</p>
                <p className="font-semibold text-gray-900">{companyIntel.companyName}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Industry</p>
                <p className="font-semibold text-gray-900">{companyIntel.industry}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Size Category</p>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-600" />
                  <span className="font-semibold text-gray-900">{companyIntel.companySize}</span>
                </div>
              </div>
            </div>
            <div className="border-t border-blue-200 pt-3">
              <p className="text-sm font-medium text-gray-600 mb-1">Typical Hiring Focus</p>
              <p className="text-sm text-gray-800">{companyIntel.hiringFocus}</p>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-blue-600">
              <Info className="w-3 h-3" />
              <span>Demo Mode: Company intel generated heuristically</span>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gauge className="w-5 h-5" />
              Readiness score
            </CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center">
            <ReadinessCircle score={liveScore} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Tag className="w-5 h-5" />
              Key skills extracted
            </CardTitle>
          </CardHeader>
          <CardContent>
            {Object.keys(byCategory).length === 0 ? (
              <p className="text-gray-500 text-sm">General fresher stack</p>
            ) : (
              <div className="space-y-3">
                {Object.entries(byCategory).map(([cat, skills]) => (
                  <div key={cat}>
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      {cat}
                    </span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {skills.map((s) => {
                        const confidence = skillConfidenceMap[s] || "practice";
                        return (
                          <button
                            key={s}
                            onClick={() => toggleSkillConfidence(s)}
                            className={`px-2.5 py-1 rounded-md text-sm font-medium transition-all ${
                              confidence === "know"
                                ? "bg-green-100 text-green-700 hover:bg-green-200"
                                : "bg-orange-100 text-orange-700 hover:bg-orange-200"
                            }`}
                          >
                            {confidence === "know" ? (
                              <CheckCircle className="w-3 h-3 inline mr-1" />
                            ) : (
                              <AlertCircle className="w-3 h-3 inline mr-1" />
                            )}
                            {s}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ListChecks className="w-5 h-5" />
              Round-wise preparation checklist
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {(checklist ?? []).map((round) => (
                <div key={round.id}>
                  <h3 className="font-semibold text-gray-900 mb-2">{round.title}</h3>
                  <ul className="list-disc list-inside space-y-1 text-gray-700 text-sm">
                    {(round.items ?? []).map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              7-day plan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {(plan ?? []).map((d) => (
                <li key={d.day} className="flex gap-3">
                  <span className="font-medium text-primary shrink-0">Day {d.day}</span>
                  <div>
                    <span className="font-medium text-gray-900">{d.title}</span>
                    <p className="text-sm text-gray-600">{d.focus}</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              Likely interview questions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
              {(questions ?? []).map((q, i) => (
                <li key={i}>{q}</li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>

      {companyIntel && companyIntel.roundMapping && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              Interview Round Mapping
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {companyIntel.roundMapping.map((round, index) => (
                <div key={index} className="relative">
                  {/* Timeline connector */}
                  {index < companyIntel.roundMapping.length - 1 && (
                    <div className="absolute left-6 top-12 w-0.5 h-16 bg-gray-300"></div>
                  )}
                  
                  <div className="flex gap-4">
                    {/* Round number circle */}
                    <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold ${
                      round.type === 'technical' ? 'bg-blue-500' :
                      round.type === 'behavioral' ? 'bg-green-500' : 'bg-purple-500'
                    }`}>
                      {index + 1}
                    </div>
                    
                    {/* Round details */}
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 text-lg">{round.title}</h3>
                      <p className="text-gray-700 font-medium mb-2">{round.focus}</p>
                      <div className="bg-gray-50 rounded-lg p-3 border-l-4 border-blue-400">
                        <div className="flex items-start gap-2">
                          <TrendingUp className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-medium text-gray-800">Why this round matters</p>
                            <p className="text-sm text-gray-600 mt-1">{round.why}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-900">
            <AlertCircle className="w-5 h-5" />
            Action Next
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium text-blue-900 mb-2">Top skills to practice:</p>
              <div className="flex flex-wrap gap-2">
                {getWeakSkills().map((skill) => (
                  <span key={skill} className="px-2 py-1 bg-orange-100 text-orange-700 rounded-md text-sm">
                    {skill}
                  </span>
                ))}
                {getWeakSkills().length === 0 && (
                  <span className="text-sm text-green-700">All skills marked as known! 🎉</span>
                )}
              </div>
            </div>
            <div className="pt-2 border-t border-blue-200">
              <p className="text-sm text-blue-800">
                <strong>Suggested next action:</strong> Start Day 1 plan now.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="w-5 h-5" />
            Export Tools
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <button
              onClick={() => copyToClipboard(
                plan.map(d => `Day ${d.day}: ${d.title} - ${d.focus}`).join('\n'),
                '7-day plan'
              )}
              className="flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-sm font-medium transition-colors"
            >
              <Copy className="w-4 h-4" />
              Copy 7-day plan
            </button>
            <button
              onClick={() => copyToClipboard(
                checklist.map(round => `${round.title}:\n${round.items.map(item => `- ${item}`).join('\n')}`).join('\n\n'),
                'round checklist'
              )}
              className="flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-sm font-medium transition-colors"
            >
              <Copy className="w-4 h-4" />
              Copy round checklist
            </button>
            <button
              onClick={() => copyToClipboard(
                questions.map((q, i) => `${i + 1}. ${q}`).join('\n'),
                '10 questions'
              )}
              className="flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-sm font-medium transition-colors"
            >
              <Copy className="w-4 h-4" />
              Copy 10 questions
            </button>
            <button
              onClick={downloadAsTxt}
              className="flex items-center gap-2 px-3 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md text-sm font-medium transition-colors"
            >
              <Download className="w-4 h-4" />
              Download as TXT
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
