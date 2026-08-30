"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import ServicesDropdown from "@/components/layout/ServicesDropdown";
import { services } from "@/lib/data/services";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  // { href: "/products", label: "Products" },
  { href: "/research", label: "Research & Innovation" },
  { href: "/blog", label: "Blogs" },
  { href: "/careers", label: "Careers" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between sm:h-20">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <Image src="/lomis-logo-mark.png" alt="Locus Cloud" width={32} height={32} priority />
          <span className="font-display text-lg font-semibold tracking-tight text-navy">
            Locus <span className="text-accent">Cloud</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="/about"
            className="text-sm font-medium text-foreground/80 transition-colors hover:text-navy"
          >
            About
          </Link>
          <ServicesDropdown />
          {NAV_LINKS.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-navy"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href="/contact" variant="secondary">Talk to Us</Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center text-navy md:hidden"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </Container>

      {open && (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-border bg-surface md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            <Link
              href="/about"
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-3 text-base font-medium text-foreground/80 hover:bg-background hover:text-navy"
            >
              About
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((v) => !v)}
                aria-expanded={mobileServicesOpen}
                className="flex w-full items-center justify-between rounded-md px-2 py-3 text-base font-medium text-foreground/80 hover:bg-background hover:text-navy"
              >
                Services
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className={`transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
                >
                  <path d="M2.5 4.5L6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {mobileServicesOpen && (
                <div className="flex flex-col gap-1 pl-4">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      onClick={() => setOpen(false)}
                      className="rounded-md px-2 py-2 text-sm font-medium text-foreground/70 hover:bg-background hover:text-navy"
                    >
                      {service.name}
                    </Link>
                  ))}
                  <Link
                    href="/services"
                    onClick={() => setOpen(false)}
                    className="rounded-md px-2 py-2 text-sm font-semibold text-navy hover:text-accent"
                  >
                    View All Services &rarr;
                  </Link>
                </div>
              )}
            </div>

            {NAV_LINKS.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-3 text-base font-medium text-foreground/80 hover:bg-background hover:text-navy"
              >
                {link.label}
              </Link>
            ))}
            <Button href="/contact" className="mt-2 w-full">
              Talk to Us
            </Button>
          </Container>
        </div>
      )}
    </header>
  );
}
