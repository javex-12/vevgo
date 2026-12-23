const links = [
  { href: "#services", label: "Services" },
  { href: "#how", label: "How it works" },
  { href: "#partners", label: "Partners" },
  { href: "#trust", label: "Locations" },
  { href: "#waitlist", label: "Waitlist" },
];

const socials = [
  { label: "Instagram", handle: "@vevgo" },
  { label: "X", handle: "@vevgo" },
  { label: "TikTok", handle: "@vevgo" },
];

export function Footer() {
  return (
    <footer className="overflow-x-clip border-t-2 border-ink bg-cream px-4 py-12 md:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Official Vevgo Logo showcase */}
        <div className="inline-flex rounded-3xl border-2 border-ink bg-ink px-6 py-4 shadow-[6px_6px_0_#00A859] sm:px-8 sm:py-5">
          <img
            src="/vevgo-logo-dark.png"
            alt="Vevgo"
            className="h-10 w-auto object-contain sm:h-14 md:h-16"
          />
        </div>

        <div className="mt-8 flex flex-col gap-6 border-t-2 border-ink pt-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="inline-flex rounded-full border-2 border-ink bg-mint px-3 py-1 font-display text-xs font-extrabold tracking-[-0.02em] shadow-[3px_3px_0_#141414] sm:text-sm">
              Built in Lagos, Nigeria
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed sm:text-base">
              Rides, food, groceries, parcels, bills, wallet, home services, and rewards — all together in one simple app.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-display text-sm font-extrabold tracking-[-0.02em] hover:text-emerald sm:text-base"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Social">
          {socials.map((item) => (
            <li key={item.label}>
              <span className="inline-flex rounded-full border-2 border-ink bg-white px-3.5 py-1.5 text-xs shadow-[2px_2px_0_#141414] sm:text-sm">
                <span className="font-display font-extrabold tracking-[-0.02em]">{item.label}</span>
                <span className="ml-1.5 text-ink/70">{item.handle}</span>
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-xs text-ink/70 sm:text-sm">
          © {new Date().getFullYear()} Vevgo Networks. Coming soon to Lagos &amp; Abuja.
        </p>
      </div>
    </footer>
  );
}
