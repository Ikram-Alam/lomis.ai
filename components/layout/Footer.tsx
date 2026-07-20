import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

const FOOTER_LINKS: { heading: string; links: { href: string; label: string }[] }[] = [
  {
    heading: "Company",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/careers", label: "Careers" },
      { href: "/partners", label: "Partners" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    heading: "Work",
    links: [
      { href: "/services", label: "Services" },
      { href: "/industries", label: "Industries" },
      { href: "/portfolio", label: "Portfolio" },
      { href: "/products", label: "Products" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { href: "/research", label: "Research & Innovation" },
      { href: "/engagement-models", label: "Engagement Models" },
      { href: "/blog", label: "Insights" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-navy text-white">
      <Container className="grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <Image
              src="/lomis-logo-mark.png"
              alt="Lomis.AI"
              width={28}
              height={28}
              className="brightness-0 invert"
            />
            <span className="font-display text-lg font-semibold tracking-tight">
              Lomis<span className="text-accent">.AI</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            Engineering the next orbit of intelligence — where human expertise
            meets artificial intelligence.
          </p>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-accent"
          >
            LinkedIn
          </a>
        </div>

        {FOOTER_LINKS.map((section) => (
          <div key={section.heading}>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50">
              {section.heading}
            </h3>
            <ul className="mt-4 space-y-3">
              {section.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/50 sm:flex-row">
          <span>&copy; {new Date().getFullYear()} Lomis.AI. All rights reserved.</span>
          <span>Building what comes next.</span>
        </Container>
      </div>
    </footer>
  );
}
