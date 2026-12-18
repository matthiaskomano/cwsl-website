import { Suspense } from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageSquare, Phone, User } from "lucide-react";
import { companyConfig } from "@/config/company";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Community Workforce Solutions Liberia Incorporated (CWSL) in Camp #4, Yekepa, Nimba County, Liberia. Call 0776832711, email, or message us on WhatsApp.",
};

export default function ContactPage() {
  const { contact } = companyConfig;

  return (
    <>
      <PageHeader
        eyebrow="Contact CWSL"
        title="Let's Discuss Your Workforce Needs"
        description="Reach our headquarters in Yekepa, Nimba County for manpower supply proposals, local recruitment partnerships, or career registration inquiries."
        breadcrumbLabel="Contact Us"
        backgroundImage={companyConfig.images.contactBanner}
      />

      <section className="bg-light-gray py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Official Contact Details */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-border-subtle bg-navy p-7 text-white shadow-sm sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                  Official Headquarters
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-white">
                  {companyConfig.name}
                </h2>

                <ul className="mt-7 space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <p className="font-semibold text-white">Office Address</p>
                      <p className="mt-0.5 text-white/80">{contact.address}</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <p className="font-semibold text-white">Telephone</p>
                      <a
                        href={contact.phoneHref}
                        className="mt-0.5 block text-white/80 transition-colors hover:text-gold"
                      >
                        {contact.phoneDisplay} ({contact.phoneInternational})
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <p className="font-semibold text-white">Email</p>
                      <a
                        href={contact.emailHref}
                        className="mt-0.5 block break-all text-white/80 transition-colors hover:text-gold"
                      >
                        {contact.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <User className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <p className="font-semibold text-white">
                        Chief Executive Officer
                      </p>
                      <p className="mt-0.5 text-white/80">
                        {companyConfig.ceo}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <p className="font-semibold text-white">Office Hours</p>
                      <p className="mt-0.5 text-white/80">
                        {contact.businessHours}
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="mt-8 border-t border-white/15 pt-6">
                  <a
                    href={contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-gold-dark hover:text-white"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    Chat With CWSL on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-2xl border border-border-subtle bg-white p-8 text-sm text-muted-text">
                    Loading contact form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>

          {/* Configurable Google Maps Embed */}
          <div className="mt-12 overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-2 border-b border-border-subtle px-6 py-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-heading text-base font-bold text-navy">
                  Our Location in Yekepa, Nimba County
                </h3>
                <p className="text-xs text-muted-text">{contact.address}</p>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Yekepa+Nimba+County+Liberia"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-corporate-blue hover:text-navy"
              >
                Open in Google Maps &rarr;
              </a>
            </div>
            <div className="aspect-[16/7] w-full min-h-[300px]">
              <iframe
                title="Community Workforce Solutions Liberia Incorporated Location Map"
                src={companyConfig.googleMapsEmbedUrl}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}