import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import { ChevronRight } from "lucide-react";

const READINESS_SCORE = 72;
const READINESS_MAX = 100;
const CIRCLE_R = 72;
const CIRCLE_C = 2 * Math.PI * CIRCLE_R;
const DASH_OFFSET = CIRCLE_C * (1 - READINESS_SCORE / READINESS_MAX);

const skillData = [
  { subject: "DSA", value: 75, fullMark: 100 },
  { subject: "System Design", value: 60, fullMark: 100 },
  { subject: "Communication", value: 80, fullMark: 100 },
  { subject: "Resume", value: 85, fullMark: 100 },
  { subject: "Aptitude", value: 70, fullMark: 100 },
];

const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const activeDays = [true, true, true, true, false, false, false]; // Mon–Thu active

const assessments = [
  { title: "DSA Mock Test", when: "Tomorrow, 10:00 AM" },
  { title: "System Design Review", when: "Wed, 2:00 PM" },
  { title: "HR Interview Prep", when: "Friday, 11:00 AM" },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-1">Dashboard</h2>
        <p className="text-gray-600">Your placement readiness at a glance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Overall Readiness */}
        <Card>
          <CardHeader>
            <CardTitle>Overall Readiness</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <div className="relative w-48 h-48">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 180 180">
                <circle
                  cx="90"
                  cy="90"
                  r={CIRCLE_R}
                  fill="none"
                  stroke="rgb(229, 231, 235)"
                  strokeWidth="14"
                />
                <circle
                  cx="90"
                  cy="90"
                  r={CIRCLE_R}
                  fill="none"
                  stroke="hsl(245, 58%, 51%)"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeDasharray={CIRCLE_C}
                  strokeDashoffset={DASH_OFFSET}
                  style={{
                    transition: "stroke-dashoffset 0.8s ease-in-out",
                  }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-gray-900">
                  {READINESS_SCORE}
                </span>
                <span className="text-lg text-gray-500">/ {READINESS_MAX}</span>
                <span className="text-sm font-medium text-gray-500 mt-1">
                  Readiness Score
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Skill Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Skill Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={skillData}>
                  <PolarGrid stroke="rgb(229, 231, 235)" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: "#374151", fontSize: 12 }}
                  />
                  <PolarRadiusAxis
                    angle={90}
                    domain={[0, 100]}
                    tick={{ fill: "#6b7280", fontSize: 10 }}
                  />
                  <Radar
                    name="Score"
                    dataKey="value"
                    stroke="hsl(245, 58%, 51%)"
                    fill="hsl(245, 58%, 51%)"
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Continue Practice */}
        <Card>
          <CardHeader>
            <CardTitle>Continue Practice</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="font-medium text-gray-900">Dynamic Programming</p>
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Progress</span>
                <span>3 / 10 completed</span>
              </div>
              <div className="h-2 w-full rounded-full bg-gray-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: "30%" }}
                />
              </div>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-1 text-primary font-medium hover:underline"
            >
              Continue
              <ChevronRight className="w-4 h-4" />
            </button>
          </CardContent>
        </Card>

        {/* Weekly Goals */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Goals</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Problems Solved</span>
                <span className="font-medium text-gray-900">12 / 20 this week</span>
              </div>
              <div className="h-2 w-full rounded-full bg-gray-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: "60%" }}
                />
              </div>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm text-gray-600">Activity</span>
              <div className="flex gap-1">
                {WEEK_DAYS.map((day, i) => (
                  <div
                    key={day}
                    className="flex flex-col items-center gap-0.5"
                    title={day}
                  >
                    <div
                      className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-medium ${
                        activeDays[i]
                          ? "bg-primary border-primary text-white"
                          : "border-gray-200 bg-gray-50 text-gray-400"
                      }`}
                    >
                      {day.slice(0, 1)}
                    </div>
                    <span className="text-[10px] text-gray-500">{day}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Assessments - span full width on 2-col */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Upcoming Assessments</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="divide-y divide-gray-100">
              {assessments.map(({ title, when }) => (
                <li
                  key={title}
                  className="py-4 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-2"
                >
                  <span className="font-medium text-gray-900">{title}</span>
                  <span className="text-sm text-gray-500">{when}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
