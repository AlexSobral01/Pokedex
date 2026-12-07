
export default function CookiePolicy() {
    return (
        <main className="mx-auto my-10 flex w-full max-w-4xl flex-col gap-5 px-6">
            <header className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold">Cookie Policy</h1>
                <p className="text-sm text-gray-400">
                    Last updated: December 7, 2026
                </p>
                <p>
                    This Cookie Policy explains how Pokédex ("we", "our",
                    or "the website") uses cookies and similar technologies
                    when you visit our website.
                </p>
            </header>

            <section className="flex flex-col gap-2">
                <h2 className="text-xl font-bold">1. What Are Cookies?</h2>
                <p>
                    Cookies are small text files stored on your device by a
                    website. They can help websites operate, remember
                    preferences, understand how visitors interact with pages,
                    and support advertising services.
                </p>
            </section>

            <section className="flex flex-col gap-2">
                <h2 className="text-xl font-bold">2. How We Use Cookies</h2>
                <p>
                    Our website may use cookies and similar technologies
                    for the following purposes:
                </p>
                <ul className="list-disc pl-6 flex flex-col gap-2">
                    <li>
                        <strong>Website operation:</strong> technologies
                        necessary for the website, its security, and basic
                        functionality.
                    </li>
                    <li>
                        <strong>Advertising:</strong> Google AdSense may use
                        cookies and similar technologies to deliver, measure,
                        and improve advertisements displayed on our website.
                    </li>
                </ul>
                <p>
                    The cookies actually stored on your device may depend on
                    which features and third-party services are active during
                    your visit.
                </p>
            </section>

            <section className="flex flex-col gap-2">
                <h2 className="text-xl font-bold">
                    3. Third-Party Cookies and Advertising
                </h2>
                <p>
                    We use Google AdSense to support the website through
                    advertising. Google and its advertising partners may use
                    cookies, web beacons, IP addresses, or similar identifiers
                    to collect information resulting from the display of ads
                    on this website.
                </p>
                <p>
                    These technologies may be used to show advertisements
                    based on your visits to this website or other websites,
                    limit how often an advertisement is shown, and measure
                    advertising performance.
                </p>
                <p>
                    Learn more about how Google uses information from websites
                    that use its services at{" "}
                    <a
                        className="text-amber-300 hover:text-amber-400"
                        href="https://policies.google.com/technologies/partner-sites"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        How Google uses information from sites or apps that
                        use its services
                    </a>.
                </p>
            </section>

            <section className="flex flex-col gap-2">
                <h2 className="text-xl font-bold">4. Managing Cookies</h2>
                <p>
                    You can manage or delete cookies through your browser
                    settings. Most browsers allow you to block cookies or
                    receive a notification before a cookie is stored.
                    If you disable cookies, some website features or
                    third-party services may not work as intended.
                </p>
                <p>
                    You can also manage Google's personalized advertising
                    preferences through{" "}
                    <a
                        className="text-amber-300 hover:text-amber-400"
                        href="https://adssettings.google.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Google Ads Settings
                    </a>.
                </p>
            </section>

            <section className="flex flex-col gap-2">
                <h2 className="text-xl font-bold">5. Your Privacy</h2>
                <p>
                    Cookie-related information may qualify as personal data
                    under applicable privacy laws. We aim to use such
                    technologies transparently and in accordance with
                    applicable requirements.
                </p>
                <p>
                    For more information about how information is handled
                    when you use this website, please read our Privacy Policy.
                </p>
            </section>

            <section className="flex flex-col gap-2">
                <h2 className="text-xl font-bold">6. Changes to This Policy</h2>
                <p>
                    We may update this Cookie Policy when our website,
                    services, or applicable requirements change. Any update
                    will be published on this page with a revised
                    "Last updated" date.
                </p>
            </section>

            <section className="flex flex-col gap-2">
                <h2 className="text-xl font-bold">7. Contact</h2>
                <p>
                    If you have questions about this Cookie Policy or our
                    use of cookies, please visit our{" "}
                    <a
                        className="text-amber-300 hover:text-amber-400"
                        href="/support"
                    >
                        Support page
                    </a>.
                </p>
            </section>
        </main>
    );
}
