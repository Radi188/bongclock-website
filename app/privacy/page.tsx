import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - BongClock",
  description: "Privacy Policy for BongClock - Automatic Time Tracking Application",
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Last updated: January 5, 2026
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              1. Introduction
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Welcome to BongClock. We respect your privacy and are committed to
              protecting your personal data. This privacy policy will inform you
              about how we look after your personal data when you use our
              application and tell you about your privacy rights.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              2. Information We Collect
            </h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              We may collect, use, store and transfer different kinds of
              personal data about you:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Identity Data: name, username, or similar identifier</li>
              <li>Contact Data: email address and telephone numbers</li>
              <li>Technical Data: IP address, browser type and version, time zone setting, and location</li>
              <li>Usage Data: information about how you use our application and services</li>
              <li>Work Activity Data: time tracking information, app usage, and productivity metrics</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              3. How We Use Your Information
            </h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              We use your personal data for the following purposes:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>To provide and maintain our time tracking services</li>
              <li>To notify you about changes to our service</li>
              <li>To provide customer support</li>
              <li>To gather analysis or valuable information to improve our service</li>
              <li>To monitor the usage of our service</li>
              <li>To detect, prevent and address technical issues</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              4. Data Security
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We have implemented appropriate security measures to prevent your
              personal data from being accidentally lost, used, or accessed in an
              unauthorized way. We use 256-bit SSL encryption and are SOC 2
              compliant. All data transmission is encrypted end-to-end.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              5. Data Retention
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We will only retain your personal data for as long as necessary to
              fulfill the purposes we collected it for, including for the
              purposes of satisfying any legal, accounting, or reporting
              requirements.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              6. Your Legal Rights
            </h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              Under certain circumstances, you have rights under data protection
              laws in relation to your personal data, including the right to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Request access to your personal data</li>
              <li>Request correction of your personal data</li>
              <li>Request erasure of your personal data</li>
              <li>Object to processing of your personal data</li>
              <li>Request restriction of processing your personal data</li>
              <li>Request transfer of your personal data</li>
              <li>Right to withdraw consent</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              7. Third-Party Services
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We may employ third-party companies and individuals to facilitate
              our service, provide the service on our behalf, or assist us in
              analyzing how our service is used. These third parties have access
              to your personal data only to perform these tasks on our behalf and
              are obligated not to disclose or use it for any other purpose.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              8. GDPR Compliance
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We are fully compliant with the General Data Protection Regulation
              (GDPR) and other applicable data protection regulations. We ensure
              that all personal data is processed lawfully, fairly, and
              transparently.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              9. Children's Privacy
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Our service is not intended for use by children under the age of
              16. We do not knowingly collect personally identifiable information
              from children under 16. If you are a parent or guardian and you are
              aware that your child has provided us with personal data, please
              contact us.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              10. Changes to This Privacy Policy
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We may update our Privacy Policy from time to time. We will notify
              you of any changes by posting the new Privacy Policy on this page
              and updating the "Last updated" date at the top of this Privacy
              Policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              11. Contact Us
            </h2>
            <p className="text-gray-700 leading-relaxed">
              If you have any questions about this Privacy Policy, please contact
              us:
            </p>
            <div className="mt-4 rounded-lg bg-gray-50 p-6">
              <p className="text-gray-700">
                <strong>Email:</strong> crosscambodia@gmail.com
              </p>
              <p className="text-gray-700 mt-2">
                <strong>Website:</strong> https://bongclock.com/contact
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
