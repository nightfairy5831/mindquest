import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  CheckIcon,
  BrainIcon,
  GamepadIcon,
  ChartIcon,
  ShieldIcon,
} from "@/components/Icons";
import { howItWorksSteps, faqs } from "@/data/mockData";
import FaqAccordion from "@/components/FaqAccordion";

const stepIcons = [
  <svg key="profile" className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>,
  <svg key="play" className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="6" width="20" height="12" rx="3" />
    <path d="M10 10l4 2-4 2z" fill="currentColor" />
  </svg>,
  <svg key="ai" className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a5 5 0 0 1 5 5c0 1.1-.4 2.1-1 2.9.6.8 1 1.8 1 2.9a5 5 0 0 1-2 4 5 5 0 0 1-3 7.2 5 5 0 0 1-3-7.2 5 5 0 0 1-2-4c0-1.1.4-2.1 1-2.9-.6-.8-1-1.8-1-2.9a5 5 0 0 1 5-5z" />
    <path d="M12 2v22" />
  </svg>,
  <svg key="report" className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="9" y1="13" x2="15" y2="13" />
    <line x1="9" y1="17" x2="15" y2="17" />
  </svg>,
  <svg key="grow" className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </svg>,
];

export const metadata = {
  title: "How It Works | MindQuest",
  description:
    "Learn how MindQuest uses game-based AI assessment to discover and develop your child's unique abilities in just a few simple steps.",
};

export default function HowItWorksPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute top-10 right-10 w-72 h-72 bg-primary-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-secondary-200/20 rounded-full blur-3xl" />

        <div className="container-max section-padding relative z-10 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              How <span className="gradient-text">MindQuest</span> Works
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-8">
              A simple, science-backed process that transforms play into
              powerful insights about your child&apos;s unique abilities and
              potential.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
              <span className="flex items-center gap-2">
                <CheckIcon className="w-4 h-4 text-secondary-500" />
                5 simple steps
              </span>
              <span className="flex items-center gap-2">
                <CheckIcon className="w-4 h-4 text-secondary-500" />
                30-45 min sessions
              </span>
              <span className="flex items-center gap-2">
                <CheckIcon className="w-4 h-4 text-secondary-500" />
                Results in 24 hours
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="bg-white">
        <div className="container-max section-padding">
          <div className="space-y-20">
            {howItWorksSteps.map((step, index) => (
              <div
                key={step.step}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:direction-rtl" : ""
                }`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
                      {stepIcons[index]}
                    </div>
                    <div>
                      <span className="text-sm font-semibold text-primary-500 uppercase tracking-wide">
                        Step {step.step}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                        {step.title}
                      </h2>
                    </div>
                  </div>
                  <p className="text-gray-600 text-lg leading-relaxed mb-4">
                    {step.description}
                  </p>
                  <p className="text-gray-500 leading-relaxed">
                    {step.detail}
                  </p>
                </div>

                {/* Visual */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="relative">
                    <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                      <div className="flex items-center justify-center">
                        <div className="w-32 h-32 rounded-full bg-gradient-primary flex items-center justify-center opacity-90">
                          <span className="text-5xl font-bold text-white">
                            {step.step}
                          </span>
                        </div>
                      </div>
                      {/* Progress dots */}
                      <div className="flex justify-center gap-2 mt-6">
                        {howItWorksSteps.map((_, i) => (
                          <div
                            key={i}
                            className={`w-2.5 h-2.5 rounded-full transition-colors ${
                              i <= index
                                ? "bg-gradient-primary bg-primary-500"
                                : "bg-gray-200"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    {/* Connector line (not on last step) */}
                    {index < howItWorksSteps.length - 1 && (
                      <div className="hidden lg:block absolute -bottom-20 left-1/2 w-px h-20 bg-gradient-to-b from-primary-300 to-transparent" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="bg-gray-50">
        <div className="container-max section-padding">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              What Makes MindQuest{" "}
              <span className="gradient-text">Different</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Traditional testing creates anxiety and measures a narrow set of
              skills. MindQuest takes a fundamentally different approach.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: "Play, Not Tests",
                description:
                  "Children engage with games they genuinely enjoy. No test anxiety, no performance pressure — just natural engagement that reveals authentic abilities.",
                icon: <GamepadIcon className="w-7 h-7 text-white" />,
              },
              {
                title: "AI-Powered Depth",
                description:
                  "Our adaptive engine processes thousands of micro-interactions per session, building a comprehensive cognitive profile far richer than any traditional test.",
                icon: <BrainIcon className="w-7 h-7 text-white" />,
              },
              {
                title: "Multi-Dimensional",
                description:
                  "We assess cognitive, creative, social-emotional, and analytical abilities simultaneously — not just IQ or academic skills.",
                icon: <ChartIcon className="w-7 h-7 text-white" />,
              },
              {
                title: "Privacy First",
                description:
                  "COPPA-compliant, no ads, no data selling. Parents maintain full control and visibility over their child's assessment data.",
                icon: <ShieldIcon className="w-7 h-7 text-white" />,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex gap-5"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="bg-white">
        <div className="container-max section-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=700&h=500&fit=crop&q=80"
                alt="Child playing educational games on tablet"
                width={700}
                height={500}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white text-sm font-medium">
                  MindQuest games adapt in real-time to each child&apos;s level
                </p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                See It <span className="gradient-text">In Action</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Watch how a typical MindQuest session unfolds. Your child
                interacts with carefully designed games while our AI engine
                works quietly in the background, analyzing patterns and building
                a comprehensive cognitive profile.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Adaptive difficulty keeps children in the optimal challenge zone",
                  "Colorful, engaging interfaces designed for young users",
                  "Real-time data collection with zero interruption",
                  "Progress visible to parents through the dashboard",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-secondary-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckIcon className="w-3.5 h-3.5 text-secondary-600" />
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/#signup"
                className="gradient-btn inline-flex items-center gap-2"
              >
                Try Free Assessment
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50">
        <div className="container-max section-padding">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked{" "}
              <span className="gradient-text">Questions</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Everything you need to know about the MindQuest assessment
              process.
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
            Ready to Get Started?
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
            Join thousands of families discovering their children&apos;s unique
            potential. Your first assessment is completely free.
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
