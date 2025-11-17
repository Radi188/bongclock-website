import { Metadata } from "next";
import Image from "next/image";
import { AnimatedSection } from "@/components/AnimatedSection";
import { AnimatedButton } from "@/components/AnimatedButton";
import dashboardImage from "@/app/assets/img/dashbaord.png";

export const metadata: Metadata = {
  title: "Home",
  description: "Welcome to BongClock - Your company description here",
};

// Feature cards data
const featuresData = [
  {
    id: 1,
    title: "Work time tracking",
    description:
      "Track work hours with real-time monitoring and detailed reports.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
    delay: 0.4,
  },
  {
    id: 2,
    title: "Internet and app usage",
    description:
      "Monitor time spent on apps and websites with detailed insights.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    ),
    delay: 0.5,
  },
  {
    id: 3,
    title: "Screenshot monitoring",
    description:
      "Capture periodic screenshots for transparency and productivity.",
    icon: (
      <>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </>
    ),
    delay: 0.6,
  },
  {
    id: 4,
    title: "Attendance tracking",
    description:
      "Monitor presence, absences, breaks, and time off in real-time.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
      />
    ),
    delay: 0.7,
  },
  {
    id: 5,
    title: "Offline mode",
    description:
      "Track time without internet, syncing automatically when online.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
      />
    ),
    delay: 0.8,
  },
  {
    id: 6,
    title: "Unusual activity detection",
    description:
      "Detect irregular work patterns and receive productivity alerts.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
      />
    ),
    delay: 0.9,
  },
];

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
                  href="#contact"
                  variant="secondary"
                  className="w-fit text-sm"
                >
                  Talk to an expert
                </AnimatedButton>
                <a
                  href="#demo"
                  className="text-sm font-medium text-[#00408D] hover:underline"
                >
                  Schedule a live demo &gt;
                </a>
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
                  <span className="font-semibold text-[#5B4CFF]">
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
                  href="#contact"
                  variant="primary"
                  className="w-fit bg-[#5B4CFF] hover:bg-[#4A3CE8]"
                >
                  Get started
                </AnimatedButton>
                <a
                  href="#contact"
                  className="text-base font-medium text-gray-700 hover:text-gray-900"
                >
                  Contact sales →
                </a>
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

      {/* How It Works Section */}
      <section id="how-it-works" className="min-h-screen bg-zinc-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <AnimatedSection delay={0}>
              <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">
                AI-Powered Time Tracking and Productivity Analytics
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
                An experience crafted with users in mind
              </p>
            </AnimatedSection>
          </div>

          {/* Dashboard Preview Image */}
          <AnimatedSection delay={0.3}>
            <div className="mx-auto mt-16 max-w-6xl">
              <div className="relative aspect-video overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-xl">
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
          </AnimatedSection>

          {/* Feature Cards Grid */}
          <div className="mx-auto mt-12 max-w-6xl">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuresData.map((feature) => (
                <AnimatedSection key={feature.id} delay={feature.delay}>
                  <div className="flex flex-col gap-2 rounded-lg p-6 transition-all duration-300 hover:shadow-md">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#5B4CFF]/10">
                      <svg
                        className="h-6 w-6 text-[#5B4CFF]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        {feature.icon}
                      </svg>
                    </div>
                    <h3 className="text-md font-semibold text-black">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      {feature.description}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tracking Modes Section */}
      <section
        id="feature"
        className="min-h-screen bg-gradient-to-br from-[#1a1b3d] via-[#2d1b4e] to-[#1a1b3d] py-24 sm:py-32 relative overflow-hidden"
      >
        {/* Grid Pattern Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(147,51,234,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(147,51,234,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Side - Text Content */}
            <div className="flex flex-col gap-8">
              {/* Tracking Modes Badge */}
              <AnimatedSection delay={0}>
                <span className="inline-flex w-fit items-center rounded-full bg-[#5B4CFF] px-4 py-1.5 text-sm font-medium text-white">
                  Tracking modes
                </span>
              </AnimatedSection>

              {/* Main Title */}
              <AnimatedSection delay={0.2}>
                <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Manual. Automatic. Silent.
                </h2>
              </AnimatedSection>

              {/* Introductory Paragraph */}
              <AnimatedSection delay={0.3}>
                <p className="text-lg leading-8 text-gray-300 max-w-xl">
                  Whether your team prefers full control, seamless automation,
                  or quiet background tracking — we&apos;ve got a mode for that.
                  Explore the tracking style that fits best.
                </p>
              </AnimatedSection>

              {/* Tracking Mode Descriptions */}
              <div className="flex flex-col gap-6 mt-4">
                {/* Manual Mode */}
                <AnimatedSection delay={0.4}>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#5B4CFF]/20">
                        <svg
                          className="h-6 w-6 text-[#5B4CFF]"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 10l7-7m0 0l7 7m-7-7v18"
                          />
                        </svg>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-1">
                        Manual Mode
                      </h3>
                      <p className="text-gray-300">
                        For those who like to take charge. Users start and stop
                        tracking on their own, giving them full control of when
                        their work hours are recorded.
                      </p>
                    </div>
                  </div>
                </AnimatedSection>

                {/* Automatic Mode */}
                <AnimatedSection delay={0.5}>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#5B4CFF]/20">
                        <svg
                          className="h-6 w-6 text-[#5B4CFF]"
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
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-1">
                        Automatic Mode
                      </h3>
                      <p className="text-gray-300">
                        Tracking starts the moment activity is detected and
                        pauses when it stops — no clicks needed. A smooth,
                        hands-off experience for everyday use.
                      </p>
                    </div>
                  </div>
                </AnimatedSection>

                {/* Silent Mode */}
                <AnimatedSection delay={0.6}>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#5B4CFF]/20">
                        <svg
                          className="h-6 w-6 text-[#5B4CFF]"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                          />
                        </svg>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-1">
                        Silent Mode
                      </h3>
                      <p className="text-gray-300">
                        Runs quietly in the background without user interaction.
                        Ideal for teams that prefer minimal distractions and
                        maximum transparency.
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              </div>

              {/* CTA Buttons */}
              <AnimatedSection
                delay={0.7}
                className="flex flex-col gap-4 sm:flex-row sm:items-center mt-4"
              >
                <AnimatedButton
                  href="#contact"
                  variant="primary"
                  className="w-fit bg-[#5B4CFF] hover:bg-[#4A3CE8] text-white"
                >
                  Get started
                </AnimatedButton>
                <a
                  href="#contact"
                  className="text-base font-medium text-white hover:text-gray-300"
                >
                  Contact sales →
                </a>
              </AnimatedSection>
            </div>

            {/* Right Side - Laptop with Dashboard Image */}
            <AnimatedSection delay={0.5} className="relative">
              <div className="relative mx-auto max-w-2xl transform perspective-1000">
                {/* Laptop Frame */}
                <div className="relative rounded-lg bg-gradient-to-b from-gray-300 to-gray-400 p-2 shadow-2xl">
                  {/* Laptop Screen */}
                  <div className="relative overflow-hidden rounded bg-white">
                    {/* Screen Content - Dashboard Image */}
                    <div className="relative aspect-video w-full">
                      <Image
                        src={dashboardImage}
                        alt="BongClock Dashboard - Tracking Modes"
                        fill
                        className="object-cover"
                        priority
                      />
                    </div>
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

      {/* Pricing Section */}
      <section
        id="pricing"
        className="min-h-screen bg-white py-24 sm:py-32 relative overflow-hidden"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header Section */}
          <div className="mx-auto max-w-7xl text-center">
            <AnimatedSection delay={0}>
              <span className="text-lg font-medium text-[#5B4CFF]">
                Pricing
              </span>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                Choose the right plan for you
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
                Simple, transparent pricing with the features you need to track
                time, boost productivity, and streamline operations.
              </p>
            </AnimatedSection>
          </div>

          {/* Standard Plan Card */}
          <AnimatedSection delay={0.3}>
            <div className="mx-auto mt-16 max-w-5xl">
              <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-lg sm:p-12 lg:p-16">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
                  {/* Left Side - Plan Details */}
                  <div className="flex flex-col gap-8">
                    {/* Plan Name */}
                    <div>
                      <h3 className="text-3xl font-bold text-gray-900">
                        Standard Plan
                      </h3>
                    </div>

                    {/* Plan Description */}
                    <p className="text-base leading-7 text-gray-600">
                      See who&apos;s working, what they&apos;re doing, and for
                      how long. Get instant visibility to track work, boost
                      productivity, and manage your team efficiently — all in
                      one flexible plan.
                    </p>

                    {/* Features List */}
                    <div className="flex flex-col gap-4">
                      <h4 className="text-sm font-semibold text-[#5B4CFF]">
                        What&apos;s included
                      </h4>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {/* Feature Item */}
                        <div className="flex items-start gap-3">
                          <svg
                            className="h-5 w-5 shrink-0 text-[#5B4CFF] mt-0.5"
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
                          <span className="text-sm text-gray-700">
                            Automatic and manual time tracking
                          </span>
                        </div>

                        <div className="flex items-start gap-3">
                          <svg
                            className="h-5 w-5 shrink-0 text-[#5B4CFF] mt-0.5"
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
                          <span className="text-sm text-gray-700">
                            Screenshot capturing
                          </span>
                        </div>

                        <div className="flex items-start gap-3">
                          <svg
                            className="h-5 w-5 shrink-0 text-[#5B4CFF] mt-0.5"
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
                          <span className="text-sm text-gray-700">
                            Website and app usage monitoring
                          </span>
                        </div>

                        <div className="flex items-start gap-3">
                          <svg
                            className="h-5 w-5 shrink-0 text-[#5B4CFF] mt-0.5"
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
                          <span className="text-sm text-gray-700">
                            Attendance and shift tracking
                          </span>
                        </div>

                        <div className="flex items-start gap-3">
                          <svg
                            className="h-5 w-5 shrink-0 text-[#5B4CFF] mt-0.5"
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
                          <span className="text-sm text-gray-700">
                            Productivity reporting
                          </span>
                        </div>

                        <div className="flex items-start gap-3">
                          <svg
                            className="h-5 w-5 shrink-0 text-[#5B4CFF] mt-0.5"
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
                          <span className="text-sm text-gray-700">
                            Unlimited users and teams
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Side - Pricing and CTA */}
                  <div className="flex flex-col justify-between lg:items-end">
                    <div className="flex flex-col gap-4 lg:items-end">
                      {/* Price */}
                      <div className="flex items-baseline gap-2 lg:justify-end">
                        <span className="text-6xl font-bold text-gray-900">
                          $2.99
                        </span>
                        <span className="text-lg text-gray-600">
                          per user/month
                        </span>
                      </div>

                      {/* Billing Details */}
                      <p className="text-sm text-gray-600 lg:text-right">
                        Based on annual billing. Monthly plan available at $3.30
                        per user/month.
                      </p>
                    </div>

                    {/* CTA Section */}
                    <div className="mt-8 flex flex-col gap-3 lg:items-end">
                      <AnimatedButton
                        href="#contact"
                        variant="primary"
                        className="w-full bg-[#5B4CFF] hover:bg-[#4A3CE8] text-white sm:w-auto"
                      >
                        Start Free Trial
                      </AnimatedButton>
                      <p className="text-sm text-gray-600 lg:text-right">
                        No credit card required. Cancel anytime.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Download Section */}
      <section
        id="download"
        className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="mx-auto max-w-3xl text-center">
            <AnimatedSection delay={0}>
              <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                Download BongClock
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
                Get started by downloading our application for your preferred
                platform. Available on iOS, Android, and Desktop.
              </p>
            </AnimatedSection>
          </div>

          {/* Download Options */}
          <div className="mx-auto mt-16 max-w-5xl">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {/* iOS App Store */}
              <AnimatedSection delay={0.2}>
                <div className="flex flex-col items-center gap-6 rounded-xl bg-white p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg">
                    <svg
                      className="h-10 w-10 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                    </svg>
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      iOS
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Download from the App Store
                    </p>
                  </div>
                  <a
                    href="https://apps.apple.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block transition-transform hover:scale-105"
                  >
                    {/* Custom App Store Badge */}
                    <div className="flex h-14 items-center justify-center rounded-lg bg-black px-6 py-2.5 shadow-lg hover:bg-gray-800 transition-colors">
                      <div className="flex items-center gap-2.5">
                        <svg
                          className="h-7 w-7 text-white"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                        </svg>
                        <div className="flex flex-col leading-none">
                          <span className="text-[10px] text-gray-300">
                            Download on the
                          </span>
                          <span className="text-base font-semibold text-white tracking-tight">
                            App Store
                          </span>
                        </div>
                      </div>
                    </div>
                  </a>
                </div>
              </AnimatedSection>

              {/* Google Play Store */}
              <AnimatedSection delay={0.3}>
                <div className="flex flex-col items-center gap-6 rounded-xl bg-white p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-green-600 shadow-lg">
                    <svg
                      className="h-10 w-10 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                    </svg>
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Android
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Get it on Google Play
                    </p>
                  </div>
                  <a
                    href="https://play.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block transition-transform hover:scale-105"
                  >
                    <Image
                      src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
                      alt="Get it on Google Play"
                      width={258}
                      height={97}
                      className="h-14 w-auto"
                    />
                  </a>
                </div>
              </AnimatedSection>

              {/* Desktop Download */}
              <AnimatedSection delay={0.4}>
                <div className="flex flex-col items-center gap-6 rounded-xl bg-white p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 shadow-lg">
                    <svg
                      className="h-10 w-10 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Desktop
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Available for Windows, Mac & Linux
                    </p>
                  </div>
                  <AnimatedButton
                    href="#contact"
                    variant="primary"
                    className="w-full bg-[#5B4CFF] hover:bg-[#4A3CE8] text-white"
                  >
                    Download for Desktop
                  </AnimatedButton>
                </div>
              </AnimatedSection>
            </div>

            {/* Additional Info */}
            <AnimatedSection delay={0.5}>
              <div className="mt-12 text-center">
                <p className="text-sm text-gray-500">
                  All platforms include the same powerful features. Start your
                  free trial today!
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Resource Section */}
      <section
        id="resource"
        className="min-h-screen bg-zinc-50 py-24  sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <AnimatedSection delay={0}>
              <h2 className="text-3xl font-bold tracking-tight text-black  sm:text-4xl">
                Resources
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
                Access helpful resources to get the most out of our platform.
              </p>
            </AnimatedSection>
          </div>
          <div className="mx-auto mt-16 max-w-2xl">
            <div className="space-y-8">
              <AnimatedSection delay={0.3}>
                <div className="flex flex-col gap-4 rounded-lg border border-zinc-200 bg-white p-6 ">
                  <h3 className="text-xl font-semibold text-black ">
                    Documentation
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    Comprehensive guides and API documentation to help you get
                    started.
                  </p>
                  <AnimatedButton
                    href="#resource"
                    variant="secondary"
                    className="w-fit"
                  >
                    View Docs
                  </AnimatedButton>
                </div>
              </AnimatedSection>
              <AnimatedSection delay={0.4}>
                <div className="flex flex-col gap-4 rounded-lg border border-zinc-200 bg-white p-6 ">
                  <h3 className="text-xl font-semibold text-black ">
                    Tutorials
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    Step-by-step tutorials to help you master our platform.
                  </p>
                  <AnimatedButton
                    href="#resource"
                    variant="secondary"
                    className="w-fit"
                  >
                    View Tutorials
                  </AnimatedButton>
                </div>
              </AnimatedSection>
              <AnimatedSection delay={0.5}>
                <div className="flex flex-col gap-4 rounded-lg border border-zinc-200 bg-white p-6 ">
                  <h3 className="text-xl font-semibold text-black ">Support</h3>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    Get help from our support team or community forums.
                  </p>
                  <AnimatedButton
                    href="#contact"
                    variant="secondary"
                    className="w-fit"
                  >
                    Contact Support
                  </AnimatedButton>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen bg-white py-24  sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <AnimatedSection delay={0}>
              <h2 className="text-3xl font-bold tracking-tight text-black  sm:text-4xl">
                Contact Us
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
                Have questions? We&apos;d love to hear from you. Send us a
                message and we&apos;ll respond as soon as possible.
              </p>
            </AnimatedSection>
          </div>
          <div className="mx-auto mt-16 max-w-2xl">
            <AnimatedSection delay={0.3}>
              <div className="rounded-lg border border-zinc-200 bg-white p-8 dark:border-zinc-800 ">
                <form className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="name"
                      className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-black placeholder-zinc-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary dark:border-zinc-700 dark:bg-zinc-900 "
                      placeholder="Your name"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="email"
                      className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-black placeholder-zinc-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary dark:border-zinc-700 dark:bg-zinc-900 "
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="message"
                      className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-black placeholder-zinc-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary dark:border-zinc-700 dark:bg-zinc-900 "
                      placeholder="Your message"
                    />
                  </div>
                  <AnimatedButton
                    variant="primary"
                    className="w-full sm:w-auto"
                  >
                    Send Message
                  </AnimatedButton>
                </form>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}
