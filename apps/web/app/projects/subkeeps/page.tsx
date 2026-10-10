import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Globe } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { GithubIcon } from "@/components/social-icons";
import { SubSubscriptionsCard } from "@/components/sub-subscriptions-card";
import { SubTransactionsCard } from "@/components/sub-transactions-card";
import { SubDashboardCard } from "@/components/sub-dashboard-card";
import { SubCalendarCard } from "@/components/sub-calendar-card";
import { SubStatsCard } from "@/components/sub-stats-card";

export const metadata = {
  title: "SubKeeps - Yoga Dharma Portfolio",
};

const stack = ["Next.js", "Expo"];

export default function SubKeepsPage() {
  return (
    <main className="mx-auto w-full max-w-[1000px] px-6 pb-10 pt-4">
      <Navbar />
      <section className="pt-10 md:pt-14">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft size={15} />
          Back
        </Link>
        <div className="mt-4 flex items-center gap-3">
          <Image
            src="/subkeeps-icon.png"
            alt="SubKeeps app icon"
            width={40}
            height={40}
            className="rounded-xl border border-white/10"
            loading="lazy"
          />
          <h1 className="text-2xl font-semibold tracking-tight">SubKeeps</h1>
        </div>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-xs text-muted-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href="https://subkeeps.my.id/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-white"
          >
            <Globe size={15} />
            Website
          </a>
          <a
            href="https://github.com/YogaDharma21/subkeep"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <GithubIcon />
            GitHub
          </a>
        </div>

        <div className="mt-10 space-y-12">
          <section>
            <h2 className="text-lg font-semibold tracking-tight">Context</h2>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              SubKeeps is a mobile-first finance tracker for daily money and
              recurring subscriptions. It holds transactions, accounts, budgets,
              and a sub tracker with trials, billing cycles, reminders, and a
              calendar. Recording a sub payment logs the expense at once. See
              the live product at subkeeps.my.id.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold tracking-tight">
              Subscriptions
            </h2>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              Each sub has price, cycle, category, start date, and next billing.
              Cycles run daily, weekly, monthly, quarterly, semi-annual, and
              yearly. Trials show a trial badge and end date. Suspend keeps
              history without future billing. Templates cover Netflix, Spotify,
              ChatGPT, and iCloud.
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
              <SubSubscriptionsCard />
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold tracking-tight">
              Transactions
            </h2>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              Transactions stand alone from subscriptions. They cover expense,
              income, and transfer across 20 plus categories and accounts such
              as checking, savings, cash, e-wallet, and credit. Browse per
              month, search by note or category, and export to CSV. Sub payments
              show a Sub badge and link back to the subscription.
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
              <SubTransactionsCard />
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold tracking-tight">Dashboard</h2>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              Home holds net worth, income versus expense, top categories, and a
              monthly sub cost preview. Accounts split checking, savings, cash,
              e-wallet, and credit. Switch months to compare cash flow.
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
              <SubDashboardCard />
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold tracking-tight">
              Billing calendar
            </h2>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              The calendar projects recurring billing across the month. Dots
              mark due dates, emerald marks trials. Tap a date to see what bills
              that day and how daily cash flow moves.
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
              <SubCalendarCard />
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold tracking-tight">
              Trends and budgets
            </h2>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              Stats track sub spend by cost or by count, with a six month trend
              that respects start dates. Budgets set monthly caps per category
              with progress bars and over-budget flags. Copy last month to start
              a new month fast.
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
              <SubStatsCard />
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold tracking-tight">
              See more of my works
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                { title: "FocusTrackers", href: "/projects/focustrackers" },
                { title: "PocketChecker", href: "/projects/pocketchecker" },
              ].map((project) => (
                <Link
                  key={project.href}
                  href={project.href}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 transition-colors hover:border-white/20"
                >
                  <span className="text-sm font-medium">{project.title}</span>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                  />
                </Link>
              ))}
            </div>
          </section>
        </div>
      </section>
      <Footer />
    </main>
  );
}
