import {
  about,
  cases,
  cta,
  final,
  hero,
  links,
  name,
  nav,
  pains,
  process,
  reviews,
  services,
} from "@/content";

function TelegramButton({ label = cta, variant = "blue" }: { label?: string; variant?: "blue" | "light" }) {
  return (
    <a className={`btn btn-${variant}`} href={links.telegram} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  );
}

export default function Home() {
  return (
    <>
      <header className="top">
        <div className="wrap top-in">
          <a className="brand" href="#start">
            {name}
          </a>
          <nav className="menu" aria-label="Разделы">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <a className="btn btn-blue btn-small" href={links.telegram} target="_blank" rel="noopener noreferrer">
            Telegram
          </a>
        </div>
      </header>

      <main id="start">
        <section className="hero band band-soft">
          <div className="wrap hero-in">
            <div className="hero-text">
              <h1>{hero.title}</h1>
              <p className="lead">{hero.text}</p>
              <TelegramButton />
              <dl className="facts">
                {hero.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.value}</dt>
                    <dd>{f.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="portrait">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/photo.jpg" alt={hero.photoAlt} width={600} height={600} />
            </div>
          </div>
        </section>

        <section className="band" aria-labelledby="pains-title">
          <div className="wrap split">
            <div>
              <h2 id="pains-title">{pains.title}</h2>
              <p className="muted">{pains.text}</p>
            </div>
            <ul className="pains">
              {pains.items.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="services" className="band band-soft" aria-labelledby="services-title">
          <div className="wrap">
            <h2 id="services-title">{services.title}</h2>
            <div className="services">
              {services.items.map((s) => (
                <article key={s.title} className="service">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <p className="result">
                    <span>Результат</span>
                    {s.result}
                  </p>
                </article>
              ))}
            </div>
            <div className="services-foot">
              <p>{services.note}</p>
              <TelegramButton label={services.button} />
            </div>
          </div>
        </section>

        <section id="process" className="band" aria-labelledby="process-title">
          <div className="wrap">
            <h2 id="process-title">{process.title}</h2>
            <ol className="steps">
              {process.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="step-num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="cases" className="band band-soft" aria-labelledby="cases-title">
          <div className="wrap">
            <h2 id="cases-title">{cases.title}</h2>
            <div className="cases">
              {cases.items.map((c) => (
                <article key={c.company} className="case">
                  <header className="case-head">
                    <p className="case-company">{c.company}</p>
                    <h3>{c.title}</h3>
                  </header>
                  <dl className="case-body">
                    <div>
                      <dt>Задача</dt>
                      <dd>{c.task}</dd>
                    </div>
                    <div>
                      <dt>Что сделала</dt>
                      <dd>
                        <ul className="ticks">
                          {c.done.map((d) => (
                            <li key={d}>{d}</li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                    <div className="case-result">
                      <dt>Итог</dt>
                      <dd>
                        <ul className="ticks">
                          {c.result.map((d) => (
                            <li key={d}>{d}</li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band" aria-labelledby="reviews-title">
          <div className="wrap">
            <h2 id="reviews-title">{reviews.title}</h2>
            <div className="reviews">
              {reviews.items.map((r) => (
                <figure key={r.org} className="review">
                  <blockquote>{r.quote}</blockquote>
                  <figcaption>
                    {r.author}
                    <span>{r.org}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="band band-soft" aria-labelledby="about-title">
          <div className="wrap split">
            <div>
              <h2 id="about-title">{about.title}</h2>
              {about.paragraphs.map((p) => (
                <p key={p} className="about-p">
                  {p}
                </p>
              ))}
            </div>
            <div className="about-list">
              <h3>{about.listTitle}</h3>
              <ul>
                {about.list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="band band-dark final" aria-labelledby="final-title">
          <div className="wrap final-in">
            <h2 id="final-title">{final.title}</h2>
            <p>{final.text}</p>
            <div className="final-actions">
              <TelegramButton variant="light" />
              <a className="link-light" href={links.linkedin} target="_blank" rel="noopener noreferrer">
                {final.linkedin}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <span>{name}</span>
          <a href={links.telegram} target="_blank" rel="noopener noreferrer">
            Telegram {links.telegramHandle}
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <span>2026</span>
        </div>
      </footer>
    </>
  );
}
