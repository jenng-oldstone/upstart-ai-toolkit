import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Compass, Sparkles, Target, Users } from "lucide-react";

const tools = [
  {
    name: "Reflect",
    subtitle: "Bias & decision support",
    color: "#8a46a8",
    bg: "#f3ecf6",
    icon: Sparkles,
    link: "https://chatgpt.com/g/g-6932059a5c488191a52419d3b379fd44-bias-interrupter",
    desc: "Spot bias, surface assumptions, and strengthen decisions with practical, nonjudgmental guidance.",
    use: "Review language, hiring materials, plans, or decisions for blind spots and more inclusive alternatives.",
  },
  {
    name: "Guide",
    subtitle: "People & culture concierge",
    color: "#00aae7",
    bg: "#e5f6fd",
    icon: Users,
    link: "https://chatgpt.com/g/g-6930a33ac5dc8191bc8a13bccb8f3f57-upstart-s-people-culture-concierge",
    desc: "Get clear, confidential guidance on policies, benefits, PTO, culture norms, and internal people processes.",
    use: "Find accurate, trusted guidance grounded in approved documentation and people-process norms.",
  },
  {
    name: "Amplify",
    subtitle: "Testimonial matching & storytelling",
    color: "#e2056f",
    bg: "#fce6f1",
    icon: Compass,
    link: "https://chatgpt.com/g/g-p-692dc04fa3448191bf6c18ae139f1229-testimonial-bank-consult/project?tab=chats",
    desc: "Find authentic testimonials and turn them into stronger grant, marketing, and communications materials.",
    use: "Match the right story or quote to a specific audience, message, or communications goal.",
  },
  {
    name: "Match",
    subtitle: "Prospect research & funder alignment",
    color: "#009594",
    bg: "#e5f4f3",
    icon: Target,
    link: "https://chatgpt.com/g/g-692eee624a9081918728b6023e399437-upstart-prospect-research-tool",
    desc: "Identify aligned funders and generate structured profiles, fit analysis, and outreach-ready recommendations.",
    use: "Research prospects, compare alignment, and prepare tailored talking points for leadership or board outreach.",
  },
];

const chooser = [
  { label: "Improve the thinking", value: "Reflect", color: "#8a46a8" },
  { label: "Clarify the policy", value: "Guide", color: "#00aae7" },
  { label: "Strengthen the story", value: "Amplify", color: "#e2056f" },
  { label: "Find the fit", value: "Match", color: "#009594" },
];

const pillars = [
  "Built around real workflows, not generic chat",
  "Designed across departments through the UpStart Staff AI Fellowship",
  "Grounded in ethical AI use and practical implementation",
  "Structured as a connected toolkit, not four isolated tools",
];

export default function ToolkitPage() {
  return (
    <div className="min-h-screen bg-[#f8fafb] text-slate-900">
      <section className="px-6 pt-10 pb-6">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-sm">
          <div className="bg-gradient-to-r from-[#00374b] via-[#00aae7] to-[#009594] px-8 py-12 text-white md:px-12 md:py-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mx-auto max-w-4xl"
            >
              <div className="mb-4 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur">
                Built through UpStart&apos;s Staff AI Fellowship
              </div>
              <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
                UpStart AI Toolkit
              </h1>
              <p className="mt-4 text-lg md:text-2xl">
                Reflect. Guide. Amplify. Match.
              </p>
              <p className="mt-5 max-w-3xl text-base leading-7 text-white/90 md:text-lg">
                Four purpose-built AI services to help teams make better decisions,
                navigate internal systems, tell stronger stories, and connect with
                the right opportunities.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#tools"
                  className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5"
                >
                  Explore the toolkit
                </a>
                <a
                  href="#chooser"
                  className="rounded-2xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  Find the right tool
                </a>
              </div>
            </motion.div>
          </div>

          <div className="grid gap-8 px-8 py-10 md:grid-cols-[1.3fr,0.7fr] md:px-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                About the toolkit
              </p>
              <p className="mt-3 text-base leading-7 text-slate-700 md:text-lg">
                The UpStart AI Toolkit grew out of UpStart&apos;s Staff AI Fellowship,
                a cross-departmental initiative designed to turn promising AI
                prototypes into practical, shareable tools. What began as an
                internal effort to improve repeatable workflows evolved into a set
                of real services shaped by staff, grounded in ethical AI design,
                and intended to strengthen both internal operations and leadership
                in the nonprofit sector.
              </p>
            </div>
            <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                Why this works
              </p>
              <div className="mt-4 space-y-3">
                {pillars.map((item) => (
                  <div key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
                    <div className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#f58220]" />
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="tools" className="px-6 py-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Explore all four
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
              A connected suite of services
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {tools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <motion.a
                  key={tool.name}
                  href={tool.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="group rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
                >
                  <div
                    className="inline-flex h-14 w-14 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: tool.bg, color: tool.color }}
                  >
                    <Icon className="h-7 w-7" />
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium" style={{ color: tool.color }}>
                        {tool.subtitle}
                      </p>
                      <h3 className="mt-1 text-2xl font-semibold text-slate-900">
                        UpStart {tool.name}
                      </h3>
                    </div>
                    <ArrowRight className="mt-1 h-5 w-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-slate-700" />
                  </div>
                  <p className="mt-4 text-base leading-7 text-slate-700">{tool.desc}</p>
                  <div
                    className="mt-5 rounded-2xl p-4 text-sm leading-6"
                    style={{ backgroundColor: tool.bg }}
                  >
                    <span className="font-semibold text-slate-900">Use this when:</span>{" "}
                    <span className="text-slate-700">{tool.use}</span>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: tool.color }}>
                    Open {tool.name}
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      <section id="chooser" className="px-6 py-8">
        <div className="mx-auto max-w-6xl rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm md:p-10">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Not sure where to begin?
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
              Start with the task in front of you
            </h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {chooser.map((item) => (
              <div key={item.value} className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
                <div className="h-2 w-14 rounded-full" style={{ backgroundColor: item.color }} />
                <p className="mt-4 text-sm text-slate-500">{item.label}</p>
                <p className="mt-2 text-xl font-semibold text-slate-900">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-8 pb-12">
        <div className="mx-auto max-w-6xl rounded-[32px] border border-slate-200 bg-[#00374b] p-8 text-white shadow-sm md:p-10">
          <div className="grid gap-8 md:grid-cols-[1.2fr,0.8fr] md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
                Part of a larger initiative
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
                From experimentation to implementation
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-7 text-white/85">
                These services represent the next chapter of UpStart&apos;s AI
                leadership: moving from early experimentation to responsible,
                practical tools shaped by staff and designed for real work.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <a
                href="#tools"
                className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5"
              >
                Explore all four
              </a>
              <a
                href="#chooser"
                className="rounded-2xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                Start with a task
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
