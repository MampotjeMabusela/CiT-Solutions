import type { Metadata } from "next";
import Image from "next/image";
import { ShieldCheck, Wrench, Smartphone, BadgeCheck } from "lucide-react";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialRotator } from "@/components/why-us/TestimonialRotator";

export const metadata: Metadata = {
  title: "Why Us",
  description: "See why clients choose CiT Solutions for dependable CCTV systems.",
};

const reasons = [
  {
    title: "RELIABLE & SECURE",
    description: "Robust systems with encrypted feeds and consistent performance.",
    icon: ShieldCheck,
  },
  {
    title: "PROFESSIONAL INSTALLATION",
    description: "Neat, certified installation by experts with clean cable management.",
    icon: BadgeCheck,
  },
  {
    title: "REMOTE ACCESS ANYWHERE",
    description: "Monitor your property on the go across mobile and desktop devices.",
    icon: Smartphone,
  },
  {
    title: "AFTER-SALES SUPPORT",
    description: "Continued technical support whenever needed.",
    icon: Wrench,
  },
];

export default function WhyUsPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="lock-pattern absolute inset-0 opacity-30" />
      <div className="relative w-full px-4 py-14 md:px-8 lg:px-14">
        <section className="relative overflow-hidden rounded-3xl border border-white/15 p-10 md:p-14">
          <Image
            src="/images/why-us-hero-bg.png"
            alt="Security team response scene"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-bg-primary/75" />
          <div className="absolute inset-0 security-grid opacity-25" />
          <div className="relative">
            <h1 className="text-4xl font-black md:text-5xl">Why Choose CiT Solutions?</h1>
            <p className="mt-4 max-w-3xl text-text-secondary">
              Proven service quality, trusted equipment, and dedicated support from planning to
              long-term operation.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SectionHeading title="What Sets Us Apart" />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {reasons.map((reason, index) => (
              <FadeIn key={reason.title} delay={index * 0.08}>
                <FeatureCard
                  title={reason.title}
                  description={reason.description}
                  icon={reason.icon}
                />
              </FadeIn>
            ))}
          </div>
          <div className="mt-8 space-y-4">
            {reasons.map((reason) => (
              <details key={reason.title} className="glass-card rounded-2xl p-5">
                <summary className="cursor-pointer list-none font-bold text-white">
                  {reason.title}
                </summary>
                <p className="mt-3 text-sm text-text-secondary">{reason.description}</p>
              </details>
            ))}
          </div>
        </section>
        <div className="section-divider mt-14" />

        <section className="mt-16 overflow-hidden rounded-3xl border border-white/15">
          <div className="grid grid-cols-1 bg-bg-primary md:grid-cols-2">
            <div className="border-b border-white/10 p-6 font-bold text-white md:border-r md:border-b-0">
              Feature
            </div>
            <div className="p-6 font-bold text-white">CiT Solutions Value</div>
          </div>
          {[
            ["System Reliability", "Stable, secure, long-term surveillance performance"],
            ["Installation Quality", "Professional and neat setups by experts"],
            ["Access & Control", "Remote access anywhere with real-time visibility"],
            ["Ongoing Support", "Responsive after-sales support and guidance"],
          ].map(([feature, value]) => (
            <div key={feature} className="grid grid-cols-1 border-t border-white/10 md:grid-cols-2">
              <div className="bg-bg-primary/70 p-6 text-text-secondary">{feature}</div>
              <div className="bg-bg-secondary/70 p-6 text-white">{value}</div>
            </div>
          ))}
        </section>
        <div className="section-divider mt-10" />

        <section className="mt-12 grid gap-4 md:grid-cols-4">
          {["Fast Site Assessment", "Transparent Pricing", "Scalable Upgrades", "Dedicated Support"].map(
            (item, index) => (
              <FadeIn
                key={item}
                delay={index * 0.08}
                className="rounded-2xl border border-accent-cyan/25 bg-accent-cyan/10 px-4 py-4 text-center text-sm font-semibold text-accent-cyan"
              >
                {item}
              </FadeIn>
            ),
          )}
        </section>
        <div className="section-divider mt-10" />

        <section className="mt-12">
          <SectionHeading
            title="What Our Clients Say"
            description="Trusted feedback from clients who value CiT Solutions for quality, reliability, and professional service."
          />
          <TestimonialRotator />
        </section>
      </div>
    </div>
  );
}
