import type { Metadata } from "next";
import Image from "next/image";
import { Camera, Headphones, MonitorCheck, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { selectedServices } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore CiT Solutions CCTV installation and monitoring services.",
};

const serviceBlocks = [
  {
    title: "CCTV Installation",
    description: "Indoor & outdoor, high-definition cameras, expert wiring and setup.",
    icon: Camera,
  },
  {
    title: "24/7 Recording & Monitoring",
    description: "Round-the-clock surveillance with instant alerts.",
    icon: ShieldCheck,
  },
  {
    title: "Remote Viewing",
    description: "Access your cameras anytime, anywhere via mobile or desktop.",
    icon: MonitorCheck,
  },
  {
    title: "After-Sales Support",
    description: "Reliable maintenance and support after installation.",
    icon: Headphones,
  },
];

const serviceDeepDive = [
  {
    title: "CCTV Installation",
    subtitle: "Engineered camera placement and clean deployment.",
    points: [
      "Full indoor and outdoor camera positioning plan based on entry points, blind spots, and traffic flow.",
      "High-definition camera setup, secure cabling, DVR/NVR configuration, and recording optimization.",
      "Neat professional finish with practical routing that protects both appearance and long-term reliability.",
    ],
    bestFor: "Homes, retail spaces, factories, and warehouses requiring clear, dependable visual coverage.",
  },
  {
    title: "24/7 Recording & Monitoring",
    subtitle: "Continuous surveillance for day and night visibility.",
    points: [
      "Round-the-clock recording setup with storage planning aligned to your security and compliance needs.",
      "Motion-aware monitoring options to reduce noise and highlight important activity faster.",
      "Instant alert readiness for unusual activity so response can happen without delay.",
    ],
    bestFor: "Sites where uninterrupted evidence capture and constant oversight are mission-critical.",
  },
  {
    title: "Remote Viewing",
    subtitle: "Secure access to your cameras from anywhere.",
    points: [
      "Mobile and desktop app access setup so authorized users can view live and recorded footage remotely.",
      "User profile configuration and access control to keep viewing privileges secure and structured.",
      "Practical handover guidance so your team can confidently navigate playback, snapshots, and alerts.",
    ],
    bestFor: "Owners and managers who need control while traveling or managing multiple locations.",
  },
  {
    title: "After-Sales Support",
    subtitle: "Reliable post-installation care and technical assistance.",
    points: [
      "Troubleshooting support for connectivity, playback, notifications, and device health.",
      "Maintenance guidance and performance checks to keep footage quality and uptime consistent.",
      "Ongoing technical assistance whenever expansion, upgrades, or refinements are needed.",
    ],
    bestFor: "Clients who value long-term system reliability and responsive support after go-live.",
  },
];

export default function ServicesPage() {
  return (
    <div className="w-full px-4 py-14 md:px-8 lg:px-14">
      <section className="relative overflow-hidden rounded-3xl p-10 md:p-16">
        <Image
          src="/images/security-system.jpg"
          alt="Integrated CCTV security system display"
          fill
          priority
          quality={100}
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-bg-primary/80" />
        <div className="absolute inset-0 security-grid opacity-35" />
        <div className="relative">
          <h1 className="text-4xl font-black md:text-5xl">Our CCTV Services</h1>
          <p className="mt-4 max-w-2xl text-text-secondary">
            Purpose-built surveillance services designed for high reliability, practical control,
            and peace of mind.
          </p>
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading title="In-Depth Service Coverage" />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {serviceBlocks.map((block, index) => (
            <FadeIn key={block.title} delay={index * 0.1}>
              <FeatureCard title={block.title} description={block.description} icon={block.icon} />
            </FadeIn>
          ))}
        </div>
      </section>
      <div className="section-divider mt-14" />

      <section className="mt-14 space-y-4">
        {serviceDeepDive.map((service, index) => (
          <details
            key={service.title}
            open={index === 0}
            className="glass-card luxury-panel group rounded-2xl border border-white/15 p-5 md:p-6"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
              <div>
                <p className="text-base font-extrabold tracking-tight text-white md:text-lg">
                  {service.title}
                </p>
                <p className="mt-1 text-xs font-medium text-accent-cyan md:text-sm">
                  {service.subtitle}
                </p>
              </div>
              <span className="rounded-full border border-accent-cyan/35 bg-accent-cyan/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent-cyan">
                Expand
              </span>
            </summary>
            <ul className="mt-5 space-y-3 text-sm text-text-secondary">
              {service.points.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent-cyan" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-xl border border-accent-orange/30 bg-accent-orange/10 px-4 py-3 text-xs font-medium text-orange-200 md:text-sm">
              <span className="font-bold text-orange-300">Best for:</span> {service.bestFor}
            </p>
          </details>
        ))}
      </section>
      <div className="section-divider mt-14" />

      <section className="mt-14 grid gap-6 md:grid-cols-2">
        <FadeIn className="overflow-hidden rounded-3xl border border-white/15">
          <Image
            src="/images/services-value-left-final.png"
            alt="Protected property with connected security monitoring"
            width={1200}
            height={900}
            className="h-full w-full object-cover"
          />
        </FadeIn>
        <FadeIn delay={0.12} className="glass-card rounded-3xl p-8">
          <h3 className="text-2xl font-black text-white">Service Value Highlights</h3>
          <ul className="mt-5 space-y-3 text-sm text-text-secondary">
            <li>Clear visual coverage with high-definition camera technology.</li>
            <li>24/7 recording for verifiable incidents and operational visibility.</li>
            <li>Instant alerts and remote viewing for faster response decisions.</li>
            <li>Professional and neat installation that protects aesthetics and uptime.</li>
          </ul>
        </FadeIn>
      </section>

      <section className="mt-16 rounded-3xl border border-white/15 bg-bg-secondary p-6">
        <h2 className="text-xl font-black">Few Selected Services</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {selectedServices.map((service) => (
            <span
              key={service}
              className="rounded-full border border-accent-cyan/35 bg-accent-cyan/10 px-4 py-2 text-xs font-semibold tracking-wide text-accent-cyan"
            >
              {service}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-16 text-center">
        <h3 className="text-2xl font-black">Need a custom CCTV package?</h3>
        <p className="mx-auto mt-3 max-w-xl text-text-secondary">
          Speak with our team and let us design the right setup for your property.
        </p>
        <div className="mt-6">
          <Button href="/contact">Get in Touch</Button>
        </div>
      </section>
    </div>
  );
}
