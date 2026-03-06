"use client";

import { useState } from "react";
import ContourPattern from "@/components/ContourPattern";
import ScrollReveal from "@/components/ScrollReveal";

type Channel = "LinkedIn" | "Reddit" | "Both";

interface FormState {
  name: string;
  email: string;
  company: string;
  website: string;
  icp: string;
  channels: Channel | "";
  notes: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
  icp?: string;
  channels?: string;
}

const INITIAL: FormState = {
  name: "",
  email: "",
  company: "",
  website: "",
  icp: "",
  channels: "",
  notes: "",
};

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function BookADemoPage() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function validate(): boolean {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) e.email = "Work email is required.";
    else if (!validateEmail(form.email)) e.email = "Enter a valid email address.";
    if (!form.company.trim()) e.company = "Company is required.";
    if (!form.icp.trim()) e.icp = "Tell us about your ICP.";
    if (!form.channels) e.channels = "Select at least one channel.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    // Stub: log payload
    await new Promise((res) => setTimeout(res, 900));
    console.log("Demo request payload:", form);
    setLoading(false);
    setSubmitted(true);
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  const inputBase =
    "w-full px-4 py-3 rounded-xl border text-sm bg-white transition-all outline-none focus:ring-2 focus:ring-orange-400/40 focus:border-orange-400 placeholder:text-stone-300";
  const inputNormal = `${inputBase} border-stone-200`;
  const inputError = `${inputBase} border-red-300 bg-red-50/30`;

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#fafaf8] flex items-center justify-center px-6 pt-20">
        <div className="max-w-lg w-full text-center">
          <div className="w-16 h-16 rounded-2xl bg-orange-100 flex items-center justify-center mx-auto mb-6">
            <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 text-orange-500">
              <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <h1 className="font-serif text-4xl font-bold text-[#1a1a1a] mb-4">You&apos;re on the list.</h1>
          <p className="text-stone-500 text-lg leading-relaxed mb-8">
            We&apos;ve received your request and will be in touch within one business day to schedule your
            demo.
          </p>
          <button
            onClick={() => { setForm(INITIAL); setSubmitted(false); }}
            className="px-6 py-3 rounded-full border border-stone-200 text-sm font-medium text-stone-600 hover:border-orange-300 hover:text-orange-600 transition-colors"
          >
            Submit another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-orange-500 pt-32 pb-20 overflow-hidden">
        <ContourPattern opacity={0.1} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-white/70 border border-white/20 rounded-full px-3 py-1.5 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
            Book a demo
          </div>
          <h1 className="font-serif text-5xl lg:text-6xl font-bold text-white leading-[1.08] mb-5">
            Tell us your ICP and channel goals.
          </h1>
          <p className="text-white/75 text-xl leading-relaxed max-w-xl">
            We&apos;ll walk through the full system with your specific context, channels, and voice setup.
          </p>
        </div>
      </section>

      {/* Form section */}
      <section className="bg-[#fafaf8] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-20 items-start">
            {/* Left: What to expect */}
            <div className="lg:col-span-2">
              <ScrollReveal direction="left">
                <h2 className="font-serif text-2xl font-bold text-[#1a1a1a] mb-6">
                  What to expect
                </h2>
                <div className="space-y-5">
                  {[
                    {
                      step: "01",
                      title: "30-minute walkthrough",
                      desc: "We demo the full system with your ICP and channel context loaded in.",
                    },
                    {
                      step: "02",
                      title: "Channel strategy review",
                      desc: "We map LinkedIn and Reddit workflows to your specific pipeline stage.",
                    },
                    {
                      step: "03",
                      title: "Voice setup overview",
                      desc: "We show you how exec and employee voice calibration works in practice.",
                    },
                    {
                      step: "04",
                      title: "Proposal + onboarding",
                      desc: "If it's a fit, we scope your pilot and get you into the system within a week.",
                    },
                  ].map((item) => (
                    <div key={item.step} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-500 text-xs font-bold flex items-center justify-center shrink-0">
                        {item.step}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#1a1a1a] mb-0.5">{item.title}</p>
                        <p className="text-xs text-stone-500 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Social proof mini */}
                <div className="mt-10 p-5 bg-white border border-stone-200 rounded-2xl">
                  <p className="text-xs text-stone-400 mb-3 font-medium uppercase tracking-wide">
                    Trusted by B2B teams at
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Acme Corp", "Foundry", "Rivian Co", "Stacklane"].map((n) => (
                      <span key={n} className="text-[10px] font-semibold bg-stone-100 text-stone-400 rounded-full px-2.5 py-1">
                        {n}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-3">
              <ScrollReveal direction="right">
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="bg-white border border-stone-200 rounded-2xl p-8 shadow-sm"
                >
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-semibold text-[#1a1a1a] mb-1.5">
                        Name <span className="text-orange-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Alex Johnson"
                        className={errors.name ? inputError : inputNormal}
                      />
                      {errors.name && (
                        <p className="text-xs text-red-500 mt-1">{errors.name}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-[#1a1a1a] mb-1.5">
                        Work email <span className="text-orange-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="alex@company.com"
                        className={errors.email ? inputError : inputNormal}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    {/* Company */}
                    <div>
                      <label className="block text-xs font-semibold text-[#1a1a1a] mb-1.5">
                        Company <span className="text-orange-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Acme Corp"
                        className={errors.company ? inputError : inputNormal}
                      />
                      {errors.company && (
                        <p className="text-xs text-red-500 mt-1">{errors.company}</p>
                      )}
                    </div>

                    {/* Website */}
                    <div>
                      <label className="block text-xs font-semibold text-[#1a1a1a] mb-1.5">
                        Website
                      </label>
                      <input
                        type="url"
                        name="website"
                        value={form.website}
                        onChange={handleChange}
                        placeholder="https://acmecorp.com"
                        className={inputNormal}
                      />
                    </div>
                  </div>

                  {/* ICP */}
                  <div className="mb-4">
                    <label className="block text-xs font-semibold text-[#1a1a1a] mb-1.5">
                      Tell us about your ICP <span className="text-orange-500">*</span>
                    </label>
                    <textarea
                      name="icp"
                      value={form.icp}
                      onChange={handleChange}
                      placeholder="e.g. VP Marketing at 50–500 person SaaS companies in the US focused on pipeline growth…"
                      rows={3}
                      className={`resize-none ${errors.icp ? inputError : inputNormal}`}
                    />
                    {errors.icp && (
                      <p className="text-xs text-red-500 mt-1">{errors.icp}</p>
                    )}
                  </div>

                  {/* Channels */}
                  <div className="mb-4">
                    <label className="block text-xs font-semibold text-[#1a1a1a] mb-1.5">
                      Which channels are you focused on? <span className="text-orange-500">*</span>
                    </label>
                    <div className="flex gap-2">
                      {(["LinkedIn", "Reddit", "Both"] as Channel[]).map((ch) => (
                        <button
                          key={ch}
                          type="button"
                          onClick={() => {
                            setForm((prev) => ({ ...prev, channels: ch }));
                            if (errors.channels) setErrors((p) => ({ ...p, channels: undefined }));
                          }}
                          className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                            form.channels === ch
                              ? "bg-orange-500 border-orange-500 text-white shadow-sm"
                              : "bg-white border-stone-200 text-stone-600 hover:border-orange-300"
                          }`}
                        >
                          {ch}
                        </button>
                      ))}
                    </div>
                    {errors.channels && (
                      <p className="text-xs text-red-500 mt-1">{errors.channels}</p>
                    )}
                  </div>

                  {/* Notes */}
                  <div className="mb-6">
                    <label className="block text-xs font-semibold text-[#1a1a1a] mb-1.5">
                      Anything else we should know?
                    </label>
                    <textarea
                      name="notes"
                      value={form.notes}
                      onChange={handleChange}
                      placeholder="Current tools, team size, goals for the next quarter…"
                      rows={3}
                      className={`resize-none ${inputNormal}`}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-full bg-orange-500 hover:bg-orange-600 disabled:opacity-70 text-white font-semibold text-sm transition-all shadow-sm hover:shadow-md hover:-translate-y-px active:translate-y-0 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.3"/>
                          <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                        </svg>
                        Submitting…
                      </>
                    ) : (
                      "Request a demo"
                    )}
                  </button>

                  <p className="text-center text-xs text-stone-400 mt-4">
                    No spam. We respond within one business day.
                  </p>
                </form>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
