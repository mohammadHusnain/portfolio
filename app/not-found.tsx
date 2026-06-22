import Link from "next/link";
import { buttonClassName } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="section-pad min-h-screen pt-24">
      <section className="surface-panel mx-auto max-w-3xl p-6 text-center sm:p-10">
        <p className="section-kicker">404</p>
        <h1 className="mt-4 font-display text-h1 font-semibold text-foreground">
          Page not found
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-body text-muted">
          The page you are looking for does not exist or has moved.
        </p>
        <Link
          className={buttonClassName("primary", "mt-8")}
          data-cursor="hover"
          href="/"
        >
          Back Home
        </Link>
      </section>
    </main>
  );
}
