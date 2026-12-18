"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Mail, X } from "lucide-react";
import { mainNavLinks } from "@/config/navigation";
import { companyConfig } from "@/config/company";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-navy-dark/70 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
          <div>
            <p className="font-heading text-base font-bold text-navy">
              {companyConfig.shortName}
            </p>
            <p className="text-[11px] text-muted-text">Liberia Incorporated</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-navy hover:bg-light-gray"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-5">
          {mainNavLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={cn(
                  "block rounded-md px-3.5 py-3 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-navy text-white"
                    : "text-dark-text hover:bg-light-gray hover:text-corporate-blue"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-border-subtle bg-light-gray p-5 space-y-4">
          <Button
            href="/contact"
            variant="gold"
            className="w-full"
            onClick={onClose}
          >
            Request Workforce Solutions
          </Button>

          <div className="space-y-2 text-xs text-muted-text">
            <a
              href={companyConfig.contact.phoneHref}
              className="flex items-center gap-2 hover:text-navy"
            >
              <Phone className="h-3.5 w-3.5 text-corporate-blue" />
              <span>{companyConfig.contact.phoneDisplay}</span>
            </a>
            <a
              href={companyConfig.contact.emailHref}
              className="flex items-center gap-2 break-all hover:text-navy"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-corporate-blue" />
              <span>{companyConfig.contact.email}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}