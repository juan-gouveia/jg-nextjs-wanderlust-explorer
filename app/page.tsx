import { ArrowRight } from "lucide-react";
import Link from "next/link";
import FeaturedExperiences from "../components/FeaturedExperiences";
import HeroSection from "../components/HeroSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Descubre experiencias únicas
            </h2>
            <p className="mt-1 text-slate-600">
              Las mejor valoradas por nuestros viajeros.
            </p>
          </div>

          <Link
            href="/experiences"
            className="inline-flex h-10 items-center gap-2 rounded-lg px-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-1"
          >
            Ver todas
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <FeaturedExperiences />
      </section>
    </main>
  );
}
