const sections = [
  {
    number: "01",
    title: "Introduction",
    content: [
      "DXM India (Diabolus Ex Machina) respects your privacy and is committed to handling personal information responsibly.",
      "This Privacy Policy explains how information may be collected, used and protected when you visit our website, contact us, submit an enquiry or interact with our services.",
    ],
  },
  {
    number: "02",
    title: "Information We Collect",
    content: [
      "Depending on how you interact with our website, we may receive information that you voluntarily provide, including:",
    ],
    bullets: [
      "Name and contact information, such as your email address and phone number.",
      "Information included in contact enquiries and messages.",
      "Band, artist and professional information submitted through application or booking enquiries.",
      "Other information you choose to share when communicating with DXM India.",
    ],
  },
  {
    number: "03",
    title: "How We Use Your Information",
    content: ["Information provided to DXM India may be used to:"],
    bullets: [
      "Respond to enquiries and communication requests.",
      "Review band and artist submissions.",
      "Coordinate event organisation, bookings and tour-related enquiries.",
      "Provide relevant information about our activities and services when requested.",
      "Maintain website operations and protect against misuse.",
    ],
  },
  {
    number: "04",
    title: "Third-Party Services",
    content: [
      "Our website may direct visitors to external platforms for ticket booking and other services. These platforms operate independently and have their own privacy policies and data-handling practices.",
      "DXM India is not responsible for the privacy practices of external websites. We encourage visitors to review their policies before providing personal information.",
      "Our company portfolio identifies BOSHOW as a ticketing partner. Ticket purchases made through external booking platforms may therefore be subject to the relevant platform's terms and privacy policy.",
    ],
  },
  {
    number: "05",
    title: "Data Storage and Security",
    content: [
      "DXM India takes reasonable steps to protect information submitted through its website against unauthorised access, disclosure or misuse.",
      "No method of electronic transmission or storage can guarantee absolute security. We therefore cannot guarantee complete security of information transmitted online.",
    ],
  },
  {
    number: "06",
    title: "Data Retention",
    content: [
      "Personal information is intended to be retained only for as long as reasonably necessary for the purpose for which it was collected, including responding to enquiries, managing submissions and meeting applicable obligations.",
    ],
  },
  {
    number: "07",
    title: "Your Privacy Choices",
    content: [
      "You may contact DXM India to request information about personal details you have submitted or to request correction or deletion where applicable.",
      "We may need to retain certain information where required for legitimate operational or legal purposes.",
    ],
  },
  {
    number: "08",
    title: "Children's Privacy",
    content: [
      "Our website and services are not specifically directed at children. We do not knowingly seek to collect personal information from children without appropriate authorisation.",
    ],
  },
  {
    number: "09",
    title: "Changes to This Policy",
    content: [
      "DXM India may update this Privacy Policy when website features, services or data-handling practices change. Any revised version will be published on this page with an updated revision date.",
    ],
  },
  {
    number: "10",
    title: "Contact Us",
    content: [
      "For questions or requests relating to this Privacy Policy, contact DXM India using the details below.",
    ],
  },
];

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Your privacy matters. Learn how DXM India handles information when
            you visit our website and interact with our services.
          </p>

          <p className="mt-8 text-xs tracking-wide text-[var(--text-secondary)]">
            DXM INDIA · LAST UPDATED: 20 DECEMBER 2026
          </p>
        </div>
      </section>

      {/* Policy Content */}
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
                  </div>

                  {/* Contact Details */}
                  {section.number === "10" && (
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
