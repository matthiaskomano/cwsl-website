import {
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  Database,
  FileCheck2,
  GraduationCap,
  Handshake,
  HardHat,
  HeartHandshake,
  MapPin,
  Scale,
  ShieldCheck,
  Target,
  TrendingUp,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { IconName, ServiceItem } from "@/types";
import { cn } from "@/lib/utils";

export const iconMap: Record<IconName, LucideIcon> = {
  Users,
  HardHat,
  Database,
  ShieldCheck,
  Truck,
  Handshake,
  GraduationCap,
  FileCheck2,
  Award,
  Building2,
  MapPin,
  Target,
  CheckCircle2,
  Briefcase,
  HeartHandshake,
  TrendingUp,
  Scale,
};

interface ServiceCardProps {
  service: ServiceItem;
  detailed?: boolean;
  className?: string;
}

export function ServiceCard({
  service,
  detailed = false,
  className,
}: ServiceCardProps) {
  const Icon = iconMap[service.icon] || Users;

  return (
    <article
      id={detailed ? service.slug : undefined}
      className={cn(
        "group relative flex flex-col rounded-xl border border-border-subtle bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-corporate-blue/40 hover:shadow-md sm:p-7",
        className
      )}
    >
      <div className="mb-5 flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy/5 text-corporate-blue transition-colors duration-300 group-hover:bg-navy group-hover:text-gold">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        <span className="font-heading text-xs font-bold tracking-widest text-muted-text/60">
          {service.id}
        </span>
      </div>

      <h3 className="text-lg font-bold leading-snug text-navy transition-colors group-hover:text-corporate-blue">
        {service.title}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-muted-text">
        {detailed ? service.fullDescription : service.shortDescription}
      </p>

      {detailed && service.highlights.length > 0 && (
        <ul className="mt-5 space-y-2 border-t border-border-subtle pt-4">
          {service.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-dark-text"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}