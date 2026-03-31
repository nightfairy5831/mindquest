import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  GlobeIcon,
  UsersIcon,
  AwardIcon,
  TargetIcon,
} from "@/components/Icons";
import { teamMembers, stats } from "@/data/mockData";

export const metadata = {
  title: "About | MindQuest by GATE Center",
  description:
    "Learn about MindQuest and the GATE Center — the team of child psychologists, education researchers, and AI engineers behind the platform.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute top-20 right-10 w-80 h-80 bg-primary-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-0 w-72 h-72 bg-secondary-200/20 rounded-full blur-3xl" />

        <div className="container-max section-padding relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 bg-primary-50 border border-primary-100 text-primary-700 text-sm font-medium px-4 py-2 rounded-full mb-6">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
                Est. 2018 by the GATE Center
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Built by <span className="gradient-text">Experts</span> Who
                Believe in Every Child
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                MindQuest was born from a simple belief: every child has unique
                potential that deserves to be discovered and nurtured. We
                combine decades of research in gifted education with
                cutting-edge AI to make this vision a reality.
              </p>
            </div>

            <div className="relative hidden lg:block">
              <div className="rounded-2xl overflow-hidden shadow-2xl shadow-primary-500/10">
                <Image
                  src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&h=600&fit=crop&q=80"
                  alt="Diverse team of educators and researchers"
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

      {/* Stats */}
      <section className="bg-white border-y border-gray-100">
        <div className="container-max py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl sm:text-4xl font-bold gradient-text mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-gray-500 font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white">
        <div className="container-max section-padding">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Our <span className="gradient-text">Story</span>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  MindQuest began in 2018 at the GATE (Gifted and Talented
                  Education) Center, where a team of child psychologists and
                  education researchers observed a critical gap: traditional
                  assessment methods were failing to capture the full spectrum
                  of children&apos;s abilities.
                </p>
                <p>
                  Traditional testing created anxiety, measured narrow skill
                  sets, and often missed the unique strengths that make each
                  child special. We knew there had to be a better way — one
                  that felt natural, comprehensive, and empowering.
                </p>
                <p>
                  By combining our deep expertise in cognitive development with
                  advances in AI and game design, we created MindQuest: a
                  platform where assessment feels like play, and every child
                  gets the recognition their unique abilities deserve.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=700&h=500&fit=crop&q=80"
                  alt="Children engaged in creative learning activities"
                  width={700}
                  height={500}
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-gradient-primary rounded-xl p-5 text-white shadow-lg">
                <p className="text-2xl font-bold">8+</p>
                <p className="text-sm opacity-90">Years of Research</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GATE Center Section */}
      <section id="gate-center" className="bg-gray-50">
        <div className="container-max section-padding">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              The <span className="gradient-text">GATE Center</span>
            </h2>
            <p className="text-gray-600 text-lg">
              The GATE (Gifted and Talented Education) Center is the research
              foundation behind MindQuest, dedicated to advancing how we
              identify and nurture children&apos;s potential.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <TargetIcon className="w-7 h-7 text-white" />,
                title: "Our Mission",
                description:
                  "To ensure every child's unique abilities are discovered, understood, and nurtured through evidence-based, accessible assessment.",
              },
              {
                icon: <GlobeIcon className="w-7 h-7 text-white" />,
                title: "Global Reach",
                description:
                  "Operating in 25+ countries, partnering with schools, governments, and families worldwide to democratize talent identification.",
              },
              {
                icon: <AwardIcon className="w-7 h-7 text-white" />,
                title: "Research-Driven",
                description:
                  "50+ published papers in peer-reviewed journals. Our methodology is built on decades of validated educational research.",
              },
              {
                icon: <UsersIcon className="w-7 h-7 text-white" />,
                title: "Expert Team",
                description:
                  "Child psychologists, AI engineers, game designers, and education researchers working together to transform assessment.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-5 mx-auto">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-white">
        <div className="container-max section-padding">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Meet the <span className="gradient-text">Team</span>
            </h2>
            <p className="text-gray-600 text-lg">
              The passionate experts behind MindQuest — dedicated to
              unlocking every child&apos;s potential.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="bg-gray-50 rounded-2xl p-6 border border-gray-100 text-center group hover:shadow-md transition-shadow"
              >
                <div className="w-24 h-24 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-5 group-hover:scale-105 transition-transform">
                  <span className="text-2xl font-bold text-white">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-sm text-primary-600 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50">
        <div className="container-max section-padding">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="gradient-text">Values</span>
            </h2>
            <p className="text-gray-600 text-lg">
              The principles that guide everything we build at MindQuest.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: "Every Child Matters",
                description:
                  "We believe every child has unique strengths that deserve recognition. Our platform is designed to find what makes each child special — not to rank or compare.",
              },
              {
                title: "Science First",
                description:
                  "Every feature in MindQuest is backed by peer-reviewed research. We don't guess — we measure, validate, and iterate based on evidence.",
              },
              {
                title: "Privacy & Trust",
                description:
                  "Children's data is sacred. We are COPPA-compliant, never sell data, never show ads, and give parents complete control over their family's information.",
              },
            ].map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
              >
                <div className="w-1 h-12 bg-gradient-primary rounded-full mb-5" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-white">
        <div className="container-max section-padding">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="gradient-text">Journey</span>
            </h2>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gray-200" />

              <div className="space-y-12">
                {[
                  {
                    year: "2018",
                    title: "GATE Center Founded",
                    desc: "Dr. Elena Foster establishes the GATE Center to research innovative assessment methods for gifted children.",
                  },
                  {
                    year: "2019",
                    title: "First Research Publication",
                    desc: "Landmark paper on game-based cognitive assessment published in the Journal of Educational Psychology.",
                  },
                  {
                    year: "2021",
                    title: "MindQuest Beta Launch",
                    desc: "First version of MindQuest deployed in 12 pilot schools with 500 children participating.",
                  },
                  {
                    year: "2023",
                    title: "AI Engine Upgrade",
                    desc: "Next-generation adaptive AI engine released, increasing assessment accuracy to 97%.",
                  },
                  {
                    year: "2025",
                    title: "Global Expansion",
                    desc: "MindQuest reaches 50,000+ children across 25 countries with 500+ school partnerships.",
                  },
                ].map((event) => (
                  <div key={event.year} className="relative flex gap-6 pl-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0 z-10">
                      <span className="text-xs font-bold text-white">
                        {event.year.slice(2)}
                      </span>
                    </div>
                    <div className="pb-2">
                      <p className="text-sm font-semibold text-primary-600 mb-1">
                        {event.year}
                      </p>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {event.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {event.desc}
                      </p>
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
            Join Our Mission
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
            Help us ensure every child&apos;s unique potential is discovered
            and nurtured. Start with a free MindQuest assessment today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/#signup"
              className="bg-white text-primary-600 font-semibold px-8 py-4 rounded-full hover:bg-gray-50 transition-colors inline-flex items-center justify-center gap-2 shadow-lg"
            >
              Start Free Assessment
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <a
              href="#"
              className="border-2 border-white text-white font-semibold px-8 py-4 rounded-full hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
