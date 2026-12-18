"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Phone, Mail, MapPin } from "lucide-react";
import { mainNavLinks } from "@/config/navigation";
import { companyConfig } from "@/config/company";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Top Corporate Utility Bar */}
      <div className="hidden bg-navy text-xs text-white/80 lg:block">
        <Container className="flex h-10 items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {companyConfig.contact.shortAddress}
            </span>
            <a
              href={companyConfig.contact.emailHref}
              className="flex items-center gap-1.5 transition-colors hover:text-gold"
            >
              <Mail className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {companyConfig.contact.email}
            </a>
          </div>
          <div className="flex items-center gap-5">
            <span className="text-white/60">{companyConfig.motto}</span>
            <a
              href={companyConfig.contact.phoneHref}
              className="flex items-center gap-1.5 font-semibold text-gold hover:text-white"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {companyConfig.contact.phoneDisplay}
            </a>
          </div>
        </Container>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-border-subtle bg-white/95 backdrop-blur-md">
        <Container className="flex h-20 items-center justify-between gap-4">
          {/* Official Brand Logo */}
          <Link href="/" className="group flex items-center gap-3">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-border-subtle bg-white shadow-xs transition-transform group-hover:scale-105">
              <Image
                src={companyConfig.images.logo}
                alt="Community Workforce Solutions Liberia Incorporated Logo"
                fill
                priority
                sizes="48px"
                className="object-contain p-0.5"
              />
            </div>
            <div className="leading-tight">
              <span className="block font-heading text-base font-bold text-navy sm:text-lg">
                Community Workforce Solutions
              </span>
              <span className="block text-[11px] font-medium uppercase tracking-wider text-muted-text">
                Liberia Incorporated
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {mainNavLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "font-semibold text-navy"
                      : "text-muted-text hover:text-navy"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute inset-x-3.5 -bottom-[22px] h-0.5 bg-gold" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <Button
              href="/contact"
              variant="primary"
              size="sm"
              className="hidden lg:inline-flex"
            >
              Contact Us
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex items-center justify-center rounded-md border border-border-subtle p-2.5 text-navy hover:bg-light-gray lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}