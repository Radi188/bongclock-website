import { Metadata } from "next";
import Link from "next/link";
import { AnimatedSection } from "@/components/AnimatedSection";
import { AnimatedButton } from "@/components/AnimatedButton";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple, transparent pricing for BongClock - Choose the plan that works for your team",
};

const features = [
  "Automatic and manual time tracking",
  "Screenshot capturing",
  "Website and app usage monitoring",
  "Attendance and shift tracking",
  "Productivity reporting",
  "Unlimited users and teams",
  "Offline mode support",
  "Advanced analytics and reports",
  "Email support",
  "Mobile apps (iOS & Android)",
  "Desktop apps (Windows, Mac, Linux)",
  "API access",
];

const plans = [
  {
    name: "Starter",
    price: "$3.30",
    period: "per user/month",
    billing: "Billed monthly",
    description: "Perfect for small teams getting started",
    features: features.slice(0, 6),
    popular: false,
  },
  {
    name: "Standard",
    price: "$2.99",
    period: "per user/month",
    billing: "Billed annually",
    description: "Best value for growing teams",
    features: features.slice(0, 10),
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    billing: "Contact sales",
    description: "For large organizations with custom needs",
    features: features,
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <AnimatedSection delay={0}>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                Simple, Transparent Pricing
              </h1>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Choose the plan that works for your team. Start your free 7-day trial—no credit card required.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {plans.map((plan, index) => (
              <AnimatedSection key={plan.name} delay={index * 0.1}>
                <div
                  className={`relative flex flex-col rounded-2xl border-2 p-8 shadow-lg ${
                    plan.popular
                      ? "border-[#00408C] bg-gradient-to-b from-[#00408C]/5 to-white"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center rounded-full bg-[#00408C] px-4 py-1 text-sm font-medium text-white">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900">
                      {plan.name}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600">
                      {plan.description}
                    </p>

                    <div className="mt-6 flex items-baseline gap-2">
                      {plan.price === "Custom" ? (
                        <span className="text-4xl font-bold text-gray-900">
                          {plan.price}
                        </span>
                      ) : (
                        <>
                          <span className="text-4xl font-bold text-gray-900">
                            {plan.price}
                          </span>
                          <span className="text-lg text-gray-600">
                            {plan.period}
                          </span>
                        </>
                      )}
                    </div>
                    <p className="mt-2 text-sm text-gray-600">
                      {plan.billing}
                    </p>

                    <ul className="mt-8 space-y-4">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <svg
                            className="h-6 w-6 shrink-0 text-[#00408C] mt-0.5"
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
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    {plan.price === "Custom" ? (
                      <AnimatedButton
                        href="/contact"
                        variant="secondary"
                        className="w-full"
                      >
                        Contact Sales
                      </AnimatedButton>
                    ) : (
                      <AnimatedButton
                        href="/contact"
                        variant={plan.popular ? "primary" : "secondary"}
                        className={`w-full ${
                          plan.popular
                            ? "bg-[#00408C] hover:bg-[#4A3CE8] text-white"
                            : ""
                        }`}
                      >
                        Start Free Trial
                      </AnimatedButton>
                    )}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-zinc-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <AnimatedSection delay={0}>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl text-center">
                Frequently Asked Questions
              </h2>
            </AnimatedSection>

            <div className="mt-12 space-y-8">
              {[
                {
                  question: "Can I change plans later?",
                  answer:
                    "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.",
                },
                {
                  question: "What happens after my free trial?",
                  answer:
                    "After your 7-day free trial, you'll be automatically moved to the plan you selected. No charges until the trial ends.",
                },
                {
                  question: "Do you offer discounts for annual billing?",
                  answer:
                    "Yes! Our Standard plan offers significant savings when billed annually—just $2.99 per user/month compared to $3.30 monthly.",
                },
                {
                  question: "Is there a minimum number of users?",
                  answer:
                    "No, there's no minimum. You can start with just one user and scale as your team grows.",
                },
                {
                  question: "What payment methods do you accept?",
                  answer:
                    "We accept all major credit cards, debit cards, and ACH transfers for annual plans. Enterprise customers can also pay via invoice.",
                },
              ].map((faq, index) => (
                <AnimatedSection key={index} delay={0.1 + index * 0.1}>
                  <div className="rounded-lg bg-white p-6 shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-gray-600">{faq.answer}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-[#1a1b3d] via-[#2d1b4e] to-[#1a1b3d] py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(147,51,234,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(147,51,234,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <AnimatedSection delay={0}>
              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Ready to Get Started?
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <p className="mt-6 text-lg leading-8 text-gray-300">
                Start your free 7-day trial today. No credit card required.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.3} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center">
              <AnimatedButton
                href="/contact"
                variant="primary"
                className="w-fit bg-[#00408C] hover:bg-[#4A3CE8] text-white"
              >
                Start Free Trial
              </AnimatedButton>
              <Link
                href="/features"
                className="text-base font-medium text-white hover:text-gray-300"
              >
                Learn More →
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}

