import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/AnimatedSection";
import { AnimatedButton } from "@/components/AnimatedButton";
import dashboardImage from "@/app/assets/img/dashbaord.png";

export const metadata: Metadata = {
  title: "Home",
  description:
    "BongClock - Automatic Time Tracking for Smarter Workforce Management",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Hero Section */}
      <section className="min-h-screen bg-white px-4 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <div className="flex min-h-screen flex-col items-center justify-center gap-12 py-32 lg:flex-row lg:items-center lg:gap-16">
            {/* Left Side - Text Content */}
            <div className="flex w-full flex-col gap-8 lg:w-1/2">
              {/* Top Action Buttons */}
              <AnimatedSection
                delay={0}
                className="flex flex-col gap-4 sm:flex-row sm:items-center"
              >
                <AnimatedButton
                  href="/contact"
                  variant="secondary"
                  className="w-fit text-sm"
                >
                  Talk to an expert
                </AnimatedButton>
                <Link
                  href="/contact"
                  className="text-sm font-medium text-[#00408D] hover:underline"
                >
                  Schedule a live demo &gt;
                </Link>
              </AnimatedSection>

              {/* Main Headline */}
              <AnimatedSection delay={0.2}>
                <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                  Automatic Time Tracking for Smarter Workforce Management
                </h1>
              </AnimatedSection>

              {/* Pricing Information */}
              <AnimatedSection delay={0.3}>
                <p className="max-w-xl text-lg leading-8 text-gray-600">
                  Starting at just{" "}
                  <span className="font-semibold text-[#00408C]">
                    $2.99 per user/month
                  </span>{" "}
                  when billed annually. Start your free 7-day trial—no credit
                  card required.
                </p>
              </AnimatedSection>

              {/* CTA Buttons */}
              <AnimatedSection
                delay={0.4}
                className="flex flex-col gap-4 sm:flex-row sm:items-center"
              >
                <AnimatedButton
                  href="/contact"
                  variant="primary"
                  className="w-fit bg-[#00408C] hover:bg-[#4A3CE8]"
                >
                  Get started
                </AnimatedButton>
                <Link
                  href="/contact"
                  className="text-base font-medium text-gray-700 hover:text-gray-900"
                >
                  Contact sales →
                </Link>
              </AnimatedSection>
            </div>

            {/* Right Side - Laptop Mockup */}
            <AnimatedSection delay={0.5} className="w-full lg:w-1/2">
              <div className="relative mx-auto max-w-2xl transform perspective-1000">
                {/* Laptop Frame */}
                <div className="relative rounded-lg bg-gradient-to-b from-gray-300 to-gray-400 p-2 shadow-2xl">
                  {/* Laptop Screen */}
                  <div className="relative overflow-hidden rounded bg-white">
                    {/* Screen Content - Dashboard Mockup */}
                    <Image
                      src={dashboardImage}
                      alt="BongClock Dashboard Preview"
                      width={1200}
                      height={800}
                      className="h-full w-full object-cover"
                      priority
                    />
                  </div>
                </div>
                {/* Laptop Base */}
                <div className="mx-auto mt-1 h-3 w-4/5 rounded-b-lg bg-gradient-to-b from-gray-400 to-gray-500"></div>
                <div className="mx-auto mt-0.5 h-1 w-full rounded-full bg-gray-400"></div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Quick Features Preview */}
      <section className="min-h-screen bg-zinc-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <AnimatedSection delay={0}>
              <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">
                Everything You Need to Track Time and Boost Productivity
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <p className="mt-6 text-lg leading-8 text-zinc-600">
                Powerful features designed to help you manage your workforce
                efficiently
              </p>
            </AnimatedSection>
          </div>

          {/* Feature Cards Grid */}
          <div className="mx-auto mt-16 max-w-6xl">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  id: 1,
                  title: "Work time tracking",
                  description:
                    "Track work hours with real-time monitoring and detailed reports.",
                  icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
                },
                {
                  id: 2,
                  title: "Internet and app usage",
                  description:
                    "Monitor time spent on apps and websites with detailed insights.",
                  icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
                },
                {
                  id: 3,
                  title: "Screenshot monitoring",
                  description:
                    "Capture periodic screenshots for transparency and productivity.",
                  icon: "M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z M15 13a3 3 0 11-6 0 3 3 0 016 0z",
                },
                {
                  id: 4,
                  title: "Attendance tracking",
                  description:
                    "Monitor presence, absences, breaks, and time off in real-time.",
                  icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
                },
                {
                  id: 5,
                  title: "Offline mode",
                  description:
                    "Track time without internet, syncing automatically when online.",
                  icon: "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z",
                },
                {
                  id: 6,
                  title: "Unusual activity detection",
                  description:
                    "Detect irregular work patterns and receive productivity alerts.",
                  icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9",
                },
              ].map((feature, index) => (
                <AnimatedSection key={feature.id} delay={0.3 + index * 0.1}>
                  <div className="flex flex-col gap-2 rounded-lg bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md">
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
                          d={feature.icon}
                        />
                      </svg>
                    </div>
                    <h3 className="text-md font-semibold text-black">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-zinc-600">
                      {feature.description}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>

          {/* CTA */}
          <AnimatedSection delay={0.9} className="mt-12 text-center">
            <Link href="/features">
              <AnimatedButton
                variant="primary"
                className="bg-[#00408C] hover:bg-[#4A3CE8]"
              >
                View All Features
              </AnimatedButton>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <AnimatedSection delay={0}>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                How It Works
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Get started with BongClock in minutes. Simple setup, powerful
                results.
              </p>
            </AnimatedSection>
          </div>

          <div className="mx-auto mt-16 max-w-5xl">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Sign Up & Install",
                  description:
                    "Create your account and install the lightweight app on your team's devices. Takes less than 5 minutes.",
                  icon: "M12 6v6m0 0v6m0-6h6m-6 0H6",
                },
                {
                  step: "02",
                  title: "Start Tracking",
                  description:
                    "The app automatically begins tracking work hours, app usage, and productivity metrics in the background.",
                  icon: "M13 10V3L4 14h7v7l9-11h-7z",
                },
                {
                  step: "03",
                  title: "View Insights",
                  description:
                    "Access real-time dashboards, detailed reports, and actionable insights to optimize your team's performance.",
                  icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
                },
              ].map((item, index) => (
                <AnimatedSection key={index} delay={0.3 + index * 0.1}>
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#00408C]/10 mb-6">
                      <span className="text-2xl font-bold text-[#00408C]">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 leading-7">
                      {item.description}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-zinc-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="flex flex-col gap-8">
              <AnimatedSection delay={0}>
                <span className="inline-flex w-fit items-center rounded-full bg-[#00408C] px-4 py-1.5 text-sm font-medium text-white">
                  Why Choose BongClock
                </span>
              </AnimatedSection>
              <AnimatedSection delay={0.2}>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                  Transform Your Workforce Management
                </h2>
              </AnimatedSection>
              <AnimatedSection delay={0.3}>
                <p className="text-lg leading-8 text-gray-600">
                  Experience the difference with intelligent time tracking that
                  adapts to your business needs.
                </p>
              </AnimatedSection>

              <div className="mt-4 space-y-6">
                {[
                  {
                    title: "Save Time & Money",
                    description:
                      "Automate time tracking and eliminate manual timesheets, reducing administrative overhead by up to 80%.",
                    icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
                  },
                  {
                    title: "Increase Productivity",
                    description:
                      "Identify productivity bottlenecks and optimize workflows with data-driven insights.",
                    icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
                  },
                  {
                    title: "Improve Transparency",
                    description:
                      "Build trust with transparent time tracking and detailed activity reports for all stakeholders.",
                    icon: "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z",
                  },
                ].map((benefit, index) => (
                  <AnimatedSection key={index} delay={0.4 + index * 0.1}>
                    <div className="flex gap-4">
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-[#00408C]/10">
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
                            d={benefit.icon}
                          />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                          {benefit.title}
                        </h3>
                        <p className="text-gray-600">{benefit.description}</p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>

            <AnimatedSection delay={0.7} className="relative">
              <div className="relative rounded-2xl bg-gradient-to-br from-[#00408C] to-[#4A3CE8] p-8 text-white shadow-2xl">
                <div className="space-y-6">
                  <div>
                    <div className="text-4xl font-bold">99.9%</div>
                    <div className="text-lg text-white/90 mt-1">
                      Uptime Guarantee
                    </div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold">24/7</div>
                    <div className="text-lg text-white/90 mt-1">
                      Support Available
                    </div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold">100+</div>
                    <div className="text-lg text-white/90 mt-1">
                      Countries Supported
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { number: "10K+", label: "Active Users" },
              { number: "500+", label: "Companies" },
              { number: "50M+", label: "Hours Tracked" },
              { number: "98%", label: "Satisfaction Rate" },
            ].map((stat, index) => (
              <AnimatedSection
                key={index}
                delay={0.1 * index}
                className="text-center"
              >
                <div className="text-4xl font-bold text-[#00408C] sm:text-5xl">
                  {stat.number}
                </div>
                <div className="mt-2 text-sm font-medium text-gray-600 sm:text-base">
                  {stat.label}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-zinc-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <AnimatedSection delay={0}>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Trusted by Teams Worldwide
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                See what our customers have to say about BongClock
              </p>
            </AnimatedSection>
          </div>

          <div className="mx-auto mt-16 max-w-5xl">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {[
                {
                  name: "Sarah Johnson",
                  role: "HR Director",
                  company: "TechCorp Inc.",
                  content:
                    "BongClock has revolutionized how we track time. The automatic tracking saves us hours every week, and the insights help us optimize our team's productivity.",
                  rating: 5,
                },
                {
                  name: "Michael Chen",
                  role: "Operations Manager",
                  company: "StartupXYZ",
                  content:
                    "The dashboard is incredibly intuitive. We can see exactly where time is being spent and make data-driven decisions. Highly recommend!",
                  rating: 5,
                },
                {
                  name: "Emily Rodriguez",
                  role: "CEO",
                  company: "Growth Labs",
                  content:
                    "Best investment we've made for workforce management. The ROI was immediate, and our team loves the transparency it provides.",
                  rating: 5,
                },
              ].map((testimonial, index) => (
                <AnimatedSection key={index} delay={0.3 + index * 0.1}>
                  <div className="flex h-full flex-col rounded-lg bg-white p-6 shadow-sm">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <svg
                          key={i}
                          className="h-5 w-5 text-yellow-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="mb-6 flex-grow text-gray-600 italic">
                      &quot;{testimonial.content}&quot;
                    </p>
                    <div>
                      <div className="font-semibold text-gray-900">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {testimonial.role}, {testimonial.company}
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Security & Privacy Section */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <AnimatedSection delay={0} className="relative">
              <div className="relative rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 p-8">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                      <svg
                        className="h-6 w-6 text-green-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        Enterprise-Grade Security
                      </h3>
                      <p className="text-gray-600">
                        256-bit SSL encryption and SOC 2 compliant
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                      <svg
                        className="h-6 w-6 text-blue-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        GDPR Compliant
                      </h3>
                      <p className="text-gray-600">
                        Full compliance with data protection regulations
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100">
                      <svg
                        className="h-6 w-6 text-purple-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        Privacy First
                      </h3>
                      <p className="text-gray-600">
                        Employee privacy controls and transparent policies
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <div className="flex flex-col gap-8">
              <AnimatedSection delay={0.2}>
                <span className="inline-flex w-fit items-center rounded-full bg-[#00408C] px-4 py-1.5 text-sm font-medium text-white">
                  Security & Privacy
                </span>
              </AnimatedSection>
              <AnimatedSection delay={0.3}>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                  Your Data is Safe with Us
                </h2>
              </AnimatedSection>
              <AnimatedSection delay={0.4}>
                <p className="text-lg leading-8 text-gray-600">
                  We take security and privacy seriously. Your team&apos;s data
                  is encrypted, secure, and protected with industry-leading
                  standards.
                </p>
              </AnimatedSection>
              <AnimatedSection delay={0.5}>
                <ul className="space-y-4 text-gray-600">
                  <li className="flex items-start gap-3">
                    <svg
                      className="h-6 w-6 flex-shrink-0 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>End-to-end encryption for all data transmission</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="h-6 w-6 flex-shrink-0 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>Regular security audits and penetration testing</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="h-6 w-6 flex-shrink-0 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>
                      Compliance with GDPR, CCPA, and other regulations
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="h-6 w-6 flex-shrink-0 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>Regular automated backups and disaster recovery</span>
                  </li>
                </ul>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* App Preview Section */}
      <section className="min-h-screen bg-gradient-to-br from-[#1a1b3d] via-[#2d1b4e] to-[#1a1b3d] py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(147,51,234,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(147,51,234,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="flex flex-col gap-8">
              <AnimatedSection delay={0}>
                <span className="inline-flex w-fit items-center rounded-full bg-[#00408C] px-4 py-1.5 text-sm font-medium text-white">
                  Our App
                </span>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                  See Your Team&apos;s Productivity at a Glance
                </h2>
              </AnimatedSection>

              <AnimatedSection delay={0.3}>
                <p className="text-lg leading-8 text-gray-300 max-w-xl">
                  Our intuitive dashboard gives you real-time insights into your
                  team&apos;s work patterns, helping you make data-driven
                  decisions and boost productivity.
                </p>
              </AnimatedSection>

              <AnimatedSection
                delay={0.4}
                className="flex flex-col gap-4 sm:flex-row sm:items-center mt-4"
              >
                <AnimatedButton
                  href="/about"
                  variant="primary"
                  className="w-fit bg-[#00408C] hover:bg-[#4A3CE8] text-white"
                >
                  Learn More
                </AnimatedButton>
                <Link
                  href="/features"
                  className="text-base font-medium text-white hover:text-gray-300"
                >
                  Explore Features →
                </Link>
              </AnimatedSection>
            </div>

            <AnimatedSection delay={0.5} className="relative">
              <div className="relative mx-auto max-w-2xl transform perspective-1000">
                <div className="relative rounded-lg bg-gradient-to-b from-gray-300 to-gray-400 p-2 shadow-2xl">
                  <div className="relative overflow-hidden rounded bg-white">
                    <div className="relative aspect-video w-full">
                      <Image
                        src={dashboardImage}
                        alt="BongClock Dashboard"
                        fill
                        className="object-cover"
                        priority
                      />
                    </div>
                  </div>
                </div>
                <div className="mx-auto mt-1 h-3 w-4/5 rounded-b-lg bg-gradient-to-b from-gray-400 to-gray-500"></div>
                <div className="mx-auto mt-0.5 h-1 w-full rounded-full bg-gray-400"></div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Our Clients Section */}
      <section className="bg-zinc-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <AnimatedSection delay={0}>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Trusted by Industry Leaders
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Join hundreds of companies that trust BongClock for their
                workforce management
              </p>
            </AnimatedSection>
          </div>

          {/* Client Logos Grid */}
          <div className="mx-auto mt-16 max-w-6xl">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {[
                { id: 1, name: "TechCorp", initials: "TC" },
                { id: 2, name: "StartupXYZ", initials: "SX" },
                { id: 3, name: "Growth Labs", initials: "GL" },
                { id: 4, name: "InnovateCo", initials: "IC" },
                { id: 5, name: "DigitalFlow", initials: "DF" },
                { id: 6, name: "CloudSync", initials: "CS" },
                { id: 7, name: "DataVault", initials: "DV" },
                { id: 8, name: "NextGen", initials: "NG" },
                { id: 9, name: "SwiftTech", initials: "ST" },
                { id: 10, name: "PrimeSoft", initials: "PS" },
                { id: 11, name: "ApexSys", initials: "AS" },
                { id: 12, name: "EliteDev", initials: "ED" },
              ].map((client, index) => (
                <AnimatedSection key={client.id} delay={0.3 + index * 0.05}>
                  <div className="group relative flex h-20 items-center justify-center rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-300 hover:scale-105 hover:border-[#00408C] hover:shadow-md sm:h-24">
                    {/* Logo Placeholder - Replace with actual logos using <Image> */}
                    <div className="flex h-full w-full items-center justify-center">
                      {/* Grayscale logo that becomes colored on hover */}
                      <div className="relative flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 transition-all duration-300 group-hover:from-[#00408C] group-hover:to-[#4A3CE8] sm:h-14 sm:w-14">
                        <span className="text-xs font-bold text-gray-600 transition-colors duration-300 group-hover:text-white sm:text-sm">
                          {client.initials}
                        </span>
                      </div>
                    </div>
                    {/* Tooltip on hover */}
                    <div className="absolute -bottom-10 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-md bg-gray-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100">
                      {client.name}
                      <div className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-2 rotate-45 bg-gray-900"></div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>

          {/* Additional Text */}
          <AnimatedSection delay={0.9} className="mt-12 text-center">
            <p className="text-sm text-gray-500">
              And many more companies worldwide
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-gradient-to-r from-[#00408C] to-[#4A3CE8] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <AnimatedSection delay={0}>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to Transform Your Workforce Management?
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <p className="mt-6 text-lg leading-8 text-white/90">
                Join thousands of companies using BongClock to streamline time
                tracking and boost productivity.
              </p>
            </AnimatedSection>
            <AnimatedSection
              delay={0.3}
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <AnimatedButton
                href="/contact"
                variant="primary"
                className="w-fit bg-white text-[#00408C] hover:bg-gray-100"
              >
                Start Free Trial
              </AnimatedButton>
              <Link
                href="/pricing"
                className="text-base font-medium text-white hover:text-white/80"
              >
                View Pricing →
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}
