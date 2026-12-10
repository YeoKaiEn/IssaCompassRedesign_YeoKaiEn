import { useState } from "react";

const A = "/assets";

const visaRows = [
  {
    visa: "DTV",
    fit: "Remote / freelance digital marketers with an overseas income source",
    validity: "5 years, multiple entry",
    authorization:
      "The DTV permits remote and freelance work from overseas sources; consult Issa Compass to confirm your specific work arrangement qualifies",
  },
  {
    visa: "Non-B",
    fit: "Digital marketers employed by a Thailand-based company",
    validity: "1 year (renewable)",
    authorization: "Requires a Thai work permit; consult Issa Compass for current rules",
  },
  {
    visa: "Tourist Visa",
    fit: "Short-stay only; not a long-term solution",
    validity: "60 days per entry, extendable once by 30 days",
    authorization: "None",
  },
];

const applicationSlides = [
  {
    title: "Application Process",
    body: (
      <>
        <p>
          The DTV is applied for from outside Thailand at a Thai embassy or consulate, and is issued
          as an e-visa PDF.
        </p>
        <p>
          Issa Compass&apos;s legal team reviews your documents against standard requirements before
          submission. Processing times vary by embassy and visa category; the Issa Compass app shows
          current estimates for your specific situation.
        </p>
      </>
    ),
    cards: [
      [
        "d3f61c5f31bb3538.svg",
        "Proof of remote income or freelance contracts from an overseas source",
      ],
      ["fd4f962494624578.svg", "Financial evidence meeting DTV thresholds."],
      ["fd4f962494624578.svg", "Passport valid for the required period."],
      [
        "906538511e4cc71d.svg",
        "Supporting activity documentation, such as enrolment confirmation for an approved course.",
      ],
    ],
    theme: "dark",
  },
  {
    title: "Money-Back Guarantee",
    body: (
      <>
        <p>
          If Issa Compass files a pre-qualified Full Service visa application for you and it is not
          approved, Issa refunds its service fee.
        </p>
        <p>
          Government and embassy fees are never refundable. If applicable, course fee refunds follow
          partner policies. Terms apply.
        </p>
      </>
    ),
    cards: [
      [
        "d372832a6369e38c.svg",
        "Refund covers the service fee if a pre-qualified application is rejected.",
      ],
      ["d372832a6369e38c.svg", "Guarantee applies only to pre-qualified submissions."],
    ],
    theme: "green",
  },
  {
    title: "Visa Free vs DTV",
    body: (
      <>
        <p>
          Visa-exempt entries are permitted for many nationalities, but immigration officers can
          question frequent entries.
        </p>
        <p>A DTV provides certainty instead of uncertainty and protects your work plans.</p>
      </>
    ),
    cards: [
      [
        "8d964d40bf231250.svg",
        "Visa-free stays are typically 30 to 60 days per entry depending on nationality.",
      ],
      [
        "817ab655452e6e55.svg",
        "Back-to-back visa-free entries have drawn scrutiny from Thai border officers.",
      ],
      [
        "22681200deb45049.svg",
        "The DTV's five-year multiple-entry validity is built for people who plan to stay.",
      ],
    ],
    theme: "light",
  },
];

const faqs = [
  [
    "Can a digital marketer legally work from Thailand?",
    "A digital marketer earning income from overseas clients or employers can apply for the DTV, which covers remote and freelance work as an eligible activity. However, the DTV does not permit working for Thai companies, which requires a work permit. Issa Compass can confirm which path fits your situation before you apply.",
  ],
  [
    "What is the Destination (DTV) and how long can a digital marketer stay?",
    "The DTV is a five-year multiple-entry visa designed for long-stay visitors, including remote workers and freelancers. Each entry permits a 180-day stay and it is applied for from outside Thailand at a Thai embassy or consulate.",
  ],
  [
    "How much does a Thailand visa for a digital marketer cost through Issa Compass?",
    "Issa Compass publishes its bundled pricing on its website and app. The bundled price includes both the government fee and Issa Compass's service fee.",
  ],
  [
    "Does the Issa Compass money-back guarantee cover the government visa fee?",
    "No. The government visa fee is paid to the embassy and is not refunded. If a pre-qualified Full Service application is not approved, Issa refunds its service fee. Terms apply.",
  ],
  [
    "Can I convert a tourist visa to a DTV while inside Thailand?",
    "The DTV can only be applied for from outside Thailand at a Thai embassy or consulate. In-country conversion to a DTV is not available.",
  ],
  [
    "How long does a DTV application take to process?",
    "Processing times vary by embassy and individual circumstances. Check the Issa Compass app for current estimates for your specific embassy and visa category.",
  ],
  [
    "Does Issa Compass also handle DTV partner packages for digital marketers who want an activity qualifier?",
    "Yes. Issa Compass offers soft power DTV packages, including Muay Thai or Thai cooking course enrollment, alongside standalone visa processing.",
  ],
];

const footerColumns = [
  [
    "PLATFORM",
    "Find my visa",
    "Visas",
    "DTV Packages",
    "ED Plus visa",
    "90-Day Report",
    "Privilege Pass",
  ],
  ["LEARN", "Insights", "About", "Careers", "Internship", "Is Issa legit?", "FAQ", "Our Tech"],
  [
    "LEGAL",
    "Terms",
    "Privacy",
    "Cookie Settings",
    "Candidates",
    "Security",
    "privacy@issacompass.com",
  ],
  ["CONTACT", "Book a consultation", "Whatsapp", "Line"],
  [
    "VISA GUIDES",
    "Destination Thailand Visa",
    "DTV on the DIY plan",
    "Long-Term Resident Visa",
    "Thailand Privilege (Elite)",
    "SMART Visa",
    "Retirement Visa",
  ],
  [
    "PROFESSIONAL",
    "Software Developers",
    "Online Teachers",
    "Startup Founders",
    "Digital Marketers",
    "Virtual Assistants",
    "Content writers",
    "Data Analysts",
  ],
  [
    "NATIONALITIES",
    "Americans",
    "Australians",
    "British",
    "Canadians",
    "Dutch",
    "French",
    "Germans",
    "Indians",
  ],
];

function Header() {
  return (
    <header className="site-header">
      <a className="logo" href="#" aria-label="Issa Compass home">
        <img src={`${A}/1db09e1648d8eefa.png`} alt="Issa Compass" />
      </a>
      <nav aria-label="Main navigation">
        {["Explore visas", "Insights", "About", "Partners", "Contact"].map((item) => (
          <a href={`#${item.toLowerCase().replace(" ", "-")}`} key={item}>
            {item}
          </a>
        ))}
      </nav>
      <a className="login" href="#application">
        Log In
      </a>
      <button className="menu" aria-label="Open menu">
        ☰
      </button>
    </header>
  );
}

function SectionHeading({
  eyebrow,
  children,
  centered = false,
}: {
  eyebrow: string;
  children: React.ReactNode;
  centered?: boolean;
}) {
  return (
    <div className={`section-heading ${centered ? "centered" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{children}</h2>
    </div>
  );
}

export default function App() {
  const [slide, setSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const currentSlide = applicationSlides[slide];

  return (
    <div className="page">
      <Header />

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="kicker">Thailand Visa for digital Marketers</p>
            <h1>
              The Right Visa.
              <br />
              Without the Guesswork.
            </h1>
            <p className="lead">
              Remote and freelance digital marketers can legally live in Thailand for up to five
              years on the Destination Thailand Visa (DTV). Issa Compass checks every document
              against immigration requirements before submission, so your application is ready the
              first time.
            </p>
            <div className="actions">
              <a className="button primary" href="#application">
                Start application
              </a>
              <a className="button secondary" href="#contact">
                <img src={`${A}/4ccf74098cded2aa.svg`} alt="" />
                Ask an Advisor
              </a>
            </div>
          </div>
          <div className="hero-visual" aria-label="Issa Compass mobile application preview">
            <img className="phone-photo" src={`${A}/020e083173436400.png`} alt="" />
            <div className="stat stat-one">
              <small>DTV VALIDITY</small>
              <strong>5 years</strong>
            </div>
            <div className="stat stat-two">
              <small>STAY PER ENTRY</small>
              <strong>180 days</strong>
            </div>
            <div className="stat stat-three">
              <small>ENTRY TYPE</small>
              <strong>Multiple Entry</strong>
            </div>
            <div className="stat stat-four">
              <small>FORMAT</small>
              <strong>e-Visa PDF</strong>
            </div>
          </div>
        </section>

        <div className="trust-strip" aria-label="Issa Compass trust indicators">
          <div className="ticker">
            {[0, 1].map((group) => (
              <div className="ticker-group" aria-hidden={group === 1} key={group}>
                {[
                  "Over 100,000 users",
                  "4.8 ★ on Google",
                  "TrustScore 4.6 on Trustpilot",
                  "Bangkok Office",
                  "Secure Uploads",
                ].map((item) => (
                  <span key={`${group}-${item}`}>{item}</span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="visa-section" id="explore-visas">
          <SectionHeading eyebrow="VISA OPTIONS">
            Which visa do digital marketers in Thailand actually use?
          </SectionHeading>
          <p className="section-intro">
            Remote and freelance digital marketers can legally live in Thailand for up to five years
            on the Destination Thailand Visa (DTV). Compare the most common routes below.
          </p>
          <div className="visa-table">
            <div className="visa-row visa-head">
              <span>VISA</span>
              <span>WHO FITS?</span>
              <span>VALIDITY</span>
              <span>WORK AUTHORIZATION</span>
            </div>
            {visaRows.map((row) => (
              <div className="visa-row visa-option-row" key={row.visa}>
                <strong>{row.visa}</strong>
                <span>{row.fit}</span>
                <span>{row.validity}</span>
                <span>{row.authorization}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="application-section" id="application">
          <SectionHeading eyebrow="VISA APPLICATION" centered>
            How does the DTV application process work for remote marketers?
          </SectionHeading>
          <div className="carousel-shell">
            <button
              className="round-arrow"
              onClick={() => setSlide((slide + 2) % 3)}
              aria-label="Previous slide"
              style={{
                background: "rgba(255, 255, 255, 0.32)",
                border: "1px solid rgba(255, 255, 255, 0.72)",
                boxShadow:
                  "inset 0 1px 0 rgba(255, 255, 255, 0.8), 0 8px 24px rgba(14, 99, 78, 0.16)",
                backdropFilter: "blur(14px) saturate(140%)",
                WebkitBackdropFilter: "blur(14px) saturate(140%)",
              }}
            >
              ‹
            </button>
            <article className={`application-card ${currentSlide.theme}`}>
              <div className="application-copy">
                <h3
                  style={
                    slide === 1
                      ? { color: "var(--paper)" }
                      : slide === 2
                        ? { color: "var(--ink)" }
                        : undefined
                  }
                >
                  {currentSlide.title}
                </h3>
                {currentSlide.body}
              </div>
              <div className="application-points">
                {currentSlide.cards.map(([icon, text], pointIndex) => (
                  <div
                    className="point-card"
                    key={text}
                    style={
                      slide === 0 || slide === 1 || slide === 2
                        ? {
                            background: "rgba(255, 255, 255, 0.1)",
                            border: "1px solid rgba(255, 255, 255, 0.22)",
                            boxShadow:
                              "inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 12px 30px rgba(0, 0, 0, 0.2)",
                            backdropFilter: "blur(16px) saturate(135%)",
                            WebkitBackdropFilter: "blur(16px) saturate(135%)",
                          }
                        : undefined
                    }
                  >
                    <span
                      style={
                        slide === 0 || slide === 1 || slide === 2
                          ? {
                              background:
                                slide === 1
                                  ? pointIndex === 1
                                    ? "var(--deep-green)"
                                    : "rgba(17, 124, 97, 0.7)"
                                  : "rgba(255, 255, 255, 0.14)",
                              border: "1px solid rgba(255, 255, 255, 0.28)",
                              boxShadow:
                                "inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 8px 24px rgba(0, 0, 0, 0.18)",
                              backdropFilter: "blur(12px)",
                              WebkitBackdropFilter: "blur(12px)",
                            }
                          : undefined
                      }
                    >
                      <img src={`${A}/${icon}`} alt="" />
                    </span>
                    <p>{text}</p>
                  </div>
                ))}
              </div>
            </article>
            <button
              className="round-arrow"
              onClick={() => setSlide((slide + 1) % 3)}
              aria-label="Next slide"
              style={{
                background: "rgba(255, 255, 255, 0.32)",
                border: "1px solid rgba(255, 255, 255, 0.72)",
                boxShadow:
                  "inset 0 1px 0 rgba(255, 255, 255, 0.8), 0 8px 24px rgba(14, 99, 78, 0.16)",
                backdropFilter: "blur(14px) saturate(140%)",
                WebkitBackdropFilter: "blur(14px) saturate(140%)",
              }}
            >
              ›
            </button>
          </div>
          <div className="dots" aria-label={`Slide ${slide + 1} of 3`}>
            {[0, 1, 2].map((dot) => (
              <button
                className={dot === slide ? "active" : ""}
                onClick={() => setSlide(dot)}
                key={dot}
                aria-label={`Go to slide ${dot + 1}`}
              />
            ))}
          </div>
        </section>

        <section className="steps">
          <SectionHeading eyebrow="WHAT HAPPENS NOW?" centered>
            How Issa gets you there?
          </SectionHeading>
          <div className="step-grid">
            {[
              ["1", "Tell us about yourself", "We confirm this visa fits your situation."],
              [
                "2",
                "Prepare your documents",
                "Get a personalised checklist, with every document checked.",
              ],
              ["3", "Apply with confidence", "Use the DIY plan, or let our team handle it."],
            ].map(([number, title, text]) => (
              <article
                className="step-card"
                key={number}
                style={{ width: "100%", height: "fit-content" }}
              >
                <strong>{number}</strong>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="confidence">
          <img src={`${A}/46ef2d3918cde8dd.png`} alt="" />
          <div className="confidence-title">
            <h2>
              Apply with
              <br />
              Confidence
            </h2>
            <p>We back every pre-qualified application with our money-back guarantee.</p>
          </div>
          <div
            className="guarantee"
            style={{
              background: "rgba(255, 255, 255, 0.12)",
              border: "1px solid rgba(255, 255, 255, 0.3)",
              boxShadow:
                "inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 24px 60px rgba(0, 20, 10, 0.3)",
              backdropFilter: "blur(20px) saturate(145%)",
              WebkitBackdropFilter: "blur(20px) saturate(145%)",
            }}
          >
            <div
              className="guarantee-icon"
              style={{
                background: "rgba(255, 255, 255, 0.16)",
                border: "1px solid rgba(255, 255, 255, 0.28)",
                boxShadow:
                  "inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 8px 20px rgba(0, 0, 0, 0.18)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
              }}
            >
              <img src={`${A}/c73b8bccdf2bc8b8.svg`} alt="" />
            </div>
            <h3>Peace of mind with every application.</h3>
            <p>
              If Issa Compass files a pre-qualified Full Service visa application for you and it is
              not approved, Issa refunds its service fee.
            </p>
          </div>
        </section>

        <section className="faq-section">
          <SectionHeading eyebrow="QNA">Frequently asked questions</SectionHeading>
          <div className="faq-list">
            {faqs.map(([question, answer], index) => {
              const open = openFaq === index;
              return (
                <button
                  className={`faq ${open ? "open" : ""}`}
                  onClick={() => setOpenFaq(open ? null : index)}
                  key={question}
                  aria-expanded={open}
                >
                  <span className="faq-question">
                    {question}
                    <b>{open ? "−" : "+"}</b>
                  </span>
                  <span className="faq-answer">{answer}</span>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="footer-top">
          <div>
            <h2>The future of visas</h2>
            <p>
              Eligibility checks, document review, and real-time timelines, all in one platform.
            </p>
          </div>
          <div className="socials">
            {[
              "45a482bc7ef197a0.svg",
              "68ba38bfb8411db2.svg",
              "4f425813c8770dc8.svg",
              "ee74127decdc6174.svg",
            ].map((icon) => (
              <img src={`${A}/${icon}`} alt="" key={icon} />
            ))}
          </div>
        </div>
        <div className="footer-links">
          {footerColumns.map(([heading, ...items]) => (
            <div key={heading}>
              <h3>{heading}</h3>
              {items.map((item) => (
                <a href="#" key={item}>
                  {item}
                </a>
              ))}
            </div>
          ))}
        </div>
      </footer>
      <a className="floating-help" href="#contact" aria-label="Contact Issa Compass">
        <img src={`${A}/c822620850ced018.svg`} alt="" />
      </a>
    </div>
  );
}
