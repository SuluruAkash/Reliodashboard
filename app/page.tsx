import type { Metadata } from "next";
import Link from "next/link";
import ContourPattern from "@/components/ContourPattern";
import HeroSlider from "@/components/HeroSlider";
import ScrollReveal from "@/components/ScrollReveal";
import SectionLabel from "@/components/SectionLabel";
import FeatureCard from "@/components/FeatureCard";
import ContextIngestionDiagram from "@/components/ContextIngestionDiagram";

export const metadata: Metadata = {
  title: "Paavam AI — Pipeline-driving content for B2B Teams",
  description:
    "Paavam AI turns your company context into a high-signal LinkedIn + Reddit content engine. Channel-native agents + human QA, orchestrated into a repeatable publishing workflow.",
};

// ─── Icons ────────────────────────────────────────────────────────────────────
function IconIngestion() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 text-orange-500">
      <path d="M3 4h14M3 10h10M3 16h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="16" cy="14" r="3" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M16 13v2M15 14h2" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
    </svg>
  );
}
function IconOrchestration() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 text-orange-500">
      <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M10 3V1M10 19v-2M3 10H1M19 10h-2M5.05 5.05 3.64 3.64M16.36 16.36l-1.41-1.41M5.05 14.95l-1.41 1.41M16.36 3.64l-1.41 1.41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}
function IconVoice() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 text-orange-500">
      <path d="M9 3H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4l3 3V4l-3-1Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M15 8c1 0 2 1 2 2s-1 2-2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}
function IconGuardrails() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 text-orange-500">
      <path d="M10 2L4 5v5c0 3.86 2.56 7.48 6 8.93C14.44 17.48 17 13.86 17 10V5l-7-3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M7 10l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// ─── Chart placeholder ────────────────────────────────────────────────────────
function ChartPlaceholder() {
  const bars = [40, 65, 52, 80, 60, 90, 75, 100, 85, 95, 72, 88];
  return (
    <div className="flex items-end gap-1.5 h-20">
      {bars.map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm bg-orange-400/80"
          style={{ height: `${h}%`, opacity: 0.5 + (i / bars.length) * 0.5 }}
        />
      ))}
    </div>
  );
}

// ─── Approval queue item ──────────────────────────────────────────────────────
function QueueItem({
  title,
  channel,
  badge,
  badgeColor,
}: {
  title: string;
  channel: string;
  badge: string;
  badgeColor: string;
}) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-stone-100 last:border-0">
      <div>
        <p className="text-sm font-medium text-[#1a1a1a] leading-snug">{title}</p>
        <p className="text-xs text-stone-400 mt-0.5">{channel}</p>
      </div>
      <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full ${badgeColor}`}>
        {badge}
      </span>
    </div>
  );
}

// ─── Home Page ────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* ── 1. HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen bg-orange-500 flex items-center pt-24 pb-16 overflow-hidden">
        <ContourPattern opacity={0.12} />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600/40 via-transparent to-orange-800/20 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-white/70 border border-white/20 rounded-full px-3 py-1.5 mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-white/60 animate-pulse" />
                Distribution Layer
              </div>

              <h1 className="font-serif text-[2.6rem] lg:text-[2.6rem] xl:text-[2.6rem] font-bold text-white leading-[1.1] tracking-tight mb-6">
                Pipeline-driving content —<br/>
                across exec + employee<br/>
                voices.
              </h1>

              <p className="text-white/75 text-lg leading-relaxed max-w-lg mb-10">
                Paavam AI turns your company context into a high-signal LinkedIn + Reddit content
                engine. Channel-native agents + human QA, orchestrated into a repeatable publishing
                workflow.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/book-a-demo"
                  className="px-7 py-3.5 rounded-full bg-white text-orange-600 font-semibold text-sm hover:bg-orange-50 transition-all shadow-lg shadow-orange-900/30 hover:-translate-y-px"
                >
                  Book a demo
                </Link>
                <Link
                  href="/how-it-works"
                  className="px-7 py-3.5 rounded-full bg-white/10 border border-white/25 text-white font-semibold text-sm hover:bg-white/20 transition-all"
                >
                  See how it works
                </Link>
              </div>
            </div>

            {/* Right — sliding hero */}
            <div className="flex justify-center lg:justify-end">
              <HeroSlider />
            </div>
          </div>
        </div>
      </section>

      {/* ── 1b. STATS STRIP ─────────────────────────────────────────────────── */}
      <section className="bg-white border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-stone-100">
            {/* Left: trust line */}
            <div className="py-8 pr-0 md:pr-10 flex items-center">
              <p className="text-sm text-stone-400 leading-relaxed">
                Trusted by B2B founders and growth teams building pipeline through distribution.
              </p>
            </div>

            {/* Stat 1 */}
            <div className="py-8 md:px-10 flex flex-col justify-center">
              <p className="font-serif text-4xl font-bold text-[#1a1a1a] leading-none mb-1.5">
                1,500<span className="text-orange-500">+</span>
              </p>
              <p className="text-sm text-stone-400">Companies analysed</p>
            </div>

            {/* Stat 2 */}
            <div className="py-8 md:px-10 flex flex-col justify-center">
              <p className="font-serif text-4xl font-bold text-[#1a1a1a] leading-none mb-1.5">
                18,000<span className="text-orange-500">+</span>
              </p>
              <p className="text-sm text-stone-400">Keywords monitored</p>
            </div>

            {/* Stat 3 */}
            <div className="py-8 md:pl-10 flex flex-col justify-center">
              <p className="font-serif text-4xl font-bold text-[#1a1a1a] leading-none mb-1.5">
                &lt;5 <span className="text-orange-500 text-2xl font-semibold">min</span>
              </p>
              <p className="text-sm text-stone-400">Setup time</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. FEATURE GRID ─────────────────────────────────────────────────── */}
      <section className="bg-[#fafaf8] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <SectionLabel>Core capabilities</SectionLabel>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#1a1a1a] mb-4 max-w-xl leading-tight">
              The full stack for B2B distribution.
            </h2>
            <p className="text-stone-500 text-lg mb-14 max-w-lg">
              Every layer your team needs — from signal to ship.
            </p>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                number: "[001]",
                title: "Context ingestion",
                description: "Turn company knowledge into structured inputs.",
                icon: <IconIngestion />,
              },
              {
                number: "[002]",
                title: "Agent orchestration",
                description: "Specialized workflows per channel and persona.",
                icon: <IconOrchestration />,
              },
              {
                number: "[003]",
                title: "Multi-voice output",
                description: "Exec + employee content calibrated to voice.",
                icon: <IconVoice />,
              },
              {
                number: "[004]",
                title: "Guardrails + QA",
                description: "Brand safety + human-in-the-loop review.",
                icon: <IconGuardrails />,
              },
            ].map((card, i) => (
              <ScrollReveal key={card.title} delay={i * 0.1}>
                <FeatureCard {...card} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3b. CONTEXT INGESTION ───────────────────────────────────────────── */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <SectionLabel>Context ingestion</SectionLabel>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#1a1a1a] leading-tight mb-4 max-w-2xl">
              Everything your agent needs to know — in one brain.
            </h2>
            <p className="text-stone-500 text-lg leading-relaxed max-w-xl mb-16">
              Paavam AI ingests your company data, GTM priorities, and meeting signals into a
              structured context graph. The more it learns, the sharper the content gets.
            </p>
          </ScrollReveal>

          <ContextIngestionDiagram />
        </div>
      </section>

      {/* ── 4. CHANNEL STRATEGY ─────────────────────────────────────────────── */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left: copy */}
            <ScrollReveal>
              <SectionLabel>Channel strategy</SectionLabel>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#1a1a1a] leading-tight mb-5">
                LinkedIn builds trust.<br />Reddit captures intent.
              </h2>
              <p className="text-stone-500 text-lg leading-relaxed">
                We run a dual-channel engine that compounds credibility on LinkedIn and converts
                demand on Reddit — across exec + employee voices.
              </p>
            </ScrollReveal>

            {/* Right: two channel cards */}
            <div className="space-y-4">
              {[
                {
                  channel: "LinkedIn",
                  tagline: "Narrative + distribution",
                  color: "border-blue-200 bg-blue-50/50",
                  accent: "text-blue-600",
                  icon: (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-blue-600">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  ),
                  bullets: [
                    "Executive POV + category narrative",
                    "Employee-led amplification (EGC) across the org",
                    "Designed to trigger ICP replies and warm intros",
                  ],
                },
                {
                  channel: "Reddit",
                  tagline: "Demand + conversations",
                  color: "border-orange-200 bg-orange-50/50",
                  accent: "text-orange-600",
                  icon: (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-orange-600">
                      <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
                    </svg>
                  ),
                  bullets: [
                    "High-intent threads where buyers self-identify",
                    "Community-native replies that build trust (no spam)",
                    "Drives qualified clicks, demos, and direct messages",
                  ],
                },
              ].map((item, i) => (
                <ScrollReveal key={item.channel} delay={i * 0.15}>
                  <div className={`rounded-2xl border p-6 ${item.color}`}>
                    <div className="flex items-center gap-3 mb-4">
                      {item.icon}
                      <div>
                        <p className="text-sm font-bold text-[#1a1a1a]">{item.channel}</p>
                        <p className={`text-xs font-medium ${item.accent}`}>{item.tagline}</p>
                      </div>
                    </div>
                    <ul className="space-y-2.5">
                      {item.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-stone-600">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. PIPELINE STRATEGY ────────────────────────────────────────────── */}
      <section className="bg-[#fafaf8] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <SectionLabel>Pipeline strategy</SectionLabel>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#1a1a1a] leading-tight mb-5 max-w-xl">
              A pipeline engine, not a posting tool.
            </h2>
            <p className="text-stone-500 text-lg max-w-xl mb-14">
              Paavam AI orchestrates research → content → distribution with guardrails, so every
              post has a job to do.
            </p>
          </ScrollReveal>

          {/* 3-step strip */}
          <div className="grid md:grid-cols-3 gap-4 mb-10">
            {[
              { num: "[001]", label: "Signal extraction" },
              { num: "[002]", label: "Narrative packaging" },
              { num: "[003]", label: "Distribution loops" },
            ].map((step, i) => (
              <ScrollReveal key={step.num} delay={i * 0.12}>
                <div className="relative bg-white border border-stone-200/70 rounded-2xl p-8 overflow-hidden group hover:border-orange-200 transition-colors">
                  {/* large number bg */}
                  <span className="absolute -top-2 -right-2 text-7xl font-black text-stone-50 select-none pointer-events-none group-hover:text-orange-50 transition-colors">
                    {i + 1}
                  </span>
                  <p className="text-[11px] font-mono text-orange-400 tracking-widest mb-4 relative">
                    {step.num}
                  </p>
                  <p className="font-serif text-xl font-bold text-[#1a1a1a] relative">{step.label}</p>
                  {/* connector */}
                  {i < 2 && (
                    <div className="hidden md:block absolute -right-2 top-1/2 -translate-y-1/2 z-10">
                      <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-orange-300">
                        <path d="M4 8h8M9 5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <p className="text-sm text-stone-400 flex items-center gap-2">
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-orange-400 shrink-0">
                <path d="M8 2L4 5v4c0 2.6 1.7 5 4 5.9C11.3 14 13 11.6 13 9V5L8 2Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
                <path d="M6 8l1.5 1.5L10 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Human-in-the-loop review for accuracy, tone, and brand safety.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── 6. HOW IT WORKS ─────────────────────────────────────────────────── */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <SectionLabel>How it works</SectionLabel>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#1a1a1a] leading-tight mb-14 max-w-xl">
              From context to conversations.
            </h2>
          </ScrollReveal>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Steps */}
            <div className="space-y-6">
              {[
                {
                  num: "[001]",
                  title: "Build the context graph",
                  desc: "Map ICP, positioning, category, and competitive landscape into a structured view.",
                },
                {
                  num: "[002]",
                  title: "Generate channel-native content",
                  desc: "LinkedIn and Reddit get distinct workflows, formats, and guardrails.",
                },
                {
                  num: "[003]",
                  title: "Approve + ship across voices",
                  desc: "Publishing-ready outputs across exec + employees.",
                },
              ].map((step, i) => (
                <ScrollReveal key={step.num} delay={i * 0.12}>
                  <div className="flex gap-5">
                    <div className="w-10 h-10 rounded-full bg-orange-50 border border-orange-100 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-[11px] font-bold text-orange-500">{i + 1}</span>
                    </div>
                    <div>
                      <p className="text-[11px] font-mono text-orange-400 tracking-widest mb-1">{step.num}</p>
                      <h3 className="font-serif text-xl font-bold text-[#1a1a1a] mb-2">{step.title}</h3>
                      <p className="text-stone-500 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Approval queue card */}
            <ScrollReveal delay={0.2}>
              <div className="bg-[#fafaf8] border border-stone-200 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-5">
                  <p className="text-sm font-semibold text-[#1a1a1a]">Approval Queue</p>
                  <span className="text-xs font-mono text-orange-400 bg-orange-50 border border-orange-100 rounded-full px-2.5 py-1">
                    3 pending
                  </span>
                </div>
                <QueueItem
                  title="Why our category is broken — a CEO thread"
                  channel="LinkedIn · Exec voice"
                  badge="Ready for review"
                  badgeColor="bg-emerald-100 text-emerald-700"
                />
                <QueueItem
                  title="How we cut onboarding time in half (team post)"
                  channel="LinkedIn · Employee voice"
                  badge="Voice matched"
                  badgeColor="bg-blue-100 text-blue-700"
                />
                <QueueItem
                  title="Re: What tools do you use for B2B distribution?"
                  channel="Reddit · r/b2bmarketing"
                  badge="Community-safe"
                  badgeColor="bg-amber-100 text-amber-700"
                />
                <div className="mt-5 pt-4 border-t border-stone-100 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
                  <span className="text-xs text-stone-400">Awaiting your approval to ship</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── 7. REPORTING TEASER ─────────────────────────────────────────────── */}
      <section className="bg-[#fafaf8] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Dashboard card */}
            <ScrollReveal direction="left">
              <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6">
                <div className="flex items-center justify-between mb-5">
                  <p className="text-sm font-semibold text-[#1a1a1a]">Distribution report</p>
                  <span className="text-xs text-stone-400">Last 30 days</span>
                </div>
                <ChartPlaceholder />
                <div className="mt-6 grid grid-cols-3 gap-4">
                  {[
                    { label: "ICP replies", value: "148", delta: "+24%" },
                    { label: "Demos booked", value: "31", delta: "+18%" },
                    { label: "Traffic", value: "6.2k", delta: "+41%" },
                  ].map((m) => (
                    <div key={m.label} className="text-center">
                      <p className="font-serif text-2xl font-bold text-[#1a1a1a]">{m.value}</p>
                      <p className="text-[10px] text-stone-400 mt-0.5">{m.label}</p>
                      <p className="text-[10px] text-emerald-600 font-semibold">{m.delta}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Copy */}
            <ScrollReveal direction="right">
              <SectionLabel>Reporting</SectionLabel>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#1a1a1a] leading-tight mb-5">
                See what shipped. See what it drove.
              </h2>
              <p className="text-stone-500 text-lg leading-relaxed">
                Track output and outcomes across channels — engagement, ICP replies, clicks, and
                meetings booked.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── 8. FINAL CTA ────────────────────────────────────────────────────── */}
      <section className="relative bg-orange-500 py-28 overflow-hidden">
        <ContourPattern opacity={0.1} />
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600/30 via-transparent to-orange-900/20 pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-5xl lg:text-6xl font-bold text-white leading-[1.08] mb-6">
              Build a system. Not a content sprint.
            </h2>
            <p className="text-white/75 text-xl leading-relaxed max-w-2xl mx-auto mb-10">
              If you want consistent buyer-facing distribution across the whole company, Paavam AI
              is the orchestration layer.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/book-a-demo"
                className="px-8 py-4 rounded-full bg-white text-orange-600 font-semibold hover:bg-orange-50 transition-all shadow-lg shadow-orange-900/30 hover:-translate-y-px"
              >
                Book a demo
              </Link>
              <Link
                href="/how-it-works"
                className="px-8 py-4 rounded-full bg-white/10 border border-white/30 text-white font-semibold hover:bg-white/20 transition-all"
              >
                See how it works
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}


