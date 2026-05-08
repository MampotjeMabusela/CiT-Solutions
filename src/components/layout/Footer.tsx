import Link from "next/link";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { navLinks, selectedServices, siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-bg-primary">
      <div className="grid w-full gap-8 px-4 py-14 md:grid-cols-4 md:px-8 lg:px-12">
        <div>
          <Image
            src="/cit-logo.svg"
            alt="CiT Solutions logo"
            width={430}
            height={90}
            className="h-auto w-[220px] md:w-[320px]"
          />
          <p className="mt-3 text-sm text-text-secondary">{siteConfig.description}</p>
        </div>
        <div>
          <h4 className="font-bold text-white">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm text-text-secondary">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-accent-cyan">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white">Services</h4>
          <ul className="mt-4 space-y-2 text-sm text-text-secondary">
            {selectedServices.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white">Contact</h4>
          <ul className="mt-4 space-y-2 text-sm text-text-secondary">
            <li>Call: {siteConfig.contact.call}</li>
            <li>WhatsApp: {siteConfig.contact.whatsapp}</li>
            <li>Email: {siteConfig.contact.email}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-text-secondary">
        <p className="flex items-center justify-center gap-2 text-sm font-medium text-slate-300">
          <ShieldCheck className="h-4 w-4 text-accent-cyan" />
          CiT SOLUTIONS - Your Security, Our Priority. © 2026. All rights reserved.
        </p>
        <p className="mt-2 text-xs text-slate-400">This website was developed by Mampotje Mabusela.</p>
      </div>
    </footer>
  );
}
