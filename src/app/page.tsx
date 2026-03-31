import Image from "next/image";
import Link from "next/link";
import {
  BrainIcon,
  ChartIcon,
  PathIcon,
  ScienceIcon,
  TrackingIcon,
  ShieldIcon,
  ArrowRightIcon,
  CheckIcon,
  PlayIcon,
} from "@/components/Icons";
import { features, testimonials, stats } from "@/data/mockData";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  brain: BrainIcon,
  chart: ChartIcon,
  path: PathIcon,
  science: ScienceIcon,
  tracking: TrackingIcon,
  shield: ShieldIcon,
};

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero min-h-[90vh] flex items-center">
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-0 w-80 h-80 bg-secondary-200/20 rounded-full blur-3xl" />

        <div className="container-max section-padding relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 bg-primary-50 border border-primary-100 text-primary-700 text-sm font-medium px-4 py-2 rounded-full mb-6">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                Developed by the GATE Center
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Discover Your Child&apos;s{" "}
                <span className="gradient-text">Hidden Potential</span>{" "}
                Through Play
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                MindQuest uses AI-powered, game-based assessment to reveal your
                child&apos;s unique cognitive strengths, learning style, and
                untapped abilities — all while they&apos;re having fun.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link href="/#signup" className="gradient-btn inline-flex items-center justify-center gap-2">
                  Start Free Assessment
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
                <Link
                  href="/how-it-works"
                  className="gradient-btn-outline inline-flex items-center justify-center gap-2"
                >
                  <PlayIcon className="w-4 h-4" />
                  See How It Works
                </Link>
              </div>
              <div className="flex items-center gap-6 text-sm text-gray-500">
                <span className="flex items-center gap-1.5">
                  <CheckIcon className="w-4 h-4 text-secondary-500" />
                  Free to start
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckIcon className="w-4 h-4 text-secondary-500" />
                  No test anxiety
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckIcon className="w-4 h-4 text-secondary-500" />
                  Ages 4-14
                </span>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative hidden lg:block">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary-500/10">
                <Image
                  src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop&q=80"
                  alt="Children learning through interactive play"
                  width={800}
                  height={600}
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/20 to-transparent" />
              </div>
              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-secondary-100 flex items-center justify-center">
                  <BrainIcon className="w-6 h-6 text-secondary-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">97% Accuracy</p>
                  <p className="text-xs text-gray-500">Assessment precision</p>
                </div>
              </div>
              {/* Floating Card 2 */}
              <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-accent-100 flex items-center justify-center">
                  <span className="text-accent-600 font-bold text-lg">50K+</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Children</p>
                  <p className="text-xs text-gray-500">Assessed worldwide</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-y border-gray-100">
        <div className="container-max py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl sm:text-4xl font-bold gradient-text mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50">
        <div className="container-max section-padding">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why Parents &amp; Educators{" "}
              <span className="gradient-text">Choose MindQuest</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Built on decades of research in gifted education and cognitive
              development, MindQuest goes far beyond traditional assessment.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => {
              const Icon = iconMap[feature.icon];
              return (
                <div
                  key={feature.id}
                  className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-100 group"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Preview */}
      <section className="bg-white">
        <div className="container-max section-padding">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1588072432836-e10032774350?w=700&h=500&fit=crop&q=80"
                  alt="Child engaged in interactive learning"
                  width={700}
                  height={500}
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-gradient-primary rounded-xl p-5 text-white shadow-lg">
                <p className="text-2xl font-bold">30-45</p>
                <p className="text-sm opacity-90">minutes per session</p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Assessment That Feels Like{" "}
                <span className="gradient-text">Play</span>
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Children don&apos;t know they&apos;re being assessed — they just know
                they&apos;re having fun. Our games are designed by child psychologists
                and game designers to be genuinely engaging while collecting
                meaningful developmental data.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "No test anxiety or performance pressure",
                  "Games adapt to each child's level in real-time",
                  "Covers cognitive, creative, and social-emotional domains",
                  "Results available within 24 hours",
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
                href="/how-it-works"
                className="gradient-btn inline-flex items-center gap-2"
              >
                Learn More
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-50">
        <div className="container-max section-padding">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Trusted by{" "}
              <span className="gradient-text">Families &amp; Educators</span>
            </h2>
            <p className="text-gray-600 text-lg">
              See what parents and education professionals say about MindQuest.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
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
                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="signup" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 border-2 border-white rounded-full" />
          <div className="absolute bottom-10 right-10 w-60 h-60 border-2 border-white rounded-full" />
          <div className="absolute top-1/2 left-1/2 w-32 h-32 border-2 border-white rounded-full -translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="container-max section-padding relative z-10 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Unlock Your Child&apos;s Potential?
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
            Join over 50,000 families who have discovered their children&apos;s
            unique strengths with MindQuest. Start your free assessment today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="bg-white text-primary-600 font-semibold px-8 py-4 rounded-full hover:bg-gray-50 transition-colors inline-flex items-center justify-center gap-2 shadow-lg"
            >
              Start Free Assessment
              <ArrowRightIcon className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="border-2 border-white text-white font-semibold px-8 py-4 rounded-full hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2"
            >
              Request a Demo
            </a>
          </div>
          <p className="text-sm text-white/60 mt-6">
            No credit card required. Free assessment includes full report.
          </p>
        </div>
      </section>
    </>
  );
}
