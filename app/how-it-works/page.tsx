import type { Metadata } from "next";
import Link from "next/link";
import ContourPattern from "@/components/ContourPattern";
import ScrollReveal from "@/components/ScrollReveal";
import SectionLabel from "@/components/SectionLabel";

export const metadata: Metadata = {
  title: "How it works — Paavam AI",
  description:
    "From context ingestion to channel-native publishing. Paavam AI orchestrates exec + employee voices across LinkedIn and Reddit with guardrails and human QA.",
};

function StepCard({
  number,
  title,
  description,
  children,
}: {
  number: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="relative bg-white rounded-2xl border border-stone-200/70 p-8 overflow-hidden hover:border-orange-200 hover:shadow-md transition-all duration-300">
      <span className="absolute -bottom-4 -right-4 text-[9rem] font-black text-stone-50 leading-none select-none pointer-events-none">
        {number.replace(/[[\]]/g, "")}
      </span>
      <p className="text-[11px] font-mono text-orange-400 tracking-widest mb-4">{number}</p>
      <h3 className="font-serif text-2xl font-bold text-[#1a1a1a] mb-3">{title}</h3>
      <p className="text-stone-500 leading-relaxed mb-4 text-sm max-w-sm relative">{description}</p>
      {children}
    </div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block text-xs font-medium bg-orange-50 border border-orange-100 text-orange-600 rounded-full px-3 py-1 mr-2 mb-2">
      {children}
    </span>
  );
}

export default function HowItWorksPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-orange-500 pt-32 pb-20 overflow-hidden">
        <ContourPattern opacity={0.1} />
        <div className="absolute inset-0 bg-gradient-to-b from-orange-600/20 to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-white/70 border border-white/20 rounded-full px-3 py-1.5 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
            How it works
          </div>
          <h1 className="font-serif text-5xl lg:text-7xl font-bold text-white leading-[1.06] mb-6">
            Orchestrated from context to conversations.
          </h1>
          <p className="text-white/75 text-xl leading-relaxed max-w-2xl">
            Three phases. Two channels. Unlimited voices. One repeatable system.
          </p>
        </div>
      </section>

      {/* Phase 1: Inputs */}
      <section className="bg-[#fafaf8] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <SectionLabel>Phase one</SectionLabel>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#1a1a1a] mb-3 leading-tight">
              Inputs.
            </h2>
            <p className="text-stone-500 text-lg max-w-xl mb-14">
              Everything Paavam AI needs to build a high-fidelity content system for your company.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                num: "[001]",
                title: "Company context",
                desc: "Your positioning, ICP, competitive landscape, and messaging frameworks — ingested once, referenced continuously.",
                pills: ["ICP profile", "Positioning doc", "Competitive intel"],
              },
              {
                num: "[002]",
                title: "Voice calibration",
                desc: "Exec and employee voices are mapped independently. Writing samples, tone references, and persona rules shape every output.",
                pills: ["Exec voice", "Employee personas", "Tone rules"],
              },
              {
                num: "[003]",
                title: "Channel goals",
                desc: "LinkedIn targets and Reddit communities are mapped to pipeline stages — so content has a purpose before it's written.",
                pills: ["LinkedIn targets", "Subreddits", "Pipeline stage"],
              },
            ].map((item, i) => (
              <ScrollReveal key={item.num} delay={i * 0.1}>
                <StepCard number={item.num} title={item.title} description={item.desc}>
                  <div className="mt-2">
                    {item.pills.map((p) => (
                      <Pill key={p}>{p}</Pill>
                    ))}
                  </div>
                </StepCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Phase 2: Engine */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <SectionLabel>Phase two</SectionLabel>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#1a1a1a] mb-3 leading-tight">
              Engine.
            </h2>
            <p className="text-stone-500 text-lg max-w-xl mb-14">
              Specialized agent workflows per channel, per persona — with guardrails at every step.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-4">
            {/* LinkedIn workflow */}
            <ScrollReveal delay={0.1}>
              <div className="bg-[#fafaf8] border border-stone-200 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5 text-blue-600">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1a1a1a]">LinkedIn workflow</p>
                    <p className="text-xs text-blue-600 font-medium">Narrative + distribution</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    "Signal research — trending topics, ICP conversations, category moves",
                    "Hook generation calibrated to exec or employee voice",
                    "Post construction with narrative arc + engagement triggers",
                    "Brand safety + accuracy QA layer before human review",
                    "Multi-voice coordination across exec + employee queues",
                  ].map((step, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm text-stone-600">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-blue-100 text-blue-600 text-[10px] font-bold flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Reddit workflow */}
            <ScrollReveal delay={0.2}>
              <div className="bg-[#fafaf8] border border-stone-200 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-9 h-9 rounded-xl bg-orange-100 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5 text-orange-600">
                      <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1a1a1a]">Reddit workflow</p>
                    <p className="text-xs text-orange-600 font-medium">Demand + conversations</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    "High-intent thread monitoring across target subreddits",
                    "Buyer-intent classification — identify self-qualifying threads",
                    "Community-native reply generation (no promotional language)",
                    "Spam + authenticity checks before human review",
                    "Click + reply tracking back to pipeline outcomes",
                  ].map((step, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm text-stone-600">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-orange-100 text-orange-600 text-[10px] font-bold flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Guardrails callout */}
          <ScrollReveal delay={0.1}>
            <div className="mt-4 bg-orange-50 border border-orange-100 rounded-2xl p-6 flex items-start gap-4">
              <div className="w-9 h-9 rounded-xl bg-orange-100 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 text-orange-500">
                  <path d="M10 2L4 5v5c0 3.86 2.56 7.48 6 8.93C14.44 17.48 17 13.86 17 10V5l-7-3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                  <path d="M7 10l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-[#1a1a1a] mb-1">Guardrails + human QA</p>
                <p className="text-sm text-stone-600">
                  Every output passes brand safety, accuracy, and tone checks before reaching the
                  approval queue. Human review stays in the loop — you approve before anything ships.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Phase 3: Outputs */}
      <section className="bg-[#fafaf8] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <SectionLabel>Phase three</SectionLabel>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#1a1a1a] mb-3 leading-tight">
              Outputs.
            </h2>
            <p className="text-stone-500 text-lg max-w-xl mb-14">
              Publishing-ready content across every voice and channel — tracked back to pipeline.
            </p>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                label: "Exec posts",
                desc: "Category POV, market narrative, founder story. Ready to post with one approval.",
                badge: "LinkedIn",
                color: "bg-blue-50 text-blue-600",
              },
              {
                label: "Employee posts",
                desc: "Team-wide amplification with voice-matched content per contributor.",
                badge: "LinkedIn",
                color: "bg-blue-50 text-blue-600",
              },
              {
                label: "Reddit replies",
                desc: "Community-safe, value-first replies in threads where your buyers are searching.",
                badge: "Reddit",
                color: "bg-orange-50 text-orange-600",
              },
              {
                label: "Approval queue",
                desc: "A unified review interface. Approve, edit, or decline — nothing ships without you.",
                badge: "All channels",
                color: "bg-stone-100 text-stone-600",
              },
              {
                label: "Distribution report",
                desc: "Track what shipped, what got traction, and which posts drove replies and demos.",
                badge: "Reporting",
                color: "bg-emerald-50 text-emerald-600",
              },
              {
                label: "ICP tracking",
                desc: "Surface which posts triggered ICP replies, warm intros, and inbound intent.",
                badge: "Pipeline",
                color: "bg-purple-50 text-purple-600",
              },
            ].map((item, i) => (
              <ScrollReveal key={item.label} delay={i * 0.08}>
                <div className="bg-white border border-stone-200 rounded-2xl p-6 hover:border-orange-200 hover:shadow-md transition-all duration-300">
                  <span className={`inline-block text-[10px] font-semibold px-2.5 py-1 rounded-full mb-4 ${item.color}`}>
                    {item.badge}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#1a1a1a] mb-2">{item.label}</h3>
                  <p className="text-sm text-stone-500 leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-orange-500 py-24 overflow-hidden">
        <ContourPattern opacity={0.1} />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Ready to see it in action?
            </h2>
            <p className="text-white/75 text-lg mb-8">
              Book a demo and we&apos;ll walk through the system with your ICP and channel goals.
            </p>
            <Link
              href="/book-a-demo"
              className="inline-block px-8 py-4 rounded-full bg-white text-orange-600 font-semibold hover:bg-orange-50 transition-all shadow-lg shadow-orange-900/30"
            >
              Book a demo
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
