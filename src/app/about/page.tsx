import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about CiT Solutions and our CCTV security ethos.",
};

const values = ["Reliability", "Professionalism", "Innovation", "Customer Focus"];

export default function AboutPage() {
  return (
    <div className="w-full px-4 py-14 md:px-8 lg:px-14">
      <section className="relative overflow-hidden rounded-3xl">
        <Image
          src="/images/about-banner.jpg"
          alt="Security operations and CCTV technology banner"
          width={1400}
          height={600}
          priority
          className="h-[320px] w-full object-cover"
        />
        <div className="absolute inset-0 bg-bg-primary/70" />
        <div className="absolute inset-0 security-grid opacity-30" />
        <div className="absolute inset-0 grid place-items-center text-center">
          <h1 className="text-4xl font-black md:text-5xl">About CiT Solutions</h1>
        </div>
      </section>

      <section className="mt-16 grid gap-10 md:grid-cols-2 md:items-center">
        <FadeIn>
          <SectionHeading title="Who We Are" centered={false} />
          <p className="mt-6 text-sm leading-7 text-text-secondary md:text-base">
            CiT Solutions is a dedicated security provider specialising in CCTV installation and
            monitoring. We believe in delivering complete security for total peace of mind. From a
            single camera to a full system, we tailor solutions for homes, businesses, factories
            and warehouses.
          </p>
          <p className="mt-4 text-sm leading-7 text-text-secondary md:text-base">
            Our approach combines practical security design, careful system planning, and support
            that continues well after installation. Every project is designed to remain reliable as
            your needs evolve.
          </p>
          <p className="mt-6 text-lg font-bold text-accent-cyan">Mission: Your Security, Our Priority.</p>
        </FadeIn>
        <FadeIn delay={0.15}>
          <Image
            src="/images/installation-tech-final.png"
            alt="Technician installing CCTV camera"
            width={800}
            height={700}
            className="h-full rounded-2xl object-cover"
          />
        </FadeIn>
      </section>
      <div className="section-divider mt-14" />

      <section className="relative mt-16 overflow-hidden rounded-3xl border border-white/15 p-6 md:p-10">
        <Image
          src="/images/about-core-values-monitoring.png"
          alt="Advanced CCTV monitoring control room display"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-bg-primary/70" />
        <div className="absolute inset-0 security-grid opacity-20" />
        <div className="relative">
          <SectionHeading title="Core Values" />
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {values.map((value, index) => (
              <FadeIn
                key={value}
                delay={index * 0.08}
                className="glass-card rounded-2xl bg-bg-primary/35 p-6 text-center"
              >
                <p className="font-bold text-white">{value}</p>
              </FadeIn>
            ))}
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <FadeIn className="glass-card rounded-2xl bg-bg-primary/35 p-6">
              <p className="text-3xl font-black text-accent-cyan">Tailored Design</p>
              <p className="mt-3 text-sm text-text-secondary">
                We assess each property layout and recommend the right camera placement, storage,
                and monitoring strategy for complete coverage.
              </p>
            </FadeIn>
            <FadeIn delay={0.08} className="glass-card rounded-2xl bg-bg-primary/35 p-6">
              <p className="text-3xl font-black text-accent-cyan">Neat Execution</p>
              <p className="mt-3 text-sm text-text-secondary">
                Our professional installation focuses on clean routing, stable configuration, and
                dependable performance from day one.
              </p>
            </FadeIn>
            <FadeIn delay={0.16} className="glass-card rounded-2xl bg-bg-primary/35 p-6">
              <p className="text-3xl font-black text-accent-cyan">Reliable Support</p>
              <p className="mt-3 text-sm text-text-secondary">
                We remain available after project completion to help with updates, diagnostics,
                and system improvements as your needs grow.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
