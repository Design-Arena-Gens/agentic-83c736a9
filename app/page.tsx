"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ServiceCard from "../components/ServiceCard";
import ProcessStep from "../components/ProcessStep";
import TestimonialCard from "../components/TestimonialCard";
import CaseStudyCard from "../components/CaseStudyCard";

const services = [
  {
    title: "AI-Powered Campaigns",
    description:
      "Predictive targeting and automation layers that find your next best customer across paid and organic channels.",
    bullets: ["Audience modeling", "Automated nurture journeys", "Real-time optimization"]
  },
  {
    title: "Full-Funnel Creative Studio",
    description:
      "Modular creative that adapts to every stage of the customer journey, powered by rapid experimentation.",
    bullets: ["Data-backed concepts", "Motion & interactive builds", "Landing page CRO"]
  },
  {
    title: "Growth Intelligence",
    description:
      "Dashboards, attribution, and revenue analytics that transform raw data into automated growth decisions.",
    bullets: ["Unified data warehouse", "Marketing mix modeling", "Board-ready reporting"]
  }
];

const process = [
  {
    title: "Dream Discovery",
    content:
      "Immersive workshops and data audits that surface your highest potential demand pockets within two weeks."
  },
  {
    title: "Find & Capture",
    content:
      "Launch multi-channel experiments with precise creative, messaging, and funnel hypotheses aligned to revenue."
  },
  {
    title: "Scale the Impact",
    content:
      "Operationalize what works with automation, enablement, and iterative creative refresh to keep momentum compounding."
  }
];

const testimonials = [
  {
    quote:
      "Dream Finds rebuilt our acquisition engine from the ground up. Pipeline doubled in 90 days and the board finally has clarity.",
    name: "Morgan Lee",
    role: "VP Growth, Nimbus Cloud",
    image: "/images/morgan.png"
  },
  {
    quote:
      "Their blend of creative intuition and analytics rigor is unmatched. We shipped 37 experiments in a single quarter.",
    name: "Priya Desai",
    role: "CMO, Lumen Labs",
    image: "/images/priya.png"
  },
  {
    quote:
      "We went from fragmented data to a living command center. Forecast accuracy jumped 28% and CAC dropped fast.",
    name: "Elliot Park",
    role: "CEO, HoloHealth",
    image: "/images/elliot.png"
  }
];

const caseStudies = [
  {
    title: "Nimbus Cloud",
    metric: "+124% Qualified Pipeline",
    summary:
      "Activated a multi-touch ABM program with predictive scoring, modular content, and sales enablement overlays.",
    tags: ["ABM", "B2B SaaS", "Revenue Ops"]
  },
  {
    title: "Lumen Labs",
    metric: "37 Net-New Experiments",
    summary:
      "Spun up a cross-functional growth pod, introduced weekly creative sprints, and optimized retention journeys.",
    tags: ["Product-Led Growth", "Experimentation", "Retention"]
  },
  {
    title: "HoloHealth",
    metric: "28% Forecast Accuracy Lift",
    summary:
      "Built a marketing data layer on top of their CDP with automated forecasting and dynamic spend reallocation.",
    tags: ["Healthcare", "Analytics", "Attribution"]
  }
];

const floatingShapes = [
  "bg-brand-500/30 top-24 left-12 h-48 w-48",
  "bg-orange-500/40 top-1/3 right-8 h-32 w-32",
  "bg-blue-400/20 bottom-24 left-1/3 h-40 w-40",
  "bg-emerald-400/20 bottom-12 right-1/4 h-28 w-28"
];

export default function Page() {
  const shapeVariants = useMemo(
    () =>
      floatingShapes.map((position, idx) => ({
        className: `pointer-events-none absolute rounded-full blur-3xl ${position}`,
        variants: {
          animate: {
            y: [0, idx % 2 === 0 ? -10 : 10, 0],
            x: [0, idx % 2 === 0 ? 10 : -10, 0],
            scale: [1, 1.05, 1],
            transition: {
              duration: 10 + idx * 2,
              repeat: Infinity
            }
          }
        }
      })),
    []
  );

  return (
    <main className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,#1e293b,transparent)]" />
      <div className="absolute inset-0 -z-20 bg-slate-950" />
      {shapeVariants.map(({ className, variants }, index) => (
        <motion.div
          key={index}
          className={className}
          initial={{ opacity: 0 }}
          animate="animate"
          variants={variants}
        />
      ))}
      <Navbar />
      <section className="mx-auto flex max-w-6xl flex-col items-center gap-16 px-6 pb-24 pt-28 text-center lg:flex-row lg:items-start lg:text-left">
        <div className="flex-1 space-y-10">
          <span className="inline-flex items-center rounded-full border border-white/10 px-4 py-2 text-sm uppercase tracking-widest text-white/70">
            Dream Finds Company
          </span>
          <h1 className="heading-gradient text-5xl font-semibold leading-tight sm:text-6xl lg:text-7xl">
            Transform bold dreams into measurable growth.
          </h1>
          <p className="text-lg text-white/70 sm:text-xl">
            We are a full-stack digital marketing collective helping frontier brands orchestrate unforgettable journeys—from the first impression to revenue realized.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="#connect"
              className="rounded-full bg-brand-500 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-400"
            >
              Book a discovery session
            </Link>
            <Link
              href="#case-studies"
              className="rounded-full border border-white/10 px-8 py-3 text-base font-semibold text-white transition hover:border-white/30"
            >
              Explore our impact
            </Link>
          </div>
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              { stat: "$68M", label: "Revenue influenced last year" },
              { stat: "37", label: "Growth experiments per quarter" },
              { stat: "14", label: "Markets activated globally" }
            ].map((item) => (
              <div key={item.label} className="rounded-3xl border border-white/10 bg-white/5 px-6 py-8 text-left">
                <dt className="text-sm uppercase tracking-wide text-white/50">{item.label}</dt>
                <dd className="mt-3 text-3xl font-semibold text-white">{item.stat}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex-1">
          <div className="glass-panel relative overflow-hidden rounded-[32px] p-8">
            <div className="absolute -right-10 top-8 h-24 w-24 rounded-full bg-orange-500/40 blur-2xl" />
            <div className="absolute -left-16 bottom-16 h-32 w-32 rounded-full bg-brand-500/30 blur-2xl" />
            <h2 className="mb-6 text-left text-2xl font-semibold">Your growth control tower</h2>
            <ul className="space-y-5 text-left text-white/80">
              <li>
                <span className="text-white">Signal Sprints:</span> Weekly experimentation cycles with shareable decision logs.
              </li>
              <li>
                <span className="text-white">Dream Data Layers:</span> Integrations and automation to break silos and accelerate ROI visibility.
              </li>
              <li>
                <span className="text-white">Find Labs:</span> Creative pods delivering on-brand motion, copy, and storytelling in days—not months.
              </li>
            </ul>
            <div className="mt-10 rounded-2xl border border-white/10 bg-black/30 p-6">
              <p className="text-sm uppercase text-white/50">Recent Wins</p>
              <div className="mt-4 space-y-3 text-left">
                <div className="flex items-baseline justify-between">
                  <span className="text-white">Nimbus Cloud</span>
                  <span className="text-brand-200 text-sm">+124% SQLs</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-white">HoloHealth</span>
                  <span className="text-brand-200 text-sm">-31% CAC</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-white">Lumen Labs</span>
                  <span className="text-brand-200 text-sm">+37 experiments</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="relative border-t border-white/10 bg-slate-950/40">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,#1f2937,transparent)]" />
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-16 flex items-end justify-between gap-10">
            <div>
              <h2 className="text-4xl font-semibold text-white sm:text-5xl">Obsessed with full-funnel mastery</h2>
              <p className="mt-4 max-w-2xl text-lg text-white/60">
                Dream Finds Company blends strategy, storytelling, and systems thinking to unlock exponential growth for ambitious teams.
              </p>
            </div>
            <Link
              href="#connect"
              className="rounded-full border border-white/20 px-6 py-2 text-sm font-semibold uppercase tracking-wide text-white/70 hover:border-white/40"
            >
              Talk to strategists
            </Link>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section
        id="process"
        className="border-t border-white/10 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-24 lg:flex-row lg:items-center">
          <div className="flex-1 space-y-6">
            <span className="text-sm uppercase tracking-widest text-white/50">How we move</span>
            <h2 className="text-4xl font-semibold text-white sm:text-5xl">Dream it. Find it. Scale it.</h2>
            <p className="text-lg text-white/70">
              We orchestrate growth as an ongoing experiment, unifying your marketing funnel through sharp hypotheses, creative breakthroughs, and tight revenue alignment.
            </p>
            <div className="grid gap-6 sm:grid-cols-3">
              {[
                { label: "Growth velocity", stat: "x3" },
                { label: "Team enablement hours", stat: "900+" },
                { label: "Creative assets launched", stat: "420" }
              ].map((item) => (
                <div key={item.label} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <p className="text-sm uppercase tracking-wide text-white/50">{item.label}</p>
                  <p className="mt-3 text-2xl font-semibold text-white">{item.stat}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 space-y-6">
            {process.map((step, index) => (
              <ProcessStep key={step.title} index={index + 1} {...step} />
            ))}
          </div>
        </div>
      </section>

      <section id="case-studies" className="border-t border-white/10 bg-slate-950/70">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-16 max-w-3xl">
            <span className="text-sm uppercase tracking-widest text-white/50">Case studies</span>
            <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Proof that scale can stay soulful</h2>
            <p className="mt-4 text-lg text-white/70">
              We embed with your team, co-create experiments, and stay until the dream is discovered—and measured.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {caseStudies.map((item) => (
              <CaseStudyCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section
        id="signals"
        className="border-y border-white/10 bg-[radial-gradient(circle_at_top,#1f2937,transparent)]"
      >
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <span className="text-sm uppercase tracking-[0.4em] text-white/50">Signals we monitor</span>
              <h2 className="text-4xl font-semibold text-white sm:text-5xl">A living pulse on your ecosystem</h2>
              <p className="text-lg text-white/70">
                With unified dashboards connected to every activation, you orchestrate campaigns with precision. We deliver automated reporting, real-time anomaly alerts, and actionable recommendations.
              </p>
              <ul className="space-y-4 text-white/80">
                <li>• Weekly lab reviews to align marketing, product, and revenue teams.</li>
                <li>• Always-on competitor and trend surveillance with generative insights.</li>
                <li>• Creative feedback loops blending human craft and AI velocity.</li>
              </ul>
            </div>
            <div className="glass-panel rounded-[32px] p-10">
              <h3 className="text-2xl font-semibold text-white">Growth Telemetry Stack</h3>
              <div className="mt-8 grid gap-6">
                {[
                  { name: "Dream Data Layer", detail: "ETL + attribution across paid, lifecycle, product" },
                  { name: "Find OS", detail: "Experiment backlog & prioritization engine" },
                  { name: "Creator Forge", detail: "Template library + dynamic asset generator" }
                ].map((item) => (
                  <div key={item.name} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                    <p className="text-sm uppercase tracking-wide text-white/50">{item.name}</p>
                    <p className="mt-3 text-base text-white/80">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-slate-950/90">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-16 text-center">
            <span className="text-sm uppercase tracking-widest text-white/50">Testimonials</span>
            <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">
              Partners who dreamt big and found more
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section id="connect" className="relative bg-[radial-gradient(circle_at_top,#202f4a,transparent)]">
        <div className="absolute inset-0 -z-10 bg-slate-950" />
        <div className="mx-auto max-w-5xl px-6 py-24">
          <div className="rounded-[40px] border border-white/10 bg-white/[0.08] p-10 shadow-2xl">
            <div className="grid gap-10 lg:grid-cols-5">
              <div className="space-y-5 lg:col-span-2">
                <span className="text-sm uppercase tracking-[0.35em] text-white/40">Let&apos;s collaborate</span>
                <h2 className="text-4xl font-semibold text-white">Co-create your next growth chapter.</h2>
                <p className="text-base text-white/70">
                  Share your goals and we&apos;ll craft a dream-to-find roadmap tailored to your audience, product, and ambitions.
                </p>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-brand-200">Response time</p>
                  <p className="text-lg text-white">Within 24 hours</p>
                </div>
              </div>
              <form className="space-y-4 lg:col-span-3">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-left text-sm font-medium text-white/70">
                    Name
                    <input
                      type="text"
                      placeholder="Morgan Lee"
                      className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-brand-400 focus:outline-none"
                    />
                  </label>
                  <label className="block text-left text-sm font-medium text-white/70">
                    Company
                    <input
                      type="text"
                      placeholder="Nimbus Cloud"
                      className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-brand-400 focus:outline-none"
                    />
                  </label>
                </div>
                <label className="block text-left text-sm font-medium text-white/70">
                  Email
                  <input
                    type="email"
                    placeholder="hello@dreamfinds.co"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-brand-400 focus:outline-none"
                  />
                </label>
                <label className="block text-left text-sm font-medium text-white/70">
                  What are you dreaming up?
                  <textarea
                    rows={4}
                    placeholder="We need a partner to launch an integrated campaign aligned to our Series B..."
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-brand-400 focus:outline-none"
                  />
                </label>
                <button
                  type="button"
                  className="w-full rounded-full bg-brand-500 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-400"
                >
                  Request collaboration blueprint
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
