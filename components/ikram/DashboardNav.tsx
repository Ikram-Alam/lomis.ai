import Link from "next/link";
import { logout } from "@/app/ikram/actions";

export default function DashboardNav({ active }: { active: "blog" | "jobs" | "portfolio" }) {
  const tabClass = (tab: "blog" | "jobs" | "portfolio") =>
    `text-sm font-medium ${
      active === tab ? "text-navy underline underline-offset-4" : "text-muted hover:text-navy"
    }`;

  return (
    <div className="flex items-center justify-between border-b border-border pb-6">
      <nav className="flex gap-6">
        <Link href="/ikram" className={tabClass("blog")}>
          Blog
        </Link>
        <Link href="/ikram/jobs" className={tabClass("jobs")}>
          Jobs
        </Link>
        <Link href="/ikram/portfolio" className={tabClass("portfolio")}>
          Portfolio
        </Link>
      </nav>
      <form action={logout}>
        <button type="submit" className="text-sm font-medium text-muted hover:text-navy">
          Sign Out
        </button>
      </form>
    </div>
  );
}
