import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found | Ramzy Athaya Muhammad" };

export default function NotFound() {
  return (
    <div className="wrap grid min-h-[80svh] content-center gap-6">
      <svg viewBox="0 0 400 60" className="w-full max-w-md" aria-hidden="true" fill="none">
        <path d="M0 30H165M235 30H400" stroke="var(--line)" strokeWidth="2" />
        <path d="M0 30H165" pathLength={100} className="flow" stroke="var(--accent)" strokeWidth="3" />
        <path d="M175 20l20 20m0-20l-20 20" stroke="var(--alert)" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <h1 className="h2">404: no route to this page</h1>
      <p className="max-w-md text-lg text-muted">The link may be old or mistyped. Everything on this site is on the home page.</p>
      <div><Link href="/" className="btn btn-main">Go to the home page</Link></div>
    </div>
  );
}
