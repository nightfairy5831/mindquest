import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  CheckIcon,
  EyeIcon,
  ClipboardIcon,
  TrendingIcon,
  BridgeIcon,
  SmileIcon,
  StarIcon,
} from "@/components/Icons";
import { parentBenefits, faqs, testimonials } from "@/data/mockData";
import FaqAccordion from "@/components/FaqAccordion";

const parentIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  eye: EyeIcon,
  clipboard: ClipboardIcon,
  trending: TrendingIcon,
  bridge: BridgeIcon,
  smile: SmileIcon,
  star: StarIcon,
};

export const metadata = {
  title: "For Parents | MindQuest",
  description:
    "Discover how MindQuest helps parents understand their child's unique abilities, track growth, and make informed decisions about their education.",
};

export default function ForParentsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute top-20 left-0 w-80 h-80 bg-secondary-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-accent-200/20 rounded-full blur-3xl" />

        <div className="container-max section-padding relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 bg-secondary-50 border border-secondary-100 text-secondary-700 text-sm font-medium px-4 py-2 rounded-full mb-6">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                Designed with Parents in Mind
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Every Child Is{" "}
                <span className="gradient-text">Unique</span>. Now You
                Can See How.
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                As a parent, you know your child is special. MindQuest gives
                you the evidence-based insights to truly understand their
                unique combination of strengths and help them thrive.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/#signup"
                  className="gradient-btn inline-flex items-center justify-center gap-2"
                >
                  Start Free Assessment
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
                <Link
                  href="/how-it-works"
                  className="gradient-btn-outline inline-flex items-center justify-center gap-2"
                >
                  How It Works
                </Link>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="rounded-2xl overflow-hidden shadow-2xl shadow-secondary-500/10">
                <Image
                  src="https://images.unsplash.com/photo-1476234251651-f353f05b1b9b?w=800&h=600&fit=crop&q=80"
                  alt="Parent and child learning together"
                  width={800}
                  height={600}
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="bg-white">
        <div className="container-max section-padding">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How MindQuest{" "}
              <span className="gradient-text">Helps Parents</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Go beyond grades and test scores to truly understand your
              child&apos;s unique profile of abilities and potential.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {parentBenefits.map((benefit) => {
              const Icon = parentIconMap[benefit.icon];
              return (
                <div
                  key={benefit.id}
                  className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-md transition-shadow group"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Parent Journey */}
      <section className="bg-gray-50">
        <div className="container-max section-padding">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Your Child&apos;s Journey,{" "}
                <span className="gradient-text">Your Dashboard</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                The parent dashboard gives you a clear, visual overview of your
                child&apos;s cognitive profile, growth trajectory, and
                personalized recommendations — all in one place.
              </p>

              <div className="space-y-6">
                {[
                  {
                    title: "Cognitive Profile Overview",
                    desc: "See your child's strengths across multiple dimensions at a glance with intuitive visual charts.",
                  },
                  {
                    title: "Growth Timeline",
                    desc: "Track development over time with clear milestones and progress indicators.",
                  },
                  {
                    title: "Actionable Recommendations",
                    desc: "Get specific activities, resources, and strategies tailored to your child's unique profile.",
                  },
                  {
                    title: "Shareable Reports",
                    desc: "Generate educator-ready reports to share with teachers and counselors for aligned support.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-secondary-100 flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckIcon className="w-3.5 h-3.5 text-secondary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              {/* Dashboard mockup */}
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                  <span className="text-xs text-gray-400 ml-2">
                    Parent Dashboard
                  </span>
                </div>

                {/* Mock chart bars */}
                <div className="space-y-4">
                  <div className="text-sm font-medium text-gray-700 mb-2">
                    Cognitive Profile — Emma, Age 8
                  </div>
                  {[
                    { label: "Logical Reasoning", pct: 92, color: "bg-primary-500" },
                    { label: "Creative Thinking", pct: 87, color: "bg-secondary-500" },
                    { label: "Pattern Recognition", pct: 95, color: "bg-primary-400" },
                    { label: "Social-Emotional", pct: 78, color: "bg-accent-500" },
                    { label: "Verbal Ability", pct: 85, color: "bg-secondary-400" },
                  ].map((bar) => (
                    <div key={bar.label}>
                      <div className="flex justify-between text-xs text-gray-600 mb-1">
                        <span>{bar.label}</span>
                        <span className="font-semibold">{bar.pct}%</span>
                      </div>
                      <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${bar.color} rounded-full`}
                          style={{ width: `${bar.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-primary-50 rounded-xl">
                  <p className="text-xs text-primary-700 font-medium">
                    Top Recommendation
                  </p>
                  <p className="text-sm text-primary-800 mt-1">
                    Emma shows exceptional pattern recognition. Consider
                    enrolling her in logic-based activities like chess or coding
                    clubs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white">
        <div className="container-max section-padding">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              What Parents Are{" "}
              <span className="gradient-text">Saying</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Real feedback from families using MindQuest to understand and
              support their children.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-gray-50 rounded-2xl p-8 border border-gray-100"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-accent-400"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-white text-sm font-semibold">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      {t.name}
                    </p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parent FAQ */}
      <section className="bg-gray-50">
        <div className="container-max section-padding">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Common <span className="gradient-text">Questions</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Answers to what parents most frequently ask us.
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <FaqAccordion faqs={faqs} />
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
            Give Your Child the Gift of Understanding
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
            Every child has hidden potential waiting to be discovered. Start
            your free MindQuest assessment today and see what makes your child
            truly unique.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/#signup"
              className="bg-white text-primary-600 font-semibold px-8 py-4 rounded-full hover:bg-gray-50 transition-colors inline-flex items-center justify-center gap-2 shadow-lg"
            >
              Start Free Assessment
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link
              href="/reports"
              className="border-2 border-white text-white font-semibold px-8 py-4 rounded-full hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2"
            >
              View Sample Reports
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
