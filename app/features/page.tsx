import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/AnimatedSection";
import { AnimatedButton } from "@/components/AnimatedButton";
import dashboardImage from "@/app/assets/img/dashbaord.png";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Discover all the powerful features of BongClock - Time tracking, productivity monitoring, and more",
};

const features = [
  {
    id: 1,
    title: "Work Time Tracking",
    description:
      "Track work hours with real-time monitoring and detailed reports. Get accurate insights into how your team spends their time.",
    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
    details: [
      "Automatic time tracking based on activity",
      "Manual time entry for flexibility",
      "Real-time work hour monitoring",
      "Detailed time reports and analytics",
      "Export data to CSV, PDF, and Excel",
    ],
  },
  {
    id: 2,
    title: "Internet and App Usage",
    description:
      "Monitor time spent on apps and websites with detailed insights. Understand productivity patterns and identify distractions.",
    icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
    details: [
      "Track time spent on each application",
      "Monitor website visits and duration",
      "Categorize apps as productive or unproductive",
      "Set productivity goals and limits",
      "Get alerts for excessive usage",
    ],
  },
  {
    id: 3,
    title: "Screenshot Monitoring",
    description:
      "Capture periodic screenshots for transparency and productivity. Ensure accountability without being intrusive.",
    icon: "M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z M15 13a3 3 0 11-6 0 3 3 0 016 0z",
    details: [
      "Configurable screenshot intervals",
      "Privacy mode for sensitive work",
      "Automatic blur for personal information",
      "Secure cloud storage",
      "Easy screenshot review and search",
    ],
  },
  {
    id: 4,
    title: "Attendance Tracking",
    description:
      "Monitor presence, absences, breaks, and time off in real-time. Keep track of your team's availability and schedule.",
    icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
    details: [
      "Clock in/out tracking",
      "Break time monitoring",
      "Absence and leave management",
      "Shift scheduling",
      "Attendance reports and analytics",
    ],
  },
  {
    id: 5,
    title: "Offline Mode",
    description:
      "Track time without internet, syncing automatically when online. Never lose data even when connectivity is poor.",
    icon: "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z",
    details: [
      "Work offline without internet connection",
      "Automatic sync when connection restored",
      "Data stored securely on device",
      "No data loss during outages",
      "Seamless transition between online/offline",
    ],
  },
  {
    id: 6,
    title: "Unusual Activity Detection",
    description:
      "Detect irregular work patterns and receive productivity alerts. Get notified about potential issues early.",
    icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9",
    details: [
      "AI-powered pattern recognition",
      "Alerts for unusual work hours",
      "Productivity trend analysis",
      "Customizable alert thresholds",
      "Actionable insights and recommendations",
    ],
  },
  {
    id: 7,
    title: "Multiple Tracking Modes",
    description:
      "Choose from manual, automatic, or silent tracking modes. Find the perfect balance for your team's needs.",
    icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
    details: [
      "Manual mode for full control",
      "Automatic mode for hands-free tracking",
      "Silent mode for background monitoring",
      "Per-user mode configuration",
      "Easy switching between modes",
    ],
  },
  {
    id: 8,
    title: "Advanced Reporting",
    description:
      "Generate comprehensive reports with detailed analytics. Make data-driven decisions with powerful insights.",
    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
    details: [
      "Customizable report templates",
      "Real-time dashboard analytics",
      "Export to multiple formats",
      "Scheduled report delivery",
      "Team and individual reports",
    ],
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <AnimatedSection delay={0}>
              <span className="inline-flex w-fit items-center rounded-full bg-[#00408C] px-4 py-1.5 text-sm font-medium text-white mb-6">
                All Features
              </span>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                Everything You Need to Manage Your Team
              </h1>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
                Powerful features designed to help you track time, monitor
                productivity, and manage your workforce efficiently. All in one
                intuitive platform.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Features Overview Grid */}
      <section className="bg-zinc-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <AnimatedSection delay={0}>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Comprehensive Feature Set
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <p className="mt-4 text-lg leading-8 text-gray-600">
                Explore all the tools and capabilities that make BongClock the
                perfect solution for your team
              </p>
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <AnimatedSection key={feature.id} delay={0.2 + index * 0.05}>
                <div className="group flex h-full flex-col rounded-xl bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#00408C]/10 mb-4 group-hover:bg-[#00408C] transition-colors">
                    <svg
                      className="h-6 w-6 text-[#00408C] group-hover:text-white transition-colors"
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
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-6">
                    {feature.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Features Section */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {features.map((feature, index) => (
              <div
                key={feature.id}
                className={`grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Content Side */}
                <AnimatedSection
                  delay={0.1}
                  className={index % 2 === 1 ? "lg:order-2" : ""}
                >
                  <div className="flex flex-col gap-6">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#00408C]/10">
                        <svg
                          className="h-7 w-7 text-[#00408C]"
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
                      <div className="h-px flex-1 bg-gradient-to-r from-[#00408C]/20 to-transparent"></div>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                      {feature.title}
                    </h2>
                    <p className="text-lg leading-8 text-gray-600">
                      {feature.description}
                    </p>
                    <div className="mt-4 space-y-4">
                      {feature.details.map((detail, idx) => (
                        <div key={idx} className="flex items-start gap-3 group">
                          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#00408C]/10 mt-0.5 group-hover:bg-[#00408C] transition-colors">
                            <svg
                              className="h-4 w-4 text-[#00408C] group-hover:text-white transition-colors"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2.5}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </div>
                          <span className="text-gray-700 leading-7">
                            {detail}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>

                {/* Visual Side */}
                <AnimatedSection
                  delay={0.2}
                  className={index % 2 === 1 ? "lg:order-1" : ""}
                >
                  <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-[#00408C] to-[#4A3CE8] rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-gray-50 to-gray-100">
                      <div className="aspect-video relative">
                        <Image
                          src={dashboardImage}
                          alt={feature.title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="bg-zinc-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <AnimatedSection delay={0}>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Teams Choose BongClock
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <p className="mt-4 text-lg leading-8 text-gray-600">
                Built for modern teams who need powerful tools without the
                complexity
              </p>
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                title: "Easy to Use",
                description:
                  "Intuitive interface that your team will love. No training required.",
                icon: "M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
              },
              {
                title: "Secure & Private",
                description:
                  "Enterprise-grade security with full data encryption and privacy controls.",
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
              },
              {
                title: "Always Available",
                description:
                  "99.9% uptime guarantee with 24/7 support and offline capabilities.",
                icon: "M13 10V3L4 14h7v7l9-11h-7z",
              },
            ].map((highlight, index) => (
              <AnimatedSection key={index} delay={0.2 + index * 0.1}>
                <div className="flex flex-col items-center text-center p-6 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#00408C]/10 mb-4">
                    <svg
                      className="h-8 w-8 text-[#00408C]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d={highlight.icon}
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {highlight.title}
                  </h3>
                  <p className="text-gray-600 leading-7">
                    {highlight.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <AnimatedSection delay={0}>
              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Ready to Get Started?
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <p className="mt-6 text-lg leading-8 text-gray-300">
                Start your free 7-day trial today. No credit card required.
              </p>
            </AnimatedSection>
            <AnimatedSection
              delay={0.2}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center"
            >
              <AnimatedButton
                href="/contact"
                variant="primary"
                className="w-fit bg-[#00408C] hover:bg-[#4A3CE8] text-white"
              >
                Start Free Trial
              </AnimatedButton>
              <Link
                href="/pricing"
                className="text-base font-medium text-gray-300 hover:text-white transition-colors"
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
