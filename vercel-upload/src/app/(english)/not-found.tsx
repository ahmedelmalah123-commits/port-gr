import Link from "next/link";
import { SiteHeader } from "@/components/portfolio";

export default function NotFound() {
  return (
    <>
      <SiteHeader locale="en" />
      <main className="not-found">
        <span>404 / MALA7</span>
        <h1>This page took a different turn.</h1>
        <Link className="button button-primary" href="/">Back to the portfolio <span aria-hidden="true">↗</span></Link>
      </main>
    </>
  );
}
