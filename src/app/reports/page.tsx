import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  CheckIcon,
  BrainIcon,
  LightbulbIcon,
  HeartIcon,
  BookIcon,
} from "@/components/Icons";
import { reportCategories } from "@/data/mockData";

const reportIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  brain: BrainIcon,
  lightbulb: LightbulbIcon,
  heart: HeartIcon,
  book: BookIcon,
};

export const metadata = {
  title: "Reports & Insights | MindQuest",
  description:
    "Understand MindQuest's comprehensive assessment reports — cognitive abilities, creative thinking, social-emotional skills, and personalized learning paths.",
};

export default function ReportsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute top-10 right-0 w-80 h-80 bg-primary-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-accent-200/20 rounded-full blur-3xl" />

        <div className="container-max section-padding relative z-10 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Reports That{" "}
              <span className="gradient-text">Make Sense</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-8">
              MindQuest reports translate complex cognitive data into clear,
              actionable insights that parents and educators can understand
              and use immediately.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
              <span className="flex items-center gap-2">
                <CheckIcon className="w-4 h-4 text-secondary-500" />
                4 assessment dimensions
              </span>
              <span className="flex items-center gap-2">
                <CheckIcon className="w-4 h-4 text-secondary-500" />
                Visual dashboards
              </span>
              <span className="flex items-center gap-2">
                <CheckIcon className="w-4 h-4 text-secondary-500" />
                Shareable with educators
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Report Overview */}
      <section className="bg-white">
        <div className="container-max section-padding">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                What&apos;s Inside a{" "}
                <span className="gradient-text">MindQuest Report</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Each report is a comprehensive assessment of your child&apos;s
                cognitive landscape. It goes far beyond a single score to paint
                a complete picture of how your child thinks, learns, and
                creates.
              </p>
              <ul className="space-y-4">
                {[
                  "Multi-dimensional cognitive profile with visual charts",
                  "Percentile rankings compared to age-appropriate norms",
                  "Identified strengths and areas for growth",
                  "Personalized activity and resource recommendations",
                  "Educator-ready summary for school sharing",
                  "Growth tracking across multiple assessment sessions",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-secondary-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckIcon className="w-3.5 h-3.5 text-secondary-600" />
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&h=500&fit=crop&q=80"
                  alt="Data visualization and analytics dashboard"
                  width={700}
                  height={500}
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4">
                <p className="text-sm font-semibold text-gray-900">
                  Detailed Insights
                </p>
                <p className="text-xs text-gray-500">
                  20+ metrics per assessment
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Assessment Categories */}
      <section className="bg-gray-50">
        <div className="container-max section-padding">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Four Dimensions of{" "}
              <span className="gradient-text">Assessment</span>
            </h2>
            <p className="text-gray-600 text-lg">
              MindQuest evaluates your child across four key areas to build a
              comprehensive understanding of their abilities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {reportCategories.map((category) => {
              const Icon = reportIconMap[category.icon];
              return (
                <div
                  key={category.id}
                  className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-5">
                    <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {category.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">
                        {category.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {category.metrics.map((metric) => (
                          <span
                            key={metric}
                            className="text-xs font-medium bg-primary-50 text-primary-600 px-3 py-1.5 rounded-full"
                          >
                            {metric}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sample Report Section */}
      <section className="bg-white">
        <div className="container-max section-padding">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Sample <span className="gradient-text">Report Preview</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Here&apos;s what a typical MindQuest assessment report looks like
              for a child.
            </p>
          </div>

          {/* Mock Report */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              {/* Report Header */}
              <div className="bg-gradient-primary p-6 sm:p-8 text-white">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <p className="text-white/70 text-sm mb-1">
                      Assessment Report
                    </p>
                    <h3 className="text-2xl font-bold">Alex Johnson</h3>
                    <p className="text-white/80 text-sm mt-1">
                      Age 9 &middot; Grade 4 &middot; Session 3
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-white/70 text-sm">Overall Score</p>
                    <p className="text-4xl font-bold">91</p>
                    <p className="text-white/80 text-sm">
                      Top 8% percentile
                    </p>
                  </div>
                </div>
              </div>

              {/* Report Body */}
              <div className="p-6 sm:p-8 space-y-8">
                {/* Radar-style metrics */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">
                    Cognitive Profile
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { label: "Logical Reasoning", score: 94, pct: "96th" },
                      { label: "Pattern Recognition", score: 91, pct: "92nd" },
                      { label: "Creative Thinking", score: 88, pct: "88th" },
                      { label: "Working Memory", score: 85, pct: "82nd" },
                      { label: "Processing Speed", score: 90, pct: "90th" },
                      { label: "Spatial Awareness", score: 93, pct: "94th" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-4">
                        <div className="flex-1">
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-700">{item.label}</span>
                            <span className="font-semibold text-gray-900">
                              {item.score}
                            </span>
                          </div>
                          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-primary rounded-full"
                              style={{ width: `${item.score}%` }}
                            />
                          </div>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {item.pct} percentile
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Findings */}
                <div className="border-t border-gray-100 pt-8">
                  <h4 className="font-semibold text-gray-900 mb-4">
                    Key Findings
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="bg-secondary-50 rounded-xl p-5">
                      <p className="text-sm font-semibold text-secondary-700 mb-2">
                        Top Strengths
                      </p>
                      <ul className="space-y-2">
                        {[
                          "Exceptional logical reasoning ability",
                          "Strong spatial-visual processing",
                          "Advanced pattern recognition",
                        ].map((s) => (
                          <li
                            key={s}
                            className="flex items-start gap-2 text-sm text-secondary-800"
                          >
                            <CheckIcon className="w-4 h-4 text-secondary-500 flex-shrink-0 mt-0.5" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-accent-50 rounded-xl p-5">
                      <p className="text-sm font-semibold text-accent-700 mb-2">
                        Growth Opportunities
                      </p>
                      <ul className="space-y-2">
                        {[
                          "Working memory can be strengthened",
                          "Creative writing exercises recommended",
                          "Group collaboration activities suggested",
                        ].map((s) => (
                          <li
                            key={s}
                            className="flex items-start gap-2 text-sm text-accent-800"
                          >
                            <ArrowRightIcon className="w-4 h-4 text-accent-500 flex-shrink-0 mt-0.5" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Recommendation */}
                <div className="border-t border-gray-100 pt-8">
                  <h4 className="font-semibold text-gray-900 mb-4">
                    Personalized Recommendations
                  </h4>
                  <div className="space-y-3">
                    {[
                      {
                        title: "Enroll in Logic & Coding Programs",
                        desc: "Alex's logical reasoning scores suggest they would excel in structured coding courses or math enrichment programs.",
                      },
                      {
                        title: "Creative Cross-Training",
                        desc: "Pair logical activities with creative projects (building, designing) to develop well-rounded thinking skills.",
                      },
                      {
                        title: "Memory Strengthening Games",
                        desc: "Specific MindQuest games targeting working memory are recommended for the next session.",
                      },
                    ].map((rec) => (
                      <div
                        key={rec.title}
                        className="bg-gray-50 rounded-xl p-5 border border-gray-100"
                      >
                        <p className="font-medium text-gray-900 mb-1">
                          {rec.title}
                        </p>
                        <p className="text-sm text-gray-600">{rec.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Reports Help */}
      <section className="bg-gray-50">
        <div className="container-max section-padding">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&h=500&fit=crop&q=80"
                  alt="Educators reviewing assessment data together"
                  width={700}
                  height={500}
                  className="object-cover"
                />
              </div>
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Reports That{" "}
                <span className="gradient-text">Drive Action</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                MindQuest reports aren&apos;t just data — they&apos;re roadmaps.
                Each report includes specific, actionable recommendations that
                parents and educators can implement immediately.
              </p>
              <div className="space-y-4">
                {[
                  {
                    title: "For Parents",
                    desc: "Home activities, conversation starters, and resource recommendations aligned with your child's profile.",
                  },
                  {
                    title: "For Educators",
                    desc: "Classroom strategies, differentiation suggestions, and individualized learning plan data.",
                  },
                  {
                    title: "For Counselors",
                    desc: "Comprehensive data for gifted identification, learning support decisions, and developmental tracking.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex gap-4 p-4 bg-white rounded-xl border border-gray-100"
                  >
                    <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckIcon className="w-3.5 h-3.5 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 border-2 border-white rounded-full" />
          <div className="absolute bottom-10 right-10 w-60 h-60 border-2 border-white rounded-full" />
        </div>
        <div className="container-max section-padding relative z-10 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            See Your Child&apos;s Full Report
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
            Start a free assessment and receive a complete cognitive profile
            report for your child — including strengths, growth areas, and
            personalized recommendations.
          </p>
          <Link
            href="/#signup"
            className="bg-white text-primary-600 font-semibold px-8 py-4 rounded-full hover:bg-gray-50 transition-colors inline-flex items-center justify-center gap-2 shadow-lg"
          >
            Start Free Assessment
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
