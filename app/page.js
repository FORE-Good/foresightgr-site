import AnnouncementBar from "@/components/AnnouncementBar";
import Advisors from "@/components/Advisors";
import Header from "@/components/Header";
import Pricing from "@/components/Pricing";
import Newsletter from "@/components/Newsletter";
import {
  APP_SIGNUP_LINK,
  INTRO_CALL_LINK,
  POLICY_LIBRARY_LINK,
} from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <AnnouncementBar />
      <Header />

      <main id="top">
        <section className="hero hero--light">
          <div className="wrap">
            <p className="eyebrow center">
              FOREsight · built by FORE Good, a not-for-profit
            </p>
            <h1>
              Government relations support for{" "}
              <span className="nowrap">for-purpose</span> teams
            </h1>
            <p className="hero-sub">
              Not sure who to talk to, what to ask for or when? We&apos;re here{" "}
              <span className="nowrap">FORE you.</span> FOREsight gives for-purpose organisations the tools,
              templates and advice from experienced campaigners and former
              staffers to engage Parliament themselves, with confidence.
            </p>
            <p className="hero-note">
              We&apos;re not lobbyists. We help you speak for yourself.
            </p>
            <div className="cta-row">
              <a className="btn btn-primary" href="#pricing">
                See three ways to work with us
              </a>
              <a
                className="btn btn-outline"
                href={INTRO_CALL_LINK}
                target="_blank"
                rel="noopener"
              >
                Book a free intro call
              </a>
            </div>
          </div>
        </section>

        <section className="proof-band" aria-label="FORE Good track record">
          <div className="wrap proof-band-inner">
            <div className="proof-left">
              <p className="proof-caption">
                FORE Good helps organisations get their ideas in front of government. Here&apos;s our track record so far.
              </p>
              <div className="proof-stats">
                <div className="proof-stat">
                  <span className="proof-num">110+</span>
                  <span className="proof-label">MP meetings in 2026</span>
                </div>
                <div className="proof-stat">
                  <span className="proof-num">1,254+</span>
                  <span className="proof-label">Organisations engaged</span>
                </div>
              </div>
            </div>
            <div className="proof-logos">
              <p className="trusted-label">Trusted by</p>
              <div className="trusted-logos">
                <img src="/assets/trusted-1.png" alt="Capyble" />
                <img src="/assets/trusted-2.png" alt="Physical Disability Australia" />
                <img src="/assets/trusted-3.png" alt="Ecomind" />
                <img src="/assets/trusted-4.png" alt="Climate Writers" />
              </div>
            </div>
          </div>
        </section>

        <section className="section section-band problem rip" id="why">
          <div className="wrap narrow">
            <p className="eyebrow center">Why it matters</p>
            <h2>
              Miss a window and it can cost you funding, influence or a seat at
              the table.
            </h2>
            <p className="lead">
              Funding rounds close. Consultations open and shut. Policy shifts
              without warning. That&apos;s a lot to keep an eye on when
              you&apos;re also running everything else.
            </p>
          </div>
        </section>

        <section className="section track-record rip rip-flip" id="story">
          <div className="wrap">
            <p className="eyebrow center eyebrow-light">Our story</p>
            <h2>You shouldn&apos;t have to figure this out alone</h2>
            <div className="story">
              <p className="track-copy">
                FORE Good started in mid 2024 to help make reform faster and
                fairer. Since then, we&apos;ve sat down with hundreds of
                experts and organisations to amplify the hard work already done
                to identify solutions, through our{" "}
                <a
                  href={POLICY_LIBRARY_LINK}
                  target="_blank"
                  rel="noopener"
                >
                  policy library of one-page briefs
                </a>
                . Those briefs have made a real difference and contributed to
                real-world reform. We&apos;ve also built real relationships with
                MPs and staffers across the country.
              </p>
              <p className="track-copy">
                Through all of it, one thing hasn&apos;t changed: we&apos;re
                not lobbyists, and we don&apos;t want to be. We&apos;d much
                rather help organisations speak to government themselves, in
                their own voice. But as we kept listening, we found that a lot
                of groups needed more than briefs. They wanted advice and
                support too. The catch is that government relations support can
                cost $4k to $20k a month, which puts it out of reach for a lot
                of amazing for-purpose organisations.
              </p>
              <p className="track-copy">
                So we figured out how to put that support within reach, with
                prices that fit the size of each organisation.
                That&apos;s how FOREsight was created.
              </p>
            </div>
            <img
              className="track-photo"
              src="/assets/testimonial-photo.jpg"
              alt="FORE Good team on the steps of Victorian Parliament"
            />
          </div>
        </section>

        <section className="section features" id="what-you-get">
          <div className="wrap">
            <p className="eyebrow center">What you get</p>
            <h2 className="section-title">
              Everything you need to find your way around Parliament
            </h2>
            <p className="section-sub lead">
              Small teams, big impact. We help you spot what matters and work
              out what to do next.
            </p>

            <div className="feature-grid">
              <article className="feature-card feature-card--cutout">
                <div className="feature-visual">
                  <img
                    src="/assets/parliament-frame.svg?v=smooth"
                    alt="Collage of an eye seen through a magnifying glass"
                  />
                </div>
                <div className="feature-copy">
                  <h3>Radar</h3>
                  <p>
                    Your early-warning system. Personalised updates so you never miss another opportunity.
                  </p>
                  <ul className="feature-detail">
                    <li>Find funding opportunities</li>
                    <li>Keep track of Parliament sittings and consultations</li>
                    <li>Know who&apos;s who in Parliament</li>
                  </ul>
                </div>
              </article>
              <article className="feature-card feature-card--cutout">
                <div className="feature-visual">
                  <img
                    src="/assets/library-frame.svg?v=illustration"
                    alt="Typewriter plugged into a glowing lightbulb"
                  />
                </div>
                <div className="feature-copy">
                  <h3>Library</h3>
                  <p>
                    Templates and tools, so you&apos;re never starting from a
                    blank page.
                  </p>
                  <ul className="feature-detail">
                    <li>Prepare for ministerial briefings</li>
                    <li>Write budget asks</li>
                    <li>Find contacts</li>
                  </ul>
                </div>
              </article>
              <article className="feature-card feature-card--cutout">
                <div className="feature-visual">
                  <img src="/assets/advisory-frame.svg?v=smooth" alt="Advisory call" />
                </div>
                <div className="feature-copy">
                  <h3>Advisory</h3>
                  <p>
                    Real advice from people who&apos;ve worked inside Parliament.
                    We help you build a plan and feel confident carrying it out.
                  </p>
                  <ul className="feature-detail">
                    <li>2 &times; 30-min advisory sessions a month</li>
                    <li>Walkthroughs and learning</li>
                    <li>Personalised support</li>
                  </ul>
                </div>
              </article>
            </div>

          </div>
        </section>

        <section className="section stays-with-you">
          <div className="wrap narrow">
            <h2 className="section-title">What stays in your hands</h2>
            <p className="stays-lead">
              We&apos;re not lobbyists, and we don&apos;t want to be. We help
              you speak to government yourself. Here&apos;s what that means:
            </p>
            <ul className="inclusions-list">
              <li className="stays-with">
                You do the talking, in your own voice. We help you do it well.
              </li>
              <li className="stays-with">
                The work between sessions is yours. We&apos;ll guide you, but
                the research and writing stay with your team.
              </li>
              <li className="stays-with">
                Strategy happens in our calls, not in a never-ending email
                thread.
              </li>
              <li className="stays-with">
                You keep your own systems. We won&apos;t move your data unless
                we&apos;ve agreed it together first.
              </li>
              <li className="stays-with">
                We build the product with you in mind and we do listen, but we
                can&apos;t build custom features on demand.
              </li>
            </ul>
            <div className="cta-row features-cta">
              <a
                className="btn btn-accent"
                href={APP_SIGNUP_LINK}
                target="_blank"
                rel="noopener"
              >
                Get started
              </a>
            </div>
          </div>
        </section>

        <section className="section testimonial-trusted rip">
          <div className="wrap">
            <div className="testimonial-trusted-grid testimonial-trusted-grid--solo">
              <div className="testimonial">
                <blockquote>
                  &quot;FOREsight has been invaluable to help us figure out who
                  to talk to at different levels of government and what tenders
                  and grants to stay across. It&apos;s really helped us to
                  demystify the process and the team has been wonderful in
                  helping us to understand different templates and processes
                  that best suit a small team like ours.&quot;
                </blockquote>
                <p className="testimonial-attr">
                  - Cameron Cliff, Founder of the social enterprise
                  Capyble
                </p>
              </div>
            </div>
          </div>
        </section>

        <Advisors />

        <Pricing />

        <section className="section faq" id="faq">
          <div className="wrap narrow">
            <h2 className="section-title center">FAQ</h2>

            <div className="faq-list">
              <details className="faq-item" open>
                <summary>
                  Do I need government relations experience to use it?
                </summary>
                <p>
                  No! Most of the organisations we work with have never had
                  someone looking after this before. Our templates and
                  Radar are made to be used without any experience.
                  The advisory calls are there to help you turn what you&apos;re
                  seeing into action.
                </p>
              </details>
              <details className="faq-item">
                <summary>Who are your experts?</summary>
                <p>
                  Our experts are experienced campaigners and former
                  staffers who work with FORE Good. They bring the judgement
                  behind our advisory calls. They know how government actually
                  works, and they&apos;ll help you figure out who to talk to and
                  what to do next.
                </p>
              </details>
              <details className="faq-item">
                <summary>
                  We don&apos;t need government relations help every month, is
                  this still worth it?
                </summary>
                <p>
                  Yes! The moments that matter rarely announce themselves. A
                  minister&apos;s diary fills up months ahead. A funding round
                  closes while you&apos;re still deciding. A consultation opens
                  and shuts in weeks. By the time it&apos;s obvious, the
                  window&apos;s usually gone. The relationships and positioning
                  that get you through those moments take time to build, and you
                  can&apos;t put them together the week you need them. FOREsight
                  does that work in the quiet months, so when something opens,
                  you&apos;re already in the room instead of starting from zero.
                </p>
              </details>
              <details className="faq-item">
                <summary>Is FOREsight a lobbying agency?</summary>
                <p>
                  No. We don&apos;t lobby for you or take positions on your
                  behalf. We give you the tools, the structure and expert backup,
                  so you can speak to government yourself, in your own voice.
                </p>
              </details>
              <details className="faq-item">
                <summary>
                  How do I make the case to my board or leadership team?
                </summary>
                <p>
                  Those decisions get made whether or not anyone&apos;s watching
                  for them, so you&apos;re already carrying that risk. Try framing
                  it for your board as closing a gap, not adding a cost. FOREsight
                  costs far less than one missed grant round or one badly timed
                  policy shift, and it&apos;s priced to your size, not a flat rate
                  built for an organisation ten times bigger. Ask us on your intro
                  call and we&apos;ll help you shape it into something your board
                  will respond to.
                </p>
              </details>
              <details className="faq-item">
                <summary>
                  Is FOREsight part of FORE Good? Are you a not-for-profit?
                </summary>
                <p>
                  Yes. FORE Good is a not-for-profit that started in mid 2024 to
                  help make reform faster and fairer, mainly through our{" "}
                  <a
                    href={POLICY_LIBRARY_LINK}
                    target="_blank"
                    rel="noopener"
                  >
                    policy library of one-page briefs
                  </a>
                  . FOREsight is built by FORE Good. That matters: it
                  means this comes from inside the sector, not from a
                  commercial vendor guessing what organisations like yours
                  need. It&apos;s built on FORE Good&apos;s own track record
                  (110+ MP meetings and counting in 2026), not on theory. You
                  can find out more at{" "}
                  <a
                    href="https://www.foregood.org.au"
                    target="_blank"
                    rel="noopener"
                  >
                    FOREgood.org.au
                  </a>
                  .
                </p>
              </details>
              <details className="faq-item">
                <summary>Can&apos;t AI do this? Why do I need you?</summary>
                <p>
                  AI can summarise a policy update in seconds and draft you a
                  template. If that&apos;s all you need, great! But what about
                  knowing whether it&apos;s relevant to your organisation, whether
                  it&apos;s accurate, or what to do with it once you&apos;ve read
                  it? That comes down to trust and judgement. Everything on
                  FOREsight is checked by our team before it reaches you.
                  We&apos;ve used our templates ourselves and we&apos;ll keep
                  improving them. And on the advisory calls you get real judgement
                  from someone who&apos;s done this work. When the relationships
                  you&apos;re managing took years to build, is a generic AI
                  summary really where you want to take the risk?
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="footer-cta rip rip-flip">
          <div className="wrap narrow">
            <h2>Want to see what FOREsight could do FORE you?</h2>
            <div className="cta-row">
              <a
                className="btn btn-accent"
                href={INTRO_CALL_LINK}
                target="_blank"
                rel="noopener"
              >
                Book a free intro call
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer rip">
        <div className="wrap footer-grid">
          <Newsletter />
          <div className="footer-brand">
            <img
              className="footer-logo"
              src="/assets/logo-horizontal.jpg"
              alt="FOREsight by FORE Good"
            />
            <div className="footer-links">
              <a
                href="https://www.foregood.org.au"
                target="_blank"
                rel="noopener"
              >
                www.FOREgood.org.au
              </a>
              <a href="mailto:hello@foregood.org.au">hello@foregood.org.au</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
