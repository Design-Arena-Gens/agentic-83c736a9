import Link from "next/link";

const footerLinks = [
  {
    heading: "Company",
    items: [
      { label: "About", href: "#" },
      { label: "Leadership", href: "#" },
      { label: "Careers", href: "#" }
    ]
  },
  {
    heading: "Expertise",
    items: [
      { label: "Demand Generation", href: "#services" },
      { label: "Creative Lab", href: "#services" },
      { label: "Revenue Intelligence", href: "#services" }
    ]
  },
  {
    heading: "Resources",
    items: [
      { label: "Insights", href: "#" },
      { label: "Case Studies", href: "#case-studies" },
      { label: "Signal Reports", href: "#signals" }
    ]
  }
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/90">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-4">
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-3 text-lg font-semibold text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-base font-semibold text-white">
              DF
            </span>
            Dream Finds Company
          </Link>
          <p className="text-sm text-white/60">
            Dreamers. Strategists. Builders. We find the paths between imagination and measurable impact.
          </p>
        </div>
        {footerLinks.map((column) => (
          <div key={column.heading} className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white/60">{column.heading}</h3>
            <ul className="space-y-2">
              {column.items.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-white/60 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Dream Finds Company. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white/70">
              Privacy
            </Link>
            <Link href="#" className="hover:text-white/70">
              Terms
            </Link>
            <Link href="#" className="hover:text-white/70">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
