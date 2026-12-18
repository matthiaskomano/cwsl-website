import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, MessageSquare } from "lucide-react";
import { companyConfig } from "@/config/company";
import { footerQuickLinks, footerServiceLinks } from "@/config/navigation";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const activeSocials = companyConfig.socialLinks.filter((s) => s.enabled);

  return (
    <footer className="bg-navy text-white">
      <div className="h-1 w-full bg-gold" aria-hidden="true" />

      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-white p-0.5 shadow-xs">
                <Image
                  src={companyConfig.images.logo}
                  alt="Community Workforce Solutions Liberia Incorporated Logo"
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-heading text-base font-bold leading-tight text-white">
                  Community Workforce Solutions
                </p>
                <p className="text-[11px] uppercase tracking-wider text-white/60">
                  Liberia Incorporated
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/75">
              Reliable recruitment, manpower supply, and workforce development
              services connecting qualified Liberian talent with industrial and
              economic growth.
            </p>
            <p className="border-l-2 border-gold pl-3 text-xs font-semibold tracking-wide text-gold">
              &ldquo;{companyConfig.motto}&rdquo;
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-gold">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/75 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-gold">
              Core Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerServiceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/75 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Contact */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-gold">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{companyConfig.contact.address}</span>
              </li>
              <li>
                <a
                  href={companyConfig.contact.phoneHref}
                  className="flex items-center gap-2.5 transition-colors hover:text-gold"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold" />
                  <span>{companyConfig.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={companyConfig.contact.emailHref}
                  className="flex items-start gap-2.5 break-all transition-colors hover:text-gold"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>{companyConfig.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={companyConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-white/20 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-gold hover:text-gold"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-gold" />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-navy-dark">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-xs text-white/60 sm:flex-row">
          <p>
            &copy; {currentYear} {companyConfig.name}. All rights reserved.
          </p>

          {activeSocials.length > 0 && (
            <div className="flex items-center gap-5">
              {activeSocials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    social.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="transition-colors hover:text-gold"
                >
                  {social.name}
                </a>
              ))}
            </div>
          )}
        </Container>
      </div>
    </footer>
  );
}