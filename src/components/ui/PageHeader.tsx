import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  backgroundImage?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
  backgroundImage,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24">
      {backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${backgroundImage})` }}
          aria-hidden="true"
        />
      )}
      <div
        className="absolute inset-0 bg-navy/80"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-1 bg-gold"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-xs font-medium text-white/70"
        >
          <Link href="/" className="transition-colors hover:text-gold">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-gold" />
          <span className="text-white">{breadcrumbLabel}</span>
        </nav>

        <div className="max-w-3xl animate-fade-in-up">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            {eyebrow}
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
            {description}
          </p>
        </div>
      </Container>
    </section>
  );
}