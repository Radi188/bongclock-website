import { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { AnimatedSection } from "@/components/AnimatedSection";
import { AnimatedButton } from "@/components/AnimatedButton";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with BongClock - We're here to help with any questions or support needs",
};

const contactMethods = [
  {
    title: "Email Support",
    description: "Send us an email and we'll respond within 24 hours",
    contact: "support@bongclock.com",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        stroke="#225398"
      />
    ),
  },
  {
    title: "Sales Inquiries",
    description: "Interested in our Enterprise plan? Let's talk",
    contact: "sales@bongclock.com",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        stroke="#225398"
      />
    ),
  },
  {
    title: "Live Chat",
    description: "Chat with our team in real-time",
    contact: "Available 9 AM - 6 PM EST",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
        stroke="#225398"
      />
    ),
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-6 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <AnimatedSection delay={0}>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                Get in Touch
              </h1>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Have questions? We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Contact Form and Methods */}
      <section className="py-6 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Contact Form */}
              <AnimatedSection delay={0}>
                <ContactForm />
              </AnimatedSection>

            {/* Contact Methods */}
            <AnimatedSection delay={0.2}>
              <div className="flex flex-col gap-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Other Ways to Reach Us
                  </h2>
                  <p className="text-gray-600">
                    Choose the method that works best for you
                  </p>
                </div>

                <div className="space-y-6">
                  {contactMethods.map((method, index) => (
                    <div
                      key={method.title}
                      className="flex gap-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#225398]/15">
                        <svg
                          className="h-6 w-6 text-[#225398]"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          stroke-width="2"
                        >
                          {method.icon}
                        </svg>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {method.title}
                        </h3>
                        <p className="mt-1 text-sm text-gray-600">
                          {method.description}
                        </p>
                        <p className="mt-2 text-sm font-medium text-[#00408C]">
                          {method.contact}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Additional Info */}
                <div className="rounded-lg bg-gradient-to-br from-[#225398]/10 to-[#225398]/5 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Need Immediate Help?
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Check out our documentation and FAQ section for quick answers to common questions.
                  </p>
                  <Link
                    href="/features"
                    className="text-sm font-medium text-[#00408C] hover:underline"
                  >
                    View Documentation →
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}

