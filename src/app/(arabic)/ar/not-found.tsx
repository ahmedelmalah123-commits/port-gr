import Link from "next/link";
import { SiteHeader } from "@/components/portfolio";

export default function ArabicNotFound() {
  return (
    <>
      <SiteHeader locale="ar" />
      <main className="not-found">
        <span>٤٠٤ / MALA7</span>
        <h1>الصفحة دي خدت طريق تاني.</h1>
        <Link className="button button-primary" href="/ar">العودة للموقع <span aria-hidden="true">↗</span></Link>
      </main>
    </>
  );
}
