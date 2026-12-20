const sections = [
  {
    number: "01",
    title: "Introduction",
    content: [
      "This Cookie Policy explains what cookies are and how they may be used when you visit the DXM India website.",
      "DXM India (Diabolus Ex Machina) is an independent extreme metal concert organiser, booking agency and tour management platform based in Kolkata, West Bengal, India.",
    ],
  },
  {
    number: "02",
    title: "What Are Cookies?",
    content: [
      "Cookies are small text files that websites may store on your device when you visit them. They help websites remember certain information about your visit and support website functionality.",
      "Cookies may be temporary, remaining on your device only while your browser is open, or persistent, remaining for a specified period or until deleted.",
    ],
  },
  {
    number: "03",
    title: "How Cookies May Be Used",
    content: [
      "Cookies and similar technologies may be used on the DXM India website for purposes such as:",
    ],
    bullets: [
      "Supporting essential website functionality and navigation.",
      "Remembering certain website preferences where implemented.",
      "Understanding website performance and visitor activity where analytics tools are enabled.",
      "Supporting security and helping identify unusual website activity.",
    ],
  },
  {
    number: "04",
    title: "Types of Cookies",
    content: [
      "Depending on the website features and services in use, cookies may fall into the following categories:",
    ],
    subsections: [
      {
        title: "Essential Cookies",
        description:
          "These support necessary website functions, security and basic navigation.",
      },
      {
        title: "Functional Cookies",
        description:
          "These may remember preferences and settings to provide a more consistent browsing experience.",
      },
      {
        title: "Analytics Cookies",
        description:
          "These may help understand how visitors interact with the website and identify areas for improvement.",
      },
      {
        title: "Third-Party Cookies",
        description:
          "These may be set by external services embedded in or linked from the website, subject to the relevant provider's practices.",
      },
    ],
  },
  {
    number: "05",
    title: "Third-Party Services",
    content: [
      "The DXM India website may link to external platforms, including ticketing services and social media websites.",
      "When you visit an external website, that provider may use its own cookies and tracking technologies. DXM India does not control those external cookie practices.",
      "Please review the privacy and cookie policies of the relevant third-party services for further information.",
    ],
  },
  {
    number: "06",
    title: "Managing Cookies",
    content: [
      "You can manage or delete cookies through your web browser settings. Most browsers allow you to block cookies, remove existing cookies or receive notifications when cookies are being used.",
      "Disabling certain cookies may affect the functionality or browsing experience of some websites.",
    ],
  },
  {
    number: "07",
    title: "Cookie Consent",
    content: [
      "Where applicable, DXM India will seek consent before using cookies or similar technologies that require consent under relevant privacy and data protection requirements.",
      "Essential technologies necessary for website functionality may be treated differently from optional analytics or advertising technologies.",
    ],
  },
  {
    number: "08",
    title: "Updates to This Policy",
    content: [
      "This Cookie Policy may be updated when website functionality, third-party services or cookie practices change.",
      "Any revised version will be published on this page with an updated revision date.",
    ],
  },
  {
    number: "09",
    title: "Contact Us",
    content: [
      "If you have questions about this Cookie Policy or how DXM India handles information, please contact us.",
    ],
  },
];

export default function CookiePolicyPage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#090909] text-[var(--foreground)]">
      {/* Ambient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 35% at 50% 5%, rgba(100, 27, 50, 0.18), transparent 75%)",
        }}
      />

      {/* Page Header */}
      <section className="w-full border-b border-white/10 px-5 pb-14 pt-32 sm:px-8 lg:px-16 lg:pb-20 lg:pt-40">
        <div className="mx-auto w-full max-w-5xl">
          <p className="mb-5 text-xs font-semibold tracking-[0.25em] text-[var(--wine-light)] uppercase">
            Legal Information
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-7xl">
            Cookie Policy
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Understand how cookies and similar technologies may be used when you
            visit the DXM India website.
          </p>

          <p className="mt-8 text-xs tracking-wide text-[var(--text-secondary)]">
            DXM INDIA · LAST UPDATED: 20 DECEMBER 2026
          </p>
        </div>
      </section>

      {/* Cookie Policy Content */}
      <section className="w-full px-5 py-14 sm:px-8 lg:px-16 lg:py-20">
        <div className="mx-auto w-full max-w-5xl">
          <div className="divide-y divide-white/10">
            {sections.map((section) => (
              <article
                key={section.number}
                className="grid grid-cols-1 gap-5 py-9 sm:grid-cols-[70px_1fr] lg:gap-10"
              >
                {/* Section Number */}
                <span className="text-sm font-semibold tracking-wider text-[var(--wine-light)]">
                  {section.number}
                </span>

                {/* Section Content */}
                <div>
                  <h2 className="mb-5 text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">
                    {section.title}
                  </h2>

                  <div className="space-y-4">
                    {section.content.map((paragraph, index) => (
                      <p
                        key={index}
                        className="text-sm leading-7 text-[var(--text-secondary)] sm:text-base"
                      >
                        {paragraph}
                      </p>
                    ))}

                    {section.bullets && (
                      <ul className="space-y-3 pl-5">
                        {section.bullets.map((item, index) => (
                          <li
                            key={index}
                            className="list-disc pl-1 text-sm leading-7 text-[var(--text-secondary)] sm:text-base"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.subsections && (
                      <div className="space-y-5 pt-2">
                        {section.subsections.map((item) => (
                          <div key={item.title}>
                            <h3 className="mb-2 text-base font-medium text-[var(--foreground)]">
                              {item.title}
                            </h3>

                            <p className="text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
                              {item.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Contact Details */}
                  {section.number === "09" && (
                    <div className="mt-6 space-y-3 border-l-2 border-[var(--wine)] pl-5">
                      <p className="text-sm text-[var(--foreground)]">
                        DXM India
                      </p>

                      <p className="text-sm text-[var(--text-secondary)]">
                        Kolkata, West Bengal, India
                      </p>

                      <a
                        href="mailto:dxmindiaofficial@gmail.com"
                        className="block w-fit text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--wine-light)]"
                      >
                        dxmindiaofficial@gmail.com
                      </a>

                      <a
                        href="tel:+918274967192"
                        className="block w-fit text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--wine-light)]"
                      >
                        +91 8274967192
                      </a>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
