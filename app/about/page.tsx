import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/AnimatedSection";
import { AnimatedButton } from "@/components/AnimatedButton";
import dashboardImage from "@/app/assets/img/dashbaord.png";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about BongClock - Our mission to revolutionize time tracking and workforce management",
};

const values = [
  {
    title: "Transparency",
    description: "We believe in transparent time tracking that builds trust between employers and employees.",
    icon: "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z",
  },
  {
    title: "Privacy",
    description: "Your data is secure with us. We implement industry-leading security measures to protect your information.",
    icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
  },
  {
    title: "Innovation",
    description: "We continuously innovate to provide the best time tracking experience with cutting-edge technology.",
    icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
  },
  {
    title: "Simplicity",
    description: "Complex problems deserve simple solutions. We make time tracking effortless and intuitive.",
    icon: "M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4",
  },
];

const stats = [
  { label: "Active Users", value: "10,000+" },
  { label: "Companies", value: "500+" },
  { label: "Hours Tracked", value: "1M+" },
  { label: "Countries", value: "50+" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <AnimatedSection delay={0}>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                About BongClock
              </h1>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                We&apos;re on a mission to revolutionize how teams track time and manage productivity.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <AnimatedSection delay={0}>
              <div className="relative rounded-xl overflow-hidden shadow-2xl">
                <div className="aspect-video bg-gray-100">
                  <Image
                    src={dashboardImage}
                    alt="BongClock Dashboard"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="flex flex-col gap-6">
                <h2 className="text-3xl font-bold text-gray-900">
                  Our Story
                </h2>
                <div className="space-y-4 text-lg leading-8 text-gray-600">
                  <p>
                    BongClock was born from a simple observation: traditional time tracking methods 
                    are outdated, inaccurate, and frustrating for both employers and employees.
                  </p>
                  <p>
                    We set out to create a solution that combines the power of automation with 
                    respect for privacy, giving teams the insights they need without the hassle.
                  </p>
                  <p>
                    Today, BongClock helps thousands of companies worldwide manage their workforce 
                    more efficiently, with features that adapt to different work styles and needs.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-zinc-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <AnimatedSection key={stat.label} delay={index * 0.1}>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#00408C] sm:text-5xl">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-sm font-medium text-gray-600">
                    {stat.label}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <AnimatedSection delay={0}>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Our Values
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                The principles that guide everything we do
              </p>
            </AnimatedSection>
          </div>

          <div className="mx-auto mt-16 max-w-6xl">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value, index) => (
                <AnimatedSection key={value.title} delay={0.3 + index * 0.1}>
                  <div className="flex flex-col gap-4 rounded-lg bg-white p-6 shadow-sm">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#00408C]/10">
                      <svg
                        className="h-6 w-6 text-[#00408C]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d={value.icon}
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {value.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {value.description}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-gradient-to-br from-[#1a1b3d] via-[#2d1b4e] to-[#1a1b3d] py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(147,51,234,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(147,51,234,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <AnimatedSection delay={0}>
              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Our Mission
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <p className="mt-6 text-lg leading-8 text-gray-300">
                To empower teams with intelligent time tracking solutions that respect privacy, 
                boost productivity, and create a better work experience for everyone.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.3} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center">
              <AnimatedButton
                href="/contact"
                variant="primary"
                className="w-fit bg-[#00408C] hover:bg-[#4A3CE8] text-white"
              >
                Join Us
              </AnimatedButton>
              <Link
                href="/features"
                className="text-base font-medium text-white hover:text-gray-300"
              >
                Explore Features →
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}

