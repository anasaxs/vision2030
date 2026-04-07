import Link from "next/link";

const footerLinks = {
  Vision: [
    { label: "Overview", href: "/overview" },
    { label: "Themes", href: "/themes" },
    { label: "Governance", href: "/governance" },
    { label: "Timeline", href: "/timeline" },
  ],
  Progress: [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Key Metrics", href: "/metrics" },
    { label: "Reports", href: "/reports" },
    { label: "Data Portal", href: "/data" },
  ],
  Programs: [
    { label: "All Programs", href: "/programs" },
    { label: "Featured", href: "/programs/featured" },
    { label: "Initiatives", href: "/initiatives" },
    { label: "Partnerships", href: "/partnerships" },
  ],
  Connect: [
    { label: "Contact Us", href: "/contact" },
    { label: "Media Center", href: "/media" },
    { label: "Careers", href: "/careers" },
    { label: "FAQ", href: "/faq" },
  ],
} as const;

const socialLinks = [
  {
    label: "Twitter / X",
    href: "https://twitter.com/SaudiVision2030",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/saudi-vision-2030",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@SaudiVision2030",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com/saudivision2030",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678a6.162 6.162 0 100 12.324 6.162 6.162 0 100-12.324zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405a1.441 1.441 0 11-2.88 0 1.441 1.441 0 012.88 0z" />
      </svg>
    ),
  },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Sitemap", href: "/sitemap" },
];

export default function Footer() {
  return (
    <footer className="relative bg-black"  >
      {/* Gradient top border */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: "linear-gradient(to right, #1B6B4A, #D4A574, #1B6B4A)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Branding section */}
        <div className="pt-16 pb-12 text-center">
          <h2
            className="text-4xl font-bold tracking-[0.25em] sm:text-5xl lg:text-6xl"
            style={{ color: "#D4A574" }}
          >
            VISION 2030
          </h2>
          <p className="mt-4 text-lg tracking-wide" style={{ color: "#8A9BB5" }}>
            Shaping the Future of Saudi Arabia
          </p>
        </div>

        {/* Divider */}
        <div
          className="h-px w-full"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(200, 169, 81, 0.3), transparent)",
          }}
        />

        {/* Links grid */}
        <div className="grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3
                className="text-sm font-semibold uppercase tracking-wider text-gold"
              >
                {category}
              </h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors duration-200 hover:text-white text-gray-text"

                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div
          className="h-px w-full"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(200, 169, 81, 0.3), transparent)",
          }}
        />

        {/* Newsletter + Social row */}
        <div className="flex flex-col items-center gap-8 py-12 lg:flex-row lg:justify-between">
          {/* Newsletter signup */}
          <div className="w-full max-w-md">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Stay Updated
            </h3>
            <p className="mt-2 text-sm text-gray-text">
              Subscribe to receive the latest Vision 2030 news and progress updates.
            </p>
            <form className="mt-4 flex gap-2" action="#" method="POST">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                name="email"
                type="email"
                required
                placeholder="Enter your email"
                className="min-w-0 flex-1 rounded-lg border px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition-colors focus:border-royal-green"

              />
              <button
                type="submit"
                className="cursor-pointer rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 bg-royal-green"
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-200 text-gray-text border border-gray-border hover:bg-gray-border hover:text-royal-green"

              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px w-full"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(200, 255, 255, 0.08), transparent)",
          }}
        />

        {/* Bottom bar */}
        <div className="flex flex-col items-center gap-4 py-8 sm:flex-row sm:justify-between">
          <p className="text-xs text-white">
            &copy; {new Date().getFullYear()} Kingdom of Saudi Arabia. All rights reserved.
          </p>
          <nav className="flex flex-wrap items-center gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                // href={link.href}
                href="#"
                className="text-xs transition-colors duration-200 hover:text-white text-gray-text"

              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
