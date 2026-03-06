"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── LinkedIn Post ─────────────────────────────────────────────────────────────
function LinkedInPost({
  initials,
  name,
  title,
  verified,
  time,
  body,
  reactions,
  comments,
  avatarColor = "from-orange-500 to-orange-700",
}: {
  initials: string;
  name: string;
  title: string;
  verified?: boolean;
  time: string;
  body: React.ReactNode;
  reactions: string;
  comments: string;
  avatarColor?: string;
}) {
  return (
    <div className="bg-white border border-stone-200 rounded-xl overflow-hidden text-left">
      {/* Header */}
      <div className="flex items-start gap-3 px-4 pt-4 pb-3">
        <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${avatarColor} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[13px] font-bold text-[#1a1a1a] leading-snug">
            {name} {verified && <span className="text-[#0a66c2] text-[11px]">✓</span>}
          </p>
          <p className="text-[11px] text-stone-500 truncate">{title}</p>
          <p className="text-[10.5px] text-stone-400 mt-0.5">{time} · 🌐</p>
        </div>
        <button className="text-[11.5px] font-bold text-[#0a66c2] border border-[#0a66c2] rounded-full px-3 py-1 shrink-0 hover:bg-blue-50 transition-colors">
          + Follow
        </button>
      </div>

      {/* Body */}
      <div className="px-4 pb-3 text-[12.5px] text-[#1a1a1a] leading-relaxed">{body}</div>

      {/* Reactions */}
      <div className="flex items-center gap-1.5 px-4 py-2 border-t border-stone-100">
        <div className="flex">
          {["🤝","💡","❤️"].map((e, i) => (
            <span key={i} className="w-4 h-4 rounded-full text-[9px] flex items-center justify-center border border-white -ml-1 first:ml-0" style={{background: ["#0a66c2","#d97706","#dc2626"][i]}}>
              {e}
            </span>
          ))}
        </div>
        <span className="text-[11px] text-stone-400 flex-1">{reactions} · {comments} comments</span>
      </div>

      {/* Actions */}
      <div className="flex items-center border-t border-stone-100 px-2 py-1">
        {[
          { icon: "👍", label: "Like" },
          { icon: "💬", label: "Comment" },
          { icon: "🔁", label: "Repost" },
          { icon: "✉️", label: "Send" },
        ].map((a) => (
          <button key={a.label} className="flex-1 flex items-center justify-center gap-1 py-2 text-[11px] font-semibold text-stone-400 hover:bg-stone-50 hover:text-stone-600 rounded-lg transition-colors">
            <span className="text-[12px]">{a.icon}</span> {a.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Reddit Post ──────────────────────────────────────────────────────────────
function RedditPost() {
  return (
    <div className="bg-white border border-stone-200 rounded-xl overflow-hidden text-left">
      {/* Top bar */}
      <div className="flex items-center gap-2 px-4 pt-3 pb-2">
        <svg viewBox="0 0 24 24" fill="#ff4500" className="w-4 h-4 shrink-0">
          <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
        </svg>
        <span className="text-[12px] font-bold text-[#1a1a1a]">r/b2bmarketing</span>
        <span className="text-stone-300">·</span>
        <span className="text-[11px] text-stone-400">Posted by u/growth_stack</span>
      </div>

      {/* Title */}
      <div className="px-4 pb-2 text-[13px] font-bold text-[#1a1a1a] leading-snug">
        What tools does your team actually use for LinkedIn distribution at scale?
      </div>

      {/* Vote + meta */}
      <div className="flex items-center gap-3 px-4 pb-3">
        <div className="flex items-center gap-1 bg-stone-100 rounded-full px-2.5 py-1">
          <span className="text-[#ff4500] text-xs font-bold">▲</span>
          <span className="text-[12px] font-bold text-[#1a1a1a]">847</span>
          <span className="text-stone-400 text-xs">▼</span>
        </div>
        <span className="text-[11.5px] text-stone-400">💬 94 comments</span>
        <span className="text-[11.5px] text-stone-400">↗ Share</span>
        <span className="text-[11.5px] text-stone-400">🔖 Save</span>
      </div>

      {/* Divider */}
      <div className="border-t border-stone-100 mx-4" />

      {/* Reply */}
      <div className="mx-4 my-3 bg-stone-50 rounded-lg p-3">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-6 h-6 rounded-full bg-[#ff4500] text-white text-[10px] font-bold flex items-center justify-center shrink-0">P</div>
          <span className="text-[12px] font-bold text-[#1a1a1a]">u/paavam_team</span>
          <span className="text-[11px] text-stone-400">· 1h ago</span>
        </div>
        <p className="text-[12px] text-[#1a1a1a] leading-relaxed border-l-[3px] border-[#ff4500] pl-3 mb-2">
          "We use a context-first approach — map your ICP and messaging once, then let channel-specific workflows handle posts per persona. No spam, just genuine value."
        </p>
        <div className="flex gap-3">
          <span className="text-[11.5px] font-bold text-stone-400">▲ 214</span>
          <span className="text-[11.5px] font-bold text-stone-400">💬 Reply</span>
          <span className="text-[11.5px] font-bold text-stone-400">↗ Share</span>
        </div>
      </div>
    </div>
  );
}

// ─── Approval Queue ───────────────────────────────────────────────────────────
function ApprovalQueue() {
  const items = [
    { title: "Why our category is broken — CEO", channel: "LinkedIn · Exec voice", badge: "Ready for review", color: "bg-emerald-100 text-emerald-700" },
    { title: "How we cut onboarding time in half", channel: "LinkedIn · Employee voice", badge: "Voice matched", color: "bg-blue-100 text-blue-700" },
    { title: "Re: Best tools for B2B distribution?", channel: "Reddit · r/b2bmarketing", badge: "Community-safe", color: "bg-amber-100 text-amber-700" },
    { title: "Category narrative post — Q1", channel: "LinkedIn · Exec voice", badge: "Ready for review", color: "bg-emerald-100 text-emerald-700" },
  ];
  return (
    <div className="bg-white border border-stone-200 rounded-xl overflow-hidden text-left">
      <div className="flex items-center justify-between px-4 py-3 border-b border-stone-100">
        <p className="text-[13px] font-bold text-[#1a1a1a]">Approval Queue</p>
        <span className="text-[10px] font-bold bg-orange-50 text-orange-600 border border-orange-100 rounded-full px-2.5 py-1">4 pending</span>
      </div>
      <div className="divide-y divide-stone-100">
        {items.map((item) => (
          <div key={item.title} className="flex items-center justify-between px-4 py-3 gap-3">
            <div className="min-w-0">
              <p className="text-[12.5px] font-semibold text-[#1a1a1a] leading-snug truncate">{item.title}</p>
              <p className="text-[11px] text-stone-400 mt-0.5">{item.channel}</p>
            </div>
            <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${item.color}`}>{item.badge}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Tabs config ──────────────────────────────────────────────────────────────
const TABS = ["Exec post", "Employee post", "Reddit reply", "Queue"];

// ─── Main Component ───────────────────────────────────────────────────────────
export default function HeroSlider() {
  const [cur, setCur] = useState(0);
  const [dir, setDir] = useState(1);

  const go = useCallback((idx: number) => {
    if (idx === cur) return;
    setDir(idx > cur ? 1 : -1);
    setCur(idx);
  }, [cur]);

  useEffect(() => {
    const t = setInterval(() => go((cur + 1) % TABS.length), 3400);
    return () => clearInterval(t);
  }, [cur, go]);

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d * 22 }),
    center: { opacity: 1, x: 0 },
    exit:   (d: number) => ({ opacity: 0, x: d * -22 }),
  };

  const panels = [
    <LinkedInPost
      key="exec"
      initials="JK"
      name="James K."
      verified
      title="CEO at Paavam AI · 1st"
      time="2m ago"
      body={<>Most B2B companies treat content as a checkbox.<br/>We treat it as a <strong>pipeline channel.</strong><br/><br/>Here's what changed when we systemised distribution across the whole org 👇</>}
      reactions="147 reactions"
      comments="38"
    />,
    <LinkedInPost
      key="employee"
      initials="SR"
      name="Sarah R."
      title="Head of Sales at Paavam AI · 1st"
      time="5m ago"
      avatarColor="from-blue-500 to-blue-700"
      body={<>Had a call yesterday where the prospect already knew our positioning.<br/><br/>They'd seen <strong>three of our team posts</strong> over the past month.<br/><br/>This stuff compounds fast 📈</>}
      reactions="83 reactions"
      comments="21"
    />,
    <RedditPost key="reddit" />,
    <ApprovalQueue key="queue" />,
  ];

  return (
    <div className="w-full max-w-[460px] mx-auto lg:mx-0">
      {/* Tab bar */}
      <div className="flex bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-1 mb-4 gap-0.5">
        {TABS.map((tab, i) => (
          <button
            key={tab}
            onClick={() => go(i)}
            className={`flex-1 text-[11px] font-semibold py-2 px-1 rounded-xl transition-all duration-200 whitespace-nowrap ${
              cur === i
                ? "bg-white text-orange-600 shadow-sm"
                : "text-white/65 hover:text-white/90"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Panel */}
      <div className="relative overflow-hidden" style={{ minHeight: 320 }}>
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={cur}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            {panels[cur]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-1.5 mt-4">
        {TABS.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            className={`rounded-full transition-all duration-300 ${
              cur === i ? "w-5 h-1.5 bg-white" : "w-1.5 h-1.5 bg-white/35 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
