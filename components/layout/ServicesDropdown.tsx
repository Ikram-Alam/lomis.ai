"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { services } from "@/lib/data/services";

export default function ServicesDropdown() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex items-center gap-1 text-sm font-medium text-foreground/80 transition-colors hover:text-navy"
      >
        Services
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="M2.5 4.5L6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="clip-corner absolute left-1/2 top-full z-10 mt-3 w-[36rem] -translate-x-1/2 border border-border bg-surface p-6 shadow-xl">
          <div className="grid grid-cols-2 gap-x-8 gap-y-1">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-background hover:text-navy"
              >
                {service.name}
              </Link>
            ))}
          </div>
          <div className="mt-3 border-t border-border pt-3">
            <Link
              href="/services"
              onClick={() => setOpen(false)}
              className="block px-3 py-2 text-sm font-semibold text-navy hover:text-accent"
            >
              View All Services &rarr;
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
