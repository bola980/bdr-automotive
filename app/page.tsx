"use client";
import ScrollStage from "@/components/ScrollStage";
import EstimateForm from "@/components/EstimateForm";
import { scrollToId } from "@/components/SiteNav";

function Specs({ items }: { items: [string, string][] }) {
  return (
    <ul className="spec-list">
      {items.map(([label, value]) => (
        <li key={label}>
          <b>{label}</b> · {value}
        </li>
      ))}
    </ul>
  );
}

const SERVICES: [string, string][] = [
  ["Oil, lube & filter", "Oil and filter, plus a look over the rest of it"],
  ["Brakes", "Pads, rotors, and the rest of the system"],
  ["Suspension & steering", "Ride and handling, sorted properly"],
  ["Tires", "Sales, service & rotation"],
  ["Diagnostics", "Check-engine, ABS & SRS — find it, don't guess"],
  ["4-wheel alignments", "Computerized, precision set"],
  ["Jeep frame repairs", "Wrangler frames — it's what they're known for"],
  ["MA inspection stickers", "State inspections on site"],
];

const HOW_IT_WORKS = [
  "Drop the car off — Monday to Thursday, 7 to 6.",
  "They look it over and send you photos of what they find.",
  "You approve the work before anything gets done.",
  "Need wheels meanwhile? Ask about a loaner.",
];

const QUOTES = [
  {
    text: "BDR is the best! Always great, fast, fair pricing, and excellent customer service!",
    source: "CARFAX verified-service review",
  },
  {
    text: "I love how transparent they are including pictures of their findings. It really builds trust, and they are good at what they do!",
    source: "CARFAX verified-service review",
  },
  {
    text: "Nicole runs an excellent office — she is always friendly, concise, and knowledgeable.",
    source: "Google review",
  },
];

export default function Home() {
  return (
    <main id="top">
      <ScrollStage>
        {/* 1 — Bring it in */}
        <div className="seq-overlay seq-overlay--hero" aria-label="Bring it in">
          <div className="seq-head">
            <span className="kicker">Step 01 · Drop it off</span>
            <h1>
              Bring it <em>in.</em>
            </h1>
            <p>
              Monday to Thursday, 7 to 6. Drop the car off on Washington
              Street and go about your day — loaner cars if you need one
              while yours is in.
            </p>
          </div>
          <div className="seq-copy">
            <Specs
              items={[
                ["Hours", "Mon–Thu 7:00 AM–6:00 PM"],
                ["Loaners", "available while yours is in"],
                ["Shop", "1605 Washington St, Holliston"],
              ]}
            />
            <div className="cta-row">
              <button
                type="button"
                className="btn btn-amber"
                onClick={() => scrollToId("#visit")}
              >
                Request a Free Estimate
              </button>
              <a className="btn btn-ghost" href="tel:+15084294720">
                Call the shop
              </a>
            </div>
            <span className="scroll-hint">Scroll — watch it go through the shop</span>
          </div>
        </div>

        {/* 2 — The look-over */}
        <div className="seq-overlay" aria-label="We look. We photograph.">
          <div className="seq-head">
            <span className="kicker">Step 02 · The look-over</span>
            <h2>
              We look. <em>We photograph.</em>
            </h2>
            <p>
              They look the car over properly and take photos of what they
              find — the worn part, the leak, the thing making the noise.
            </p>
          </div>
          <div className="seq-copy">
            <Specs
              items={[
                ["Diagnostics", "check-engine, ABS & SRS"],
                ["Photos", "of every finding"],
                ["Rule", "find it, don't guess"],
              ]}
            />
          </div>
        </div>

        {/* 3 — Plain English */}
        <div className="seq-overlay" aria-label="Plain English">
          <div className="seq-head">
            <span className="kicker">Step 03 · No jargon</span>
            <h2>
              Plain <em>English.</em>
            </h2>
            <p>
              They explain what they found in plain English — what it is,
              what it costs, what happens if you leave it. You get the
              photos, so you can see it yourself.
            </p>
          </div>
          <div className="seq-copy">
            <Specs
              items={[
                ["Photos", "with every finding"],
                ["Explained", "in plain English"],
                ["Price", "before any work starts"],
              ]}
            />
          </div>
        </div>

        {/* 4 — Your call */}
        <div className="seq-overlay" aria-label="You say go">
          <div className="seq-head">
            <span className="kicker">Step 04 · Your call</span>
            <h2>
              You say <em>go.</em>
            </h2>
            <p>
              Nothing starts until you say go. Approve what you want done,
              leave the rest. The car waits in the bay — it doesn&rsquo;t
              move until you say so.
            </p>
          </div>
          <div className="seq-copy">
            <Specs
              items={[
                ["Approve", "before any work"],
                ["No work", "without your say-so"],
                ["Your call", "always"],
              ]}
            />
          </div>
        </div>

        {/* 5 — The work */}
        <div className="seq-overlay" aria-label="Fixed properly">
          <div className="seq-head">
            <span className="kicker">Step 05 · The work</span>
            <h2>
              Fixed <em>properly.</em>
            </h2>
            <p>
              ASE-certified techs, with a Toyota T-TEN graduate on the
              tools. Brakes, suspension, alignments — and Wrangler frames,
              which is what they&rsquo;re known for.
            </p>
          </div>
          <div className="seq-copy">
            <Specs
              items={[
                ["Certified", "ASE-certified techs"],
                ["Toyota", "T-TEN graduate on the tools"],
                ["Known for", "Jeep frame repairs"],
              ]}
            />
          </div>
        </div>

        {/* 6 — Back on the road */}
        <div className="seq-overlay" aria-label="Back on the road">
          <div className="seq-head">
            <span className="kicker">Step 06 · The reveal</span>
            <h2>
              Back on the <em>road.</em>
            </h2>
            <p>
              That&rsquo;s the whole job — looked at, photographed,
              explained, approved, fixed. Pick it up and drive it home.
            </p>
          </div>
          <div className="seq-copy">
            <div className="cta-row">
              <a className="btn btn-amber" href="tel:+15084294720">
                Call (508) 429-4720
              </a>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => scrollToId("#visit")}
              >
                Request a Free Estimate
              </button>
            </div>
            <span className="note-line">
              4.9 stars · 395 Google reviews · Loaner cars available
            </span>
          </div>
        </div>
      </ScrollStage>

      {/* ---- everything below the story scrolls normally ---- */}
      <div className="lower">
        <div className="section stats">
          <div className="wrap stats-grid">
            <div className="stat">
              <b>
                4.9 <em>★</em>
              </b>
              <span>395 Google reviews</span>
            </div>
            <div className="stat">
              <b>Mon–Thu</b>
              <span>7:00 AM – 6:00 PM</span>
            </div>
            <div className="stat">
              <b>Loaners</b>
              <span>cars available while yours is in</span>
            </div>
            <div className="stat">
              <b>ASE</b>
              <span>certified techs, Toyota T-TEN graduate</span>
            </div>
          </div>
        </div>

        <section className="section" id="intro">
          <div className="wrap section-head">
            <span className="eyebrow">BDR Automotive · Holliston, MA</span>
            <h2>
              Bring it in. We&rsquo;ll show you what&rsquo;s wrong before we
              fix anything.
            </h2>
            <p>
              ASE-certified shop on Washington Street in Holliston, with a
              Toyota T-TEN graduate on the tools. Loaner cars if you need
              one while yours is in.
            </p>
            <p>
              The way it works here is simple: they look at the car, take
              photos of what they find, explain it in plain English, and
              don&rsquo;t start work until you say go. Nicole runs the
              office — if you&rsquo;ve called BDR before, you&rsquo;ve
              probably talked to her.
            </p>
          </div>
        </section>

        <section className="section" id="services">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">Services</span>
              <h2>The work we do most</h2>
            </div>
            <div className="svc-grid">
              {SERVICES.map(([title, detail]) => (
                <div className="svc" key={title}>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="how">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">How it works</span>
              <h2>Four steps, no surprises</h2>
            </div>
            <div className="steps-grid">
              {HOW_IT_WORKS.map((step, i) => (
                <div className="step-card" key={i}>
                  <b>{String(i + 1).padStart(2, "0")}</b>
                  <p>{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="reviews">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">Reviews · 4.9 stars, 395 Google reviews</span>
              <h2>What Holliston says about BDR</h2>
            </div>
            <div className="quotes">
              {QUOTES.map((q, i) => (
                <div className={`quote${i === 1 ? " featured" : ""}`} key={i}>
                  <span className="stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </span>
                  <blockquote>&ldquo;{q.text}&rdquo;</blockquote>
                  <cite>{q.source}</cite>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="visit">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">Visit</span>
              <h2>Find us on Washington Street</h2>
            </div>
            <div className="visit-grid">
              <div className="visit-lines">
                <div>
                  <h3>Address</h3>
                  <p>1605 Washington St, Holliston, MA 01746</p>
                </div>
                <div>
                  <h3>Hours</h3>
                  <p>Mon–Thu: 7:00 AM – 6:00 PM</p>
                  <p>Fri–Sun: call the shop for hours</p>
                </div>
                <div>
                  <h3>Phone</h3>
                  <p>
                    <a href="tel:+15084294720">(508) 429-4720</a>
                  </p>
                </div>
                <div>
                  <h3>Follow the shop</h3>
                  <div className="socials">
                    <a
                      className="btn btn-ghost btn-sm"
                      href="https://www.instagram.com/bdrautomotive"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Instagram — @bdrautomotive
                    </a>
                    <a
                      className="btn btn-ghost btn-sm"
                      href="https://www.facebook.com/162656780431464"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Facebook
                    </a>
                  </div>
                </div>
              </div>
              <div className="form-card">
                <h3>Request a Free Estimate</h3>
                <p>
                  Year, make, model — and what&rsquo;s it doing (or not
                  doing)?
                </p>
                <EstimateForm />
              </div>
            </div>
          </div>
        </section>

        <footer className="site-footer">
          <div className="wrap footer-inner">
            <span>
              <b>BDR Automotive</b> · 1605 Washington St, Holliston, MA
              01746 ·{" "}
              <a href="tel:+15084294720">(508) 429-4720</a>
            </span>
            <span className="demo-badge">
              Custom Preview built for BDR Automotive
            </span>
          </div>
        </footer>
      </div>
    </main>
  );
}
