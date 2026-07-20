const INDUSTRIES = [
  "Education",
  "Finance",
  "Enterprise & MIS",
  "Retail",
  "Manufacturing",
  "Public Sector",
];

export default function TrustBar() {
  return (
    <div className="border-y border-border bg-surface">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-6 py-8 text-center sm:flex-row sm:justify-between sm:gap-6 sm:px-8 sm:text-left lg:px-10">
        <span className="shrink-0 text-sm font-semibold uppercase tracking-widest text-muted">
          Trusted across industries
        </span>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:justify-end">
          {INDUSTRIES.map((industry) => (
            <span key={industry} className="text-sm font-medium text-navy/70">
              {industry}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
