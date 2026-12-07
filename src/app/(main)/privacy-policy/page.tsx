
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Pokédex",
  description:
    "Learn how the Pokédex collects, uses, and protects information.",
};

const sections = [
  {
    title: "1. Information We Collect",
    content: (
      <>
        <p>
          You can browse the Pokédex without creating an account or
          providing personal information.
        </p>
        <p>
          If you use our contact form, we collect the information
          you submit, including your name, email address, subject,
          message category, and message content.
        </p>
        <p>
          Our hosting and service providers may also process
          technical information such as IP addresses, browser
          details, device information, and server logs.
        </p>
      </>
    ),
  },
  {
    title: "2. How We Use Your Information",
    content: (
      <>
        <p>Information may be used to:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Respond to messages sent through our contact form.</li>
          <li>Maintain and improve website functionality.</li>
          <li>Monitor website performance and security.</li>
          <li>Display and measure advertisements.</li>
          <li>Comply with applicable legal obligations.</li>
        </ul>
      </>
    ),
  },
  {
    title: "3. Contact Form",
    content: (
      <>
        <p>
          Messages submitted through our contact form are processed
          using Resend, an email delivery service.
        </p>
        <p>
          Your name, email address, subject, and message are used
          to review and respond to your request.
        </p>
        <p>
          Please avoid including sensitive personal information
          in your messages.
        </p>
      </>
    ),
  },
  {
    title: "4. Cookies and Advertising",
    content: (
      <>
        <p>
          This website uses Google AdSense to display advertisements.
          Google and its advertising partners may use cookies and
          similar technologies to serve, personalize, and measure
          advertisements.
        </p>
        <p>
          Depending on your location and consent choices, these
          technologies may be used to display advertisements based
          on your previous visits to this or other websites.
        </p>
        <p>
          You can manage your advertising preferences through{" "}
          <a
            href="https://adssettings.google.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-400 hover:underline"
          >
            Google Ads Settings
          </a>.
        </p>
        <p>
          For more information, visit{" "}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-400 hover:underline"
          >
            How Google uses information from sites or apps
          </a>.
        </p>
      </>
    ),
  },
  {
    title: "5. Third-Party Services",
    content: (
      <>
        <p>
          Our website relies on third-party services to provide
          its functionality:
        </p>
        <ul className="list-disc pl-6 space-y-3">
          <li>
            <strong>PokéAPI:</strong> Provides Pokémon data used
            throughout the website.{" "}
            <a
              href="https://pokeapi.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 hover:underline"
            >
              Visit PokéAPI
            </a>.
          </li>
          <li>
            <strong>Vercel:</strong> Hosts and delivers our website
            and may process technical information for hosting
            and security purposes.{" "}
            <a
              href="https://vercel.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 hover:underline"
            >
              Vercel Privacy Policy
            </a>.
          </li>
          <li>
            <strong>Resend:</strong> Processes messages submitted
            through our contact form.{" "}
            <a
              href="https://resend.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 hover:underline"
            >
              Resend Privacy Policy
            </a>.
          </li>
          <li>
            <strong>Google AdSense:</strong> Provides advertising
            services and may use cookies and similar technologies.{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 hover:underline"
            >
              Google Privacy Policy
            </a>.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "6. Sharing of Information",
    content: (
      <p>
        We do not sell personal information submitted through
        our contact form. Information may be processed by service
        providers when necessary to operate the website, deliver
        messages, provide advertising, or maintain security.
        Information may also be disclosed when required by law.
      </p>
    ),
  },
  {
    title: "7. Data Retention and Security",
    content: (
      <>
        <p>
          Contact messages may be retained for as long as reasonably
          necessary to respond to requests and maintain relevant
          records.
        </p>
        <p>
          Technical information handled by third-party providers
          is subject to their respective retention policies.
        </p>
        <p>
          We take reasonable measures to protect information.
          However, no method of transmission or storage can be
          guaranteed to be completely secure.
        </p>
      </>
    ),
  },
  {
    title: "8. Your Privacy Rights",
    content: (
      <>
        <p>
          Depending on your location and applicable privacy laws,
          you may have the right to request access to, correction
          of, or deletion of your personal information.
        </p>
        <p>
          Visitors in Brazil may also have rights under the
          Brazilian General Data Protection Law (LGPD), including
          confirmation of processing, access, correction, and
          deletion in applicable circumstances.
        </p>
        <p>
          To submit a privacy-related request, please use our{" "}
          <Link
            href="/contact"
            className="text-amber-400 hover:underline"
          >
            Contact page
          </Link>.
        </p>
      </>
    ),
  },
  {
    title: "9. Children's Privacy",
    content: (
      <p>
        We do not knowingly request personal information from
        children through this website. If you believe a child
        has submitted personal information through our contact
        form, please contact us so we can review the situation.
      </p>
    ),
  },
  {
    title: "10. Changes to This Policy",
    content: (
      <p>
        We may update this Privacy Policy when our services or
        practices change. Any updates will be published on this
        page along with a revised date.
      </p>
    ),
  },
  {
    title: "11. Contact Us",
    content: (
      <p>
        If you have questions about this Privacy Policy or how
        your information is handled, please visit our{" "}
        <Link
          href="/contact"
          className="text-amber-400 hover:underline"
        >
          Contact page
        </Link>.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-12">
      <header className="mb-10 space-y-4">
        <p className="text-sm font-semibold uppercase tracking-wider text-green-500">
          Your privacy matters
        </p>

        <h1 className="text-3xl font-bold sm:text-4xl">
          Privacy Policy
        </h1>

        <p className="text-sm text-gray-500">
          Last updated: December 7, 2026
        </p>

        <p className="leading-7 text-gray-600 dark:text-gray-300">
          This Privacy Policy explains what information may be
          processed when you visit the Pokédex website, how that
          information is used, and the choices available to you.
        </p>
      </header>

      <div className="space-y-9">
        {sections.map((section) => (
          <section key={section.title} className="space-y-3">
            <h2 className="text-xl font-semibold">
              {section.title}
            </h2>

            <div className="space-y-3 leading-7 text-gray-600 dark:text-gray-300">
              {section.content}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
