import { Link } from "react-router-dom";
import { Code2, Video, TrendingUp } from "lucide-react";

const features = [
  {
    title: "Practice Problems",
    description: "Solve curated problems and build your coding skills.",
    icon: Code2,
  },
  {
    title: "Mock Interviews",
    description: "Simulate real interviews with timed sessions and feedback.",
    icon: Video,
  },
  {
    title: "Track Progress",
    description: "Monitor your growth with clear metrics and insights.",
    icon: TrendingUp,
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <section className="px-6 py-20 md:py-28 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Ace Your Placement
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Practice, assess, and prepare for your dream job
          </p>
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center px-8 py-3 rounded-lg font-medium text-white bg-primary hover:bg-primary-hover transition-colors"
          >
            Get Started
          </Link>
        </section>

        <section className="px-6 py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {features.map(({ title, description, icon: Icon }) => (
                <div
                  key={title}
                  className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary-light flex items-center justify-center text-primary mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    {title}
                  </h2>
                  <p className="text-gray-600">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="px-6 py-6 border-t border-gray-200 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Placement Readiness Platform. All rights reserved.
      </footer>
    </div>
  );
}
