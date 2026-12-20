const sections = [
  {
    number: "01",
    title: "Introduction",
    content: [
      "Welcome to DXM India (Diabolus Ex Machina). These Terms and Conditions govern your access to and use of the DXM India website.",
      "DXM India operates as an extreme metal concert organiser, booking agency, tour management company and artist management platform based in Kolkata, West Bengal, India.",
      "By accessing or using this website, you acknowledge these Terms and Conditions.",
    ],
  },
  {
    number: "02",
    title: "Acceptance of Terms",
    content: [
      "By accessing this website, you agree to use it responsibly and in accordance with these Terms and Conditions.",
      "If you do not agree with these terms, please discontinue using the website.",
    ],
  },
  {
    number: "03",
    title: "Website Usage",
    content: [
      "This website provides information about DXM India, its events, artists, activities and services.",
      "You agree not to:",
    ],
    bullets: [
      "Use the website for unlawful or fraudulent purposes.",
      "Attempt to disrupt, damage or gain unauthorised access to the website or its systems.",
      "Submit false, misleading or impersonated information.",
      "Copy, reproduce or distribute website content without appropriate permission.",
      "Use the website in a manner that interferes with other visitors or DXM India operations.",
    ],
  },
  {
    number: "04",
    title: "Events and Event Information",
    content: [
      "DXM India organises and promotes extreme metal concerts, live performances and related events.",
      "Event information published on this website may include dates, venues, performers, schedules and other announcements.",
      "Event details may change due to operational requirements, artist availability, venue circumstances or other unforeseen situations.",
      "DXM India will make reasonable efforts to communicate significant event updates through its available communication channels.",
    ],
  },
  {
    number: "05",
    title: "Tickets and Bookings",
    content: [
      "Ticket availability, pricing, booking procedures and payment arrangements may be handled through external ticketing platforms or authorised booking channels.",
      "Where visitors are redirected to a third-party ticketing platform, purchases and transactions are subject to that platform's applicable terms, conditions and policies.",
      "Visitors are responsible for reviewing the relevant ticket information and booking conditions before completing a purchase.",
      "DXM India does not guarantee the availability of tickets displayed or advertised on external platforms.",
    ],
  },
  {
    number: "06",
    title: "Cancellations and Event Changes",
    content: [
      "Events may occasionally be postponed, rescheduled, relocated or cancelled due to circumstances beyond the organiser's reasonable control.",
      "Any applicable cancellation, refund or rescheduling arrangements will be communicated through the relevant event organiser or authorised ticketing platform.",
      "Visitors should refer to the specific booking terms and official event announcements for information about their tickets.",
    ],
  },
  {
    number: "07",
    title: "Artist and Band Submissions",
    content: [
      "DXM India may provide opportunities for bands and artists to submit information for booking, promotion, collaboration or other professional consideration.",
      "Submitting an application or enquiry does not guarantee acceptance, representation, booking, performance opportunities or any commercial agreement.",
      "Applicants are responsible for ensuring that the information and materials they submit are accurate and that they have the necessary rights to share them.",
      "Any professional arrangement or representation agreement will be subject to separately agreed terms where applicable.",
    ],
  },
  {
    number: "08",
    title: "Intellectual Property",
    content: [
      "Unless otherwise stated, website content including DXM India branding, logos, graphics, written material, photographs and original promotional content belongs to DXM India or its respective rights holders.",
      "Third-party artist names, logos, photographs, music and other materials remain the property of their respective owners.",
      "You may not reproduce, redistribute, commercially exploit or modify protected content without obtaining the appropriate permission.",
    ],
  },
  {
    number: "09",
    title: "Third-Party Websites",
    content: [
      "Our website may contain links to external websites, ticketing platforms, social media services and other third-party resources.",
      "These websites operate independently and are governed by their own terms and policies.",
      "DXM India does not control external websites and is not responsible for their content, availability, transactions or privacy practices.",
    ],
  },
  {
    number: "10",
    title: "Limitation of Liability",
    content: [
      "DXM India makes reasonable efforts to keep website information accurate and accessible. However, we do not guarantee that the website will always be available, uninterrupted or free from errors.",
      "To the extent permitted by applicable law, DXM India shall not be responsible for losses arising from temporary website interruptions, inaccurate third-party information or the independent actions of external service providers.",
      "Nothing in these Terms and Conditions excludes liability that cannot lawfully be excluded under applicable law.",
    ],
  },
  {
    number: "11",
    title: "Changes to These Terms",
    content: [
      "DXM India may update these Terms and Conditions when necessary to reflect changes in website functionality, services or operational practices.",
      "Updated terms will be published on this page with a revised update date. Continued use of the website after an update constitutes acceptance of the revised terms, to the extent permitted by applicable law.",
    ],
  },
  {
    number: "12",
    title: "Contact Information",
    content: [
      "For questions regarding these Terms and Conditions, you can contact DXM India using the details below.",
    ],
  },
];

export default function TermsAndConditionsPage() {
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
            Terms & Conditions
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Please review the terms governing your use of the DXM India website,
            event information and related services.
          </p>

          <p className="mt-8 text-xs tracking-wide text-[var(--text-secondary)]">
            DXM INDIA · LAST UPDATED: 20 DECEMBER 2026
          </p>
        </div>
      </section>

      {/* Terms Content */}
      <section className="w-full px-5 py-14 sm:px-8 lg:px-16 lg:py-20">
        <div className="mx-auto w-full max-w-5xl">
          <div className="divide-y divide-white/10">
            {sections.map((section) => (
              <article
                key={section.number}
                className="grid grid-cols-1 gap-5 py-9 sm:grid-cols-[70px_1fr] lg:gap-10"
              >
                <span className="text-sm font-semibold tracking-wider text-[var(--wine-light)]">
                  {section.number}
                </span>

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

                  {section.number === "12" && (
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
