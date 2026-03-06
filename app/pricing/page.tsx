import type { Metadata } from "next";
import Link from "next/link";
import ContourPattern from "@/components/ContourPattern";
import ScrollReveal from "@/components/ScrollReveal";
import SectionLabel from "@/components/SectionLabel";

export const metadata: Metadata = {
  title: "Pricing — Paavam AI",
  description:
    "Credits-based, multi-voice, cross-channel pricing. Start with 50 credits, scale to unlimited. Built for B2B distribution teams.",
};

const plans = [
  {
    name: "Starter",
    price: "$999",
    period: "/mo",
    description: "For teams starting to build a distribution motion.",
    credits: "50 credits / mo",
    voices: "2 voices",
    features: [
      "50 LinkedIn posts or 100 Reddit replies",
      "2 voice personas (exec or employee)",
      "Approval queue",
      "Brand safety guardrails",
      "Email support",
    ],
    cta: "Book a demo",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$1,999",
    period: "/mo",
    description: "For companies scaling multi-voice distribution.",
    credits: "125 credits / mo",
    voices: "Up to 5 voices",
    features: [
      "125 LinkedIn posts or 250 Reddit replies",
      "Up to 5 voice personas",
      "LinkedIn + Reddit workflows",
      "Human QA layer",
      "Basic reporting dashboard",
      "Slack support",
    ],
    cta: "Book a demo",
    highlighted: true,
  },
  {
    name: "Scale",
    price: "$3,999",
    period: "/mo",
    description: "For orgs running company-wide distribution programs.",
    credits: "300 credits / mo",
    voices: "Up to 10 voices",
    features: [
      "300 LinkedIn posts or 600 Reddit replies",
      "Up to 10 voice personas",
      "Full channel orchestration",
      "Advanced reporting + ICP tracking",
      "Dedicated success manager",
      "Priority support",
    ],
    cta: "Book a demo",
    highlighted: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Custom contracts for large-scale distribution operations.",
    credits: "Unlimited credits",
    voices: "10+ voices",
    features: [
      "Custom credit volume",
      "10+ voice personas",
      "Custom reporting + SLAs",
      "Security review + SSO",
      "Dedicated engineering support",
      "Quarterly business reviews",
    ],
    cta: "Contact us",
    highlighted: false,
  },
];

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 text-orange-500 shrink-0 mt-0.5">
      <path d="M3 8l3 3 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export default function PricingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-orange-500 pt-32 pb-20 overflow-hidden">
        <ContourPattern opacity={0.1} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-white/70 border border-white/20 rounded-full px-3 py-1.5 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
            Pricing
          </div>
          <h1 className="font-serif text-5xl lg:text-6xl font-bold text-white leading-[1.08] mb-5">
            Credits-based. Multi-voice. Cross-channel.
          </h1>
          <p className="text-white/75 text-xl leading-relaxed">
            1 credit = 1 LinkedIn post.&nbsp;&nbsp;0.5 credit = 1 Reddit post / reply.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="bg-[#fafaf8] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {plans.map((plan, i) => (
              <ScrollReveal key={plan.name} delay={i * 0.1}>
                <div
                  className={`relative rounded-2xl border p-7 flex flex-col h-full ${
                    plan.highlighted
                      ? "bg-orange-500 border-orange-400 shadow-xl shadow-orange-500/25"
                      : "bg-white border-stone-200 hover:border-orange-200 hover:shadow-md"
                  } transition-all duration-300`}
                >
                  {plan.highlighted && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="inline-block text-[10px] font-bold uppercase tracking-widest bg-white text-orange-500 rounded-full px-3 py-1 shadow-sm">
                        Most popular
                      </span>
                    </div>
                  )}

                  <div className="mb-6">
                    <p
                      className={`text-sm font-bold mb-1 ${
                        plan.highlighted ? "text-white/80" : "text-stone-500"
                      }`}
                    >
                      {plan.name}
                    </p>
                    <div className="flex items-end gap-1 mb-2">
                      <span
                        className={`font-serif text-4xl font-bold leading-none ${
                          plan.highlighted ? "text-white" : "text-[#1a1a1a]"
                        }`}
                      >
                        {plan.price}
                      </span>
                      {plan.period && (
                        <span
                          className={`text-sm mb-1 ${
                            plan.highlighted ? "text-white/60" : "text-stone-400"
                          }`}
                        >
                          {plan.period}
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-xs leading-relaxed ${
                        plan.highlighted ? "text-white/70" : "text-stone-500"
                      }`}
                    >
                      {plan.description}
                    </p>
                  </div>

                  {/* Credits + voices badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {[plan.credits, plan.voices].map((badge) => (
                      <span
                        key={badge}
                        className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border ${
                          plan.highlighted
                            ? "bg-white/15 border-white/20 text-white"
                            : "bg-orange-50 border-orange-100 text-orange-600"
                        }`}
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  {/* Features */}
                  <ul className="space-y-2.5 mb-8 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            plan.highlighted ? "text-white/70" : "text-orange-500"
                          }`}
                        >
                          <path
                            d="M3 8l3 3 7-7"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span
                          className={`text-sm ${
                            plan.highlighted ? "text-white/80" : "text-stone-600"
                          }`}
                        >
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link
                    href="/book-a-demo"
                    className={`block text-center py-3 rounded-full text-sm font-semibold transition-all ${
                      plan.highlighted
                        ? "bg-white text-orange-600 hover:bg-orange-50"
                        : "bg-orange-500 text-white hover:bg-orange-600"
                    } shadow-sm hover:-translate-y-px`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Credit explainer */}
      <section className="bg-white py-20 border-y border-stone-100">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <SectionLabel>How credits work</SectionLabel>
            <h2 className="font-serif text-3xl font-bold text-[#1a1a1a] mb-10 leading-tight">
              Simple math, flexible output.
            </h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                label: "1 credit",
                desc: "LinkedIn post (exec or employee voice)",
                icon: "LI",
              },
              {
                label: "0.5 credit",
                desc: "Reddit reply or thread post",
                icon: "RE",
              },
              {
                label: "Credits roll over",
                desc: "Unused credits roll to the next month on annual plans",
                icon: "↻",
              },
            ].map((item, i) => (
              <ScrollReveal key={item.label} delay={i * 0.1}>
                <div className="bg-[#fafaf8] border border-stone-200 rounded-2xl p-6 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 text-sm font-bold flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-serif font-bold text-[#1a1a1a] mb-1">{item.label}</p>
                    <p className="text-sm text-stone-500">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#fafaf8] py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <SectionLabel>FAQ</SectionLabel>
            <h2 className="font-serif text-3xl font-bold text-[#1a1a1a] mb-10">
              Common questions.
            </h2>
          </ScrollReveal>
          <div className="space-y-6">
            {[
              {
                q: "What counts as a 'voice'?",
                a: "A voice is a calibrated persona — typically an exec or employee. Each voice gets its own tone rules, writing style, and approval path.",
              },
              {
                q: "Can I use credits across both channels?",
                a: "Yes. Credits are shared across LinkedIn and Reddit. You decide how to allocate based on your goals each month.",
              },
              {
                q: "Do I need to publish everything that Paavam generates?",
                a: "No. You approve every piece before it ships. Credits are only consumed when content enters the approval queue — not when it's published.",
              },
              {
                q: "What happens if I need more credits mid-month?",
                a: "You can purchase additional credit blocks at any time, or upgrade your plan. We won't stop your workflow mid-campaign.",
              },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.06}>
                <div className="border-b border-stone-200 pb-6">
                  <p className="font-serif font-bold text-[#1a1a1a] mb-2">{item.q}</p>
                  <p className="text-sm text-stone-500 leading-relaxed">{item.a}</p>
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
              Not sure which plan is right?
            </h2>
            <p className="text-white/75 text-lg mb-8">
              Talk to us. We&apos;ll scope the right setup based on your team size, voice count, and
              channel goals.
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
