import { ADVISORS } from "@/lib/advisors";

export default function Advisors() {
  return (
    <section className="section advisors" id="advisors">
      <div className="wrap narrow">
        <p className="eyebrow center">Your advisors</p>
        <h2 className="section-title">
          Advice from people who&apos;ve worked inside Parliament
        </h2>
        <p className="section-sub lead">
          FOREsight advisors are experienced campaigners and former
          staffers. They know how government actually works, and they&apos;ll
          help you figure out who to talk to and what to do next.
        </p>
      </div>
      <div className="wrap">
        <div className="advisor-grid">
          {ADVISORS.map((a) => (
            <article className="advisor-card" key={a.name}>
              <img className="advisor-photo" src={a.photo} alt={a.name} />
              <h3>{a.name}</h3>
              <p className="advisor-role">{a.role}</p>
              <p className="advisor-bio">{a.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
