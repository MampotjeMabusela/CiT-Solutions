import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin, MessageCircle, PhoneCall } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { IconChip } from "@/components/ui/IconChip";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact CiT Solutions for CCTV installation and monitoring solutions.",
};

export default function ContactPage() {
  return (
    <div className="w-full px-4 py-14 md:px-8 lg:px-14">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 p-6 md:p-8">
        <Image
          src="/images/contact-page-bg.png"
          alt="Security monitoring control room background"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-bg-primary/72" />
        <div className="absolute inset-0 security-grid opacity-20" />

        <div className="relative">
          <section className="rounded-3xl border border-white/20 bg-white/5 p-10 backdrop-blur-sm md:p-14">
            <h1 className="text-4xl font-black md:text-5xl">Contact CiT Solutions</h1>
            <p className="mt-4 max-w-2xl text-text-secondary">
              Reach out for reliable CCTV installation and monitoring support for your property.
            </p>
          </section>

          <section className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-white/25 bg-white/5 p-6 backdrop-blur-md md:p-8">
              <h2 className="text-2xl font-black">Get in Touch</h2>
              <ul className="mt-6 space-y-4 text-sm text-text-secondary">
                <li className="flex items-center gap-3">
                  <IconChip icon={PhoneCall} size="sm" />
                  <a href={`tel:${siteConfig.contact.call.replaceAll(" ", "")}`} className="hover:text-accent-cyan">
                    {siteConfig.contact.call}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <IconChip icon={MessageCircle} size="sm" />
                  <a href="https://wa.me/27672751330" target="_blank" rel="noopener noreferrer" className="hover:text-accent-cyan">
                    {siteConfig.contact.whatsapp}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <IconChip icon={Mail} size="sm" />
                  <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-accent-cyan">
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <IconChip icon={MapPin} size="sm" />
                  Johannesburg, South Africa
                </li>
              </ul>
              <div className="mt-6 rounded-xl border border-accent-cyan/30 bg-accent-cyan/10 p-4 text-sm text-text-secondary">
                Typical response time: within 24 hours. Emergency support requests are prioritized.
              </div>
            </div>
            <ContactForm />
          </section>
          <div className="section-divider mt-10" />
        </div>
      </div>

      <section className="mt-10 overflow-hidden rounded-2xl border border-white/15">
        <iframe
          title="CiT Solutions location map"
          src="https://www.google.com/maps?q=Sandton%2C+Johannesburg&z=13&output=embed"
          className="h-[360px] w-full border-0 grayscale invert"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </div>
  );
}
