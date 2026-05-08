import type { Metadata } from "next";
import Image from "next/image";
import { Building2, Camera, CircleGauge, HandCoins, Headphones, Siren } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { features, selectedServices, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Home",
  description:
    "CiT SOLUTIONS delivers premium CCTV installation and 24/7 monitoring for homes, businesses, factories, and warehouses.",
};

const trustStats = [
  { label: "Installations", value: "100+" },
  { label: "Support", value: "24/7" },
  { label: "Service Rating", value: "5-Star" },
];

const selectedServiceIcons = [Building2, CircleGauge, Siren, Headphones];

export default function Home() {
  return (
    <div>
      <section className="relative isolate min-h-[90vh] overflow-hidden">
        <Image
          src="/images/cctv-hero-2.png"
          alt="Modern CCTV camera for secure surveillance"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-bg-primary/75" />
        <div className="absolute inset-0 security-grid opacity-40" />
        <div className="absolute inset-0 digital-mesh opacity-25" />
        <div className="relative flex w-full flex-col px-4 py-24 md:px-8 md:py-32 lg:px-14">
          <h1 className="max-w-3xl text-4xl font-black leading-tight md:text-6xl">
            <span className="hero-gradient-text">{siteConfig.tagline}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg font-semibold text-white md:text-2xl">
            {siteConfig.subtitle}
          </p>
          <p className="mt-5 max-w-2xl text-sm text-text-secondary md:text-base">
            {siteConfig.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/contact">Get a Free Quote</Button>
            <Button href="/services" variant="secondary">
              Our Services
            </Button>
          </div>
        </div>
      </section>

      <section className="w-full px-4 py-20 md:px-8 lg:px-14">
        <SectionHeading title="Security Features Built for Confidence" />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <FadeIn key={feature.title} delay={index * 0.08}>
              <FeatureCard title={feature.title} icon={feature.icon} />
            </FadeIn>
          ))}
        </div>
      </section>
      <div className="section-divider mx-4 md:mx-8 lg:mx-14" />

      <section className="w-full px-4 py-14 md:px-8 lg:px-14">
        <FadeIn className="mx-auto w-full md:w-[49%]">
          <article className="water-wave-frame relative overflow-hidden rounded-[1.3rem] border border-cyan-300/35 bg-[#0f2b7a] p-3 shadow-[0_20px_50px_rgba(0,16,67,0.48)] md:p-4">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(255,255,255,0.16),transparent_42%)]" />
            <div className="absolute -right-10 top-0 h-full w-36 rotate-[22deg] bg-[#1e4fb7]/35 blur-md" />
            <div className="relative flex flex-col items-center gap-3 text-center">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/40 bg-white/15 backdrop-blur-sm md:h-12 md:w-12">
                <HandCoins className="h-5 w-5 text-white md:h-6 md:w-6" strokeWidth={2.4} />
              </div>
              <div className="max-w-3xl">
                <p className="text-xl font-black uppercase leading-tight text-white md:text-[1.5rem]">
                  PREMIUM SECURITY.
                </p>
                <p className="text-xl font-black uppercase leading-tight text-yellow-300 md:text-[1.5rem]">
                  SMART PRICES.
                </p>
                <p className="text-xl font-black uppercase leading-tight text-yellow-300 md:text-[1.5rem]">
                  MAXIMUM VALUE.
                </p>
                <p className="mt-2 text-xs font-semibold text-slate-100/90 md:text-sm">
                  Top quality systems at prices that make sense.
                </p>
              </div>
            </div>
            <div className="absolute bottom-0 left-10 h-3 w-10 -skew-x-[35deg] rounded-t-lg bg-[#0f2b7a]" />
          </article>
        </FadeIn>
      </section>
      <div className="section-divider mx-4 md:mx-8 lg:mx-14" />

      <section className="w-full px-4 py-16 md:px-8 lg:px-14">
        <SectionHeading title="Few Selected Services" />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {selectedServices.map((service, index) => {
            const Icon = selectedServiceIcons[index];
            return <FeatureCard key={service} title={service} icon={Icon ?? Camera} />;
          })}
        </div>
      </section>
      <div className="section-divider mx-4 md:mx-8 lg:mx-14" />

      <section className="w-full px-4 py-16 md:px-8 lg:px-14">
        <SectionHeading
          title="Trusted by Homes & Businesses"
          description="Reliable systems, consistent support, and service quality that keeps clients protected."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {trustStats.map((item, index) => (
            <FadeIn
              key={item.label}
              delay={index * 0.12}
              className="glass-card rounded-2xl p-8 text-center"
            >
              <p className="text-4xl font-black text-accent-cyan">{item.value}</p>
              <p className="mt-2 text-sm uppercase tracking-wider text-text-secondary">{item.label}</p>
            </FadeIn>
          ))}
        </div>
      </section>
      <div className="section-divider mx-4 md:mx-8 lg:mx-14" />

      <section className="w-full px-4 pb-8 md:px-8 lg:px-14">
        <div className="grid gap-6 md:grid-cols-2">
          <FadeIn className="overflow-hidden rounded-3xl border border-white/15">
            <Image
              src="/images/home-security-premium.jpg"
              alt="Modern home security and surveillance setup"
              width={1200}
              height={900}
              className="h-full w-full object-cover"
            />
          </FadeIn>
          <FadeIn delay={0.12} className="glass-card rounded-3xl p-8">
            <h3 className="text-2xl font-black text-white">Customer Value You Feel Every Day</h3>
            <ul className="mt-5 space-y-3 text-sm text-text-secondary">
              <li>Fast response and practical recommendations based on your exact site.</li>
              <li>System handover and app guidance so your team can monitor with confidence.</li>
              <li>Scalable solutions from a single camera to full multi-zone deployments.</li>
              <li>Long-term reliability with dependable after-sales support and maintenance.</li>
            </ul>
          </FadeIn>
        </div>
      </section>

      <section className="w-full px-4 pb-20 md:px-8 lg:px-14">
        <div className="rounded-3xl border border-accent-cyan/30 bg-bg-secondary px-6 py-12 text-center">
          <h2 className="text-3xl font-black md:text-4xl">Ready to secure your property?</h2>
          <p className="mx-auto mt-4 max-w-xl text-text-secondary">
            Speak to CiT Solutions and get a CCTV package tailored to your exact needs.
          </p>
          <div className="mt-7">
            <Button href="/contact">Contact Us Today!</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
