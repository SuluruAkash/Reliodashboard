"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

// ─── Types ────────────────────────────────────────────────────────────────────
interface ResearchData {
  url: string;
  company: {
    name: string;
    tagline: string;
    what_it_does: string;
    industry: string;
    founded: string;
    employees: string;
    hq: string;
    market_categories: string[];
    value_props: string[];
    icp: { roles: string; industries: string; size: string; geo: string };
    pain_points: string[];
    differentiators: string[];
    positioning: string;
    reddit_safe_desc: string;
    red_flags: string[];
  };
  keywords: {
    problem: string[];
    workflow: string[];
    comparison: string[];
    competitor: string[];
  };
  competitors: { name: string; url: string; summary: string; overlap: string[] }[];
  subreddits: { name: string; members: string; relevance: string; notes: string }[];
}

// ─── Mock Research Data ───────────────────────────────────────────────────────
const MOCK: ResearchData = {
  url: "https://paavam.ai",
  company: {
    name: "Paavam AI",
    tagline: "Pipeline-driving content — across exec + employee voices.",
    what_it_does:
      "Paavam AI turns your B2B company's context — GTM priorities, ICP data, and meeting signals — into a high-signal LinkedIn and Reddit content engine. Channel-native AI agents generate exec and employee posts, with human QA before every publish.",
    industry: "B2B SaaS · Content Distribution",
    founded: "2024",
    employees: "1–10",
    hq: "Remote",
    market_categories: ["AI Content Generation", "B2B GTM Distribution", "Employee Advocacy"],
    value_props: [
      "Turns company context into ready-to-publish exec and employee LinkedIn posts.",
      "Monitors Reddit for high-intent threads and generates community-native replies.",
      "Context graph learns from your GTM priorities and meeting notes.",
      "Human QA step ensures every post is approved before it goes live.",
      "Scales distribution across the whole org without extra headcount.",
    ],
    icp: {
      roles: "VP Marketing, Head of Growth, Content Lead, Founder/CEO",
      industries: "B2B SaaS, Professional Services, Tech Startups",
      size: "11–200 employees",
      geo: "US, UK, ANZ",
    },
    pain_points: [
      "B2B teams struggle to publish consistent LinkedIn content without a dedicated writer.",
      "Exec and employee voices go unused — no system to activate them at scale.",
      "Reddit opportunities are missed because replies sound promotional.",
      "Content that gets made isn't tied to pipeline or GTM priorities.",
    ],
    differentiators: [
      "Context-first engine — ingests company data, GTM priorities, and meeting notes before writing.",
      "Channel-native outputs: each post is crafted for the specific platform and persona.",
      "Human QA step baked in — agents draft, humans approve, nothing goes out unreviewed.",
      "Exec + employee voice in one workflow, not two separate tools.",
    ],
    positioning:
      "Paavam AI positions itself as the distribution layer for B2B companies — not a generic AI writer, but an always-on content engine trained on your company context. Unlike tools that produce generic posts, Paavam generates content tied directly to pipeline and GTM motions.",
    reddit_safe_desc:
      "There's a tool that helps B2B teams get their execs and employees posting on LinkedIn consistently without spending hours writing. It reads your company docs and meeting notes, then generates posts that actually sound like the person. They review everything before it goes out.",
    red_flags: ["AI-generated content", "automated posting", "replace your writer", "content at scale"],
  },
  keywords: {
    problem: [
      "B2B LinkedIn content strategy",
      "executive thought leadership content",
      "employee advocacy program",
      "GTM content distribution",
      "LinkedIn posting consistency",
    ],
    workflow: [
      "how to create LinkedIn content for executives",
      "automate employee LinkedIn posts",
      "B2B content distribution workflow",
      "scale thought leadership content",
      "Reddit marketing for B2B",
    ],
    comparison: [
      "Paavam AI vs Taplio",
      "Paavam AI vs Shield Analytics",
      "best B2B LinkedIn content tools",
      "employee advocacy software comparison",
      "AI content tools for B2B teams",
    ],
    competitor: ["Taplio", "Shield", "Authory", "Loomly", "Sprout Social"],
  },
  competitors: [
    {
      name: "Taplio",
      url: "taplio.com",
      summary: "AI-powered LinkedIn personal branding tool. Focuses on individual creators and solopreneurs rather than B2B teams.",
      overlap: ["LinkedIn post generation", "AI writing", "scheduling"],
    },
    {
      name: "Shield Analytics",
      url: "shieldapp.ai",
      summary: "LinkedIn analytics platform for tracking post performance. No content generation, pure analytics play.",
      overlap: ["LinkedIn performance tracking"],
    },
    {
      name: "Loomly",
      url: "loomly.com",
      summary: "Social media management platform. Broad channel coverage but no B2B-specific context ingestion or Reddit focus.",
      overlap: ["content scheduling", "approval workflows", "team collaboration"],
    },
    {
      name: "Sprout Social",
      url: "sproutsocial.com",
      summary: "Enterprise social media management. Focused on brand accounts, not exec/employee voice activation.",
      overlap: ["social publishing", "approval workflows", "analytics"],
    },
  ],
  subreddits: [
    { name: "r/b2bmarketing", members: "47.2K", relevance: "Very High", notes: "Active threads on LinkedIn strategy, content distribution, and GTM. High-intent audience." },
    { name: "r/marketing", members: "1.2M", relevance: "High", notes: "Broad marketing audience. Good for thought leadership and brand awareness threads." },
    { name: "r/startups", members: "1.8M", relevance: "High", notes: "Founders discussing growth, content, and distribution. Strong ICP overlap." },
    { name: "r/Entrepreneur", members: "3.1M", relevance: "Medium", notes: "Entrepreneurship community. Relevant for exec-voice content strategy discussions." },
    { name: "r/SaaS", members: "198K", relevance: "High", notes: "SaaS-specific community. Product launches, growth tactics, and B2B strategy discussions." },
    { name: "r/LinkedInLunatics", members: "894K", relevance: "Medium", notes: "Meta-commentary on LinkedIn. Use carefully — community is critical of promotional content." },
  ],
};

// ─── Chip Component ───────────────────────────────────────────────────────────
function Chip({ label, color = "stone" }: { label: string; color?: "stone" | "orange" | "green" | "blue" | "amber" | "red" }) {
  const styles = {
    stone: "bg-stone-100 text-stone-600 border-stone-200",
    orange: "bg-orange-50 text-orange-700 border-orange-200",
    green: "bg-emerald-50 text-emerald-700 border-emerald-200",
    blue: "bg-blue-50 text-blue-700 border-blue-200",
    amber: "bg-amber-50 text-amber-700 border-amber-200",
    red: "bg-red-50 text-red-600 border-red-200",
  };
  return (
    <span className={`inline-block text-[11.5px] font-medium px-3 py-1 rounded-lg border ${styles[color]} leading-snug`}>
      {label}
    </span>
  );
}

// ─── Section Header ───────────────────────────────────────────────────────────
function SectionHead({ label }: { label: string }) {
  return (
    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400 mb-3">{label}</p>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────
function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white border border-stone-200 rounded-2xl p-5 ${className}`}>
      {children}
    </div>
  );
}

// ─── Tab: Company Snapshot ────────────────────────────────────────────────────
function TabSnapshot({ data }: { data: ResearchData }) {
  const c = data.company;
  return (
    <div className="space-y-5">
      {/* Tagline */}
      <Card className="border-l-4 border-l-orange-400">
        <p className="text-[15px] font-semibold text-[#1a1a1a] leading-relaxed">{c.tagline}</p>
      </Card>

      {/* What it does */}
      <Card>
        <SectionHead label="What it does" />
        <p className="text-[13.5px] text-stone-600 leading-relaxed">{c.what_it_does}</p>
      </Card>

      {/* Company Info grid */}
      <div>
        <SectionHead label="Company Info" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: "Industry", value: c.industry },
            { label: "Founded", value: c.founded },
            { label: "Employees", value: c.employees },
            { label: "HQ", value: c.hq },
          ].map((item) => (
            <Card key={item.label} className="py-3 px-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-1">{item.label}</p>
              <p className="text-[13px] font-semibold text-[#1a1a1a] leading-snug">{item.value}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Market categories */}
      <Card>
        <SectionHead label="Market Category" />
        <div className="flex flex-wrap gap-2">
          {c.market_categories.map((m) => <Chip key={m} label={m} color="orange" />)}
        </div>
      </Card>

      {/* Value props */}
      <Card>
        <SectionHead label="Value Proposition" />
        <div className="flex flex-col gap-2">
          {c.value_props.map((v) => (
            <div key={v} className="flex items-start gap-2.5 bg-stone-50 border border-stone-100 rounded-xl px-3.5 py-2.5">
              <span className="text-orange-500 mt-0.5 text-xs">✦</span>
              <p className="text-[12.5px] text-stone-700 leading-relaxed">{v}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* ICP */}
      <div>
        <SectionHead label="Ideal Customer Profile" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: "Roles", value: c.icp.roles },
            { label: "Industries", value: c.icp.industries },
            { label: "Company Size", value: c.icp.size },
            { label: "Geography", value: c.icp.geo },
          ].map((item) => (
            <Card key={item.label} className="py-3 px-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-1.5">{item.label}</p>
              <p className="text-[12.5px] text-stone-700 leading-snug">{item.value}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Pain points */}
      <Card>
        <SectionHead label="Core Pain Points Solved" />
        <div className="flex flex-wrap gap-2">
          {c.pain_points.map((p) => <Chip key={p} label={p} color="stone" />)}
        </div>
      </Card>

      {/* Differentiators */}
      <Card>
        <SectionHead label="Differentiators" />
        <div className="flex flex-col gap-2">
          {c.differentiators.map((d) => (
            <div key={d} className="flex items-start gap-2.5 bg-orange-50 border border-orange-100 rounded-xl px-3.5 py-2.5">
              <span className="text-orange-500 mt-0.5 text-xs">◆</span>
              <p className="text-[12.5px] text-orange-900 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Positioning */}
      <Card>
        <SectionHead label="Positioning" />
        <p className="text-[13px] text-stone-600 leading-relaxed">{c.positioning}</p>
      </Card>

      {/* Reddit safe */}
      <Card>
        <SectionHead label="Reddit-Safe Description" />
        <p className="text-[13px] text-stone-600 leading-relaxed border-l-2 border-orange-300 pl-4 italic">{c.reddit_safe_desc}</p>
      </Card>

      {/* Red flags */}
      <Card>
        <SectionHead label="🚩 Red Flags (Avoid on Reddit)" />
        <div className="flex flex-wrap gap-2">
          {c.red_flags.map((r) => <Chip key={r} label={r} color="red" />)}
        </div>
      </Card>
    </div>
  );
}

// ─── Tab: Keyword Map ─────────────────────────────────────────────────────────
function TabKeywords({ data }: { data: ResearchData }) {
  const kw = data.keywords;
  const sections = [
    { label: "Problem Keywords", items: kw.problem, color: "stone" as const },
    { label: "Workflow Keywords", items: kw.workflow, color: "blue" as const },
    { label: "Tool Comparison", items: kw.comparison, color: "orange" as const },
    { label: "Competitor Keywords", items: kw.competitor, color: "amber" as const },
  ];
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {sections.map((s) => (
        <Card key={s.label}>
          <SectionHead label={s.label} />
          <div className="flex flex-col gap-2">
            {s.items.map((item) => (
              <div key={item} className="flex items-center gap-2.5 bg-stone-50 border border-stone-100 rounded-xl px-3.5 py-2.5 hover:border-orange-200 hover:bg-orange-50 transition-colors cursor-default group">
                <span className="text-stone-300 group-hover:text-orange-400 text-xs transition-colors">◈</span>
                <span className="text-[12.5px] text-stone-700">{item}</span>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}

// ─── Tab: Competitors ─────────────────────────────────────────────────────────
function TabCompetitors({ data }: { data: ResearchData }) {
  return (
    <div className="space-y-4">
      {data.competitors.map((c) => (
        <Card key={c.name}>
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <p className="text-[15px] font-bold text-[#1a1a1a]">{c.name}</p>
              <p className="text-[11.5px] text-stone-400 mt-0.5">{c.url}</p>
            </div>
            <a href={`https://${c.url}`} target="_blank" rel="noreferrer"
              className="text-[11px] font-semibold text-orange-500 border border-orange-200 rounded-full px-3 py-1 hover:bg-orange-50 transition-colors shrink-0">
              Visit ↗
            </a>
          </div>
          <p className="text-[13px] text-stone-600 leading-relaxed mb-3">{c.summary}</p>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">Overlap areas</p>
            <div className="flex flex-wrap gap-1.5">
              {c.overlap.map((o) => <Chip key={o} label={o} color="amber" />)}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

// ─── Tab: Subreddits ──────────────────────────────────────────────────────────
function TabSubreddits({ data }: { data: ResearchData }) {
  const relevanceColor = (r: string) => {
    if (r === "Very High") return "green";
    if (r === "High") return "blue";
    return "stone";
  };
  return (
    <div className="space-y-4">
      {data.subreddits.map((s) => (
        <Card key={s.name} className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" fill="#ff4500" className="w-5 h-5">
              <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <p className="text-[14px] font-bold text-[#1a1a1a]">{s.name}</p>
              <Chip label={s.relevance} color={relevanceColor(s.relevance) as any} />
            </div>
            <p className="text-[11.5px] text-stone-400 mb-2">{s.members} members</p>
            <p className="text-[12.5px] text-stone-600 leading-relaxed">{s.notes}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}

// ─── Loading Skeleton ─────────────────────────────────────────────────────────
function LoadingSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-6 bg-stone-100 rounded-xl w-2/3" />
      <div className="h-24 bg-stone-100 rounded-2xl" />
      <div className="grid grid-cols-4 gap-3">
        {[...Array(4)].map((_, i) => <div key={i} className="h-16 bg-stone-100 rounded-2xl" />)}
      </div>
      <div className="h-32 bg-stone-100 rounded-2xl" />
      <div className="h-40 bg-stone-100 rounded-2xl" />
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
const TABS = [
  { id: "snapshot", label: "Company Snapshot" },
  { id: "keywords", label: "Keyword Map" },
  { id: "competitors", label: "Competitors" },
  { id: "subreddits", label: "Subreddits" },
];

export default function DashboardPage() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<ResearchData | null>(null);
  const [activeTab, setActiveTab] = useState("snapshot");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const runResearch = async () => {
    if (!url.trim()) { setError("Please enter a URL"); return; }
    setError("");
    setLoading(true);
    setData(null);
    // Simulate research delay
    await new Promise((r) => setTimeout(r, 2800));
    setData({ ...MOCK, url });
    setActiveTab("snapshot");
    setLoading(false);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") runResearch();
  };

  return (
    <div className="min-h-screen bg-[#fafaf8]">
      {/* ── Nav ── */}
      <nav className="sticky top-0 z-50 bg-[#fafaf8]/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="28" height="28">
              <circle cx="100" cy="100" r="72" fill="none" stroke="#f4671e" strokeWidth="12"/>
              <polygon points="100,28 116,97 100,80 84,97" fill="#f4671e"/>
              <polygon points="100,172 84,103 100,120 116,103" fill="#f4d0bb"/>
              <polygon points="28,100 97,84 80,100 97,116" fill="#f4d0bb"/>
              <polygon points="172,100 103,116 120,100 103,84" fill="#f4671e"/>
              <circle cx="100" cy="100" r="8" fill="#f4671e"/>
              <circle cx="100" cy="100" r="4" fill="white"/>
            </svg>
            <div className="flex items-center gap-0.5">
              <span className="font-serif font-bold text-[1rem] tracking-tight text-[#1a1a1a]">Paavam</span>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-orange-500 border border-orange-300 rounded-full px-2 py-0.5 leading-none">AI</span>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-[12px] text-stone-400 font-mono">Research Tool</span>
            <Link href="/book-a-demo" className="text-[12px] font-semibold bg-orange-500 text-white rounded-full px-4 py-1.5 hover:bg-orange-600 transition-colors">
              Book a demo
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-12">

        {/* ── Header ── */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 text-orange-600 text-[11px] font-mono font-bold uppercase tracking-widest rounded-full px-4 py-2 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
            Context Research
          </div>
          <h1 className="font-serif text-4xl font-bold text-[#1a1a1a] tracking-tight mb-3">
            Research any B2B company
          </h1>
          <p className="text-stone-500 text-[15px] max-w-md mx-auto leading-relaxed">
            Drop in a URL and get a full context snapshot — ICP, keywords, competitors, and the best subreddits to engage.
          </p>
        </div>

        {/* ── URL Input ── */}
        <div className="max-w-2xl mx-auto mb-10">
          <div className={`flex items-center gap-3 bg-white border-2 rounded-2xl px-4 py-3 shadow-sm transition-all duration-200 ${error ? "border-red-300" : "border-stone-200 focus-within:border-orange-400 focus-within:shadow-md focus-within:shadow-orange-100"}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#a8a29e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 shrink-0">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              ref={inputRef}
              type="url"
              value={url}
              onChange={(e) => { setUrl(e.target.value); setError(""); }}
              onKeyDown={handleKey}
              placeholder="https://yourcompany.com"
              className="flex-1 text-[14px] text-[#1a1a1a] placeholder-stone-400 outline-none bg-transparent font-mono"
            />
            <button
              onClick={runResearch}
              disabled={loading}
              className="shrink-0 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white font-bold text-[13px] rounded-xl px-5 py-2.5 transition-all duration-200 flex items-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="3"/>
                    <path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                  </svg>
                  Researching…
                </>
              ) : (
                <>Run Research →</>
              )}
            </button>
          </div>
          {error && <p className="text-red-500 text-[12px] mt-2 ml-1">{error}</p>}
        </div>

        {/* ── Loading state ── */}
        <AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-2xl mx-auto mb-8"
            >
              <div className="bg-white border border-stone-200 rounded-2xl px-5 py-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                    <svg className="animate-spin w-4 h-4 text-orange-500" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25"/>
                      <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-[#1a1a1a]">Running deep research…</p>
                    <p className="text-[11.5px] text-stone-400">Analysing company, scraping context, mapping keywords</p>
                  </div>
                </div>
                <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-orange-400 to-orange-500 rounded-full"
                    initial={{ width: "0%" }}
                    animate={{ width: "90%" }}
                    transition={{ duration: 2.5, ease: "easeInOut" }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Results ── */}
        <AnimatePresence>
          {data && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            >
              {/* Completed bar */}
              <div className="max-w-2xl mx-auto mb-8">
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl px-5 py-3.5 flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-[13px] font-semibold text-emerald-800">Research completed</p>
                    <p className="text-[11.5px] text-emerald-600">Researched: {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} · <span className="font-mono">{data.url}</span></p>
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm">
                {/* Tab bar */}
                <div className="flex border-b border-stone-200 px-2 overflow-x-auto">
                  {TABS.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-5 py-4 text-[13px] font-semibold whitespace-nowrap border-b-2 transition-all duration-200 ${
                        activeTab === tab.id
                          ? "border-orange-500 text-orange-600"
                          : "border-transparent text-stone-400 hover:text-stone-600"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Tab content */}
                <div className="p-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.22 }}
                    >
                      {activeTab === "snapshot"    && <TabSnapshot    data={data} />}
                      {activeTab === "keywords"    && <TabKeywords    data={data} />}
                      {activeTab === "competitors" && <TabCompetitors data={data} />}
                      {activeTab === "subreddits"  && <TabSubreddits  data={data} />}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Empty state ── */}
        {!data && !loading && (
          <div className="text-center py-16 text-stone-400">
            <div className="w-16 h-16 rounded-2xl bg-stone-100 flex items-center justify-center mx-auto mb-4">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="w-8 h-8">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </div>
            <p className="text-[14px] font-medium">Enter a company URL to start research</p>
            <p className="text-[12.5px] mt-1">We'll analyse their positioning, keywords, and best Reddit communities</p>
          </div>
        )}

      </div>
    </div>
  );
}
