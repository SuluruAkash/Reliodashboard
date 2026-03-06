import Link from "next/link";

const columns = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "/how-it-works" },
      { label: "Pricing", href: "/pricing" },
      { label: "Book a demo", href: "/book-a-demo" },
      { label: "Changelog", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
      { label: "Security", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#161614] text-stone-400">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-10">
        {/* Top row */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 mb-14">
          {/* Brand */}
          <div className="lg:w-64 shrink-0">
            <div className="flex items-center gap-3 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="34" height="34" className="shrink-0">
                <circle cx="100" cy="100" r="72" fill="none" stroke="#f4671e" strokeWidth="10"/>
                <polygon points="100,28 116,97 100,80 84,97"  fill="#f4671e"/>
                <polygon points="100,172 84,103 100,120 116,103" fill="#f4d0bb"/>
                <polygon points="28,100 97,84 80,100 97,116"  fill="#f4d0bb"/>
                <polygon points="172,100 103,116 120,100 103,84" fill="#f4671e"/>
                <circle cx="100" cy="100" r="8" fill="#f4671e"/>
                <circle cx="100" cy="100" r="4" fill="white"/>
              </svg>
              <div className="flex items-center gap-0.5">
                <span className="font-serif font-bold text-white text-[1.05rem] tracking-tight">
                  Paavam
                </span>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest bg-white text-orange-500 rounded-full px-2 py-0.5 leading-none">
                  AI
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-stone-500 mb-5">
              Pipeline-driving content — across exec + employee voices.
            </p>
            <span className="inline-block text-[10px] font-mono uppercase tracking-widest text-orange-500 border border-orange-900/60 rounded-full px-2.5 py-1">
              Distribution Layer
            </span>
          </div>

          {/* Columns */}
          <div className="grid grid-cols-3 gap-8 flex-1">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="text-[11px] font-mono uppercase tracking-widest text-stone-600 mb-4">
                  {col.title}
                </p>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-stone-500 hover:text-stone-200 transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="border-t border-stone-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone-600">
            © {new Date().getFullYear()} Paavam AI, Inc. All rights reserved.
          </p>
          <p className="text-xs text-stone-700 font-mono">
            Distribution Layer — Built for B2B
          </p>
        </div>
      </div>
    </footer>
  );
}
