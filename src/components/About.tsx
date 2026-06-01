import { pillars } from '@/data/about';

/**
 * About section — company description, value pillars,
 * and the animated SVG trade-flow visual.
 */
export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="about-grid">

          {/* Left: copy + pillars */}
          <div className="about-copy reveal">
            <span className="eyebrow">About One5ive7even</span>
            <h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', color: 'var(--navy)', marginTop: 14 }}>
              A bridge between Nigeria and the world.
            </h2>
            <p>
              One5ive7even is a global, general-purpose trading company connecting
              suppliers, buyers, and markets across borders. We move quality Nigerian
              agro-produce into international markets — particularly the United States —
              while bringing high-demand electronics and consumer goods into Nigeria and
              other growing economies.
            </p>
            <p>
              We operate as a <strong>flexible, reliable, and growth-focused</strong>{' '}
              partner that understands every link in the trade chain: sourcing, logistics,
              quality assurance, and customer trust. Whether you are a farmer, manufacturer,
              distributor, or international buyer, we help build dependable channels that
              let your business reach further.
            </p>
            <p>
              Our work is grounded in{' '}
              <strong>
                integrity, reliability, quality, global access, and long-term partnership
              </strong>{' '}
              — the values that turn trade opportunities into durable business relationships.
            </p>

            {/* Value pillars */}
            <div className="pillars">
              {pillars.map((p) => (
                <div className="pillar" key={p.title}>
                  <div className="ic">◆</div>
                  <h4>{p.title}</h4>
                  <span>{p.description}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: visual card with SVG trade-flow */}
          <div className="about-visual reveal">
            <div className="ring r1" />
            <div className="ring r2" />

            <svg
              className="flow-svg"
              viewBox="0 0 320 400"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              {/* Trade path */}
              <path
                d="M70,110 C150,150 175,225 248,262"
                fill="none"
                stroke="rgba(201,162,39,.55)"
                strokeWidth="1.5"
                className="dash"
              />
              {/* Nigeria node */}
              <circle cx="70" cy="110" r="7" fill="#2a9e6b" />
              <circle cx="70" cy="110" r="14" fill="none" stroke="rgba(42,158,107,.5)" strokeWidth="1" />
              <text x="88" y="108" className="flow-pt" fill="#fff">Nigeria</text>
              <text x="88" y="123" className="flow-pt" fill="rgba(255,255,255,.55)" style={{ fontSize: 9 }}>
                Source &amp; origin
              </text>
              {/* Mid hub */}
              <circle cx="160" cy="200" r="5" fill="#e6c14b" />
              <text x="174" y="204" className="flow-pt" fill="rgba(230,193,75,.9)" style={{ fontSize: 10 }}>
                Trade hub
              </text>
              {/* Global node */}
              <circle cx="248" cy="262" r="7" fill="#e6c14b" />
              <circle cx="248" cy="262" r="14" fill="none" stroke="rgba(201,162,39,.5)" strokeWidth="1" />
              <text x="232" y="250" className="flow-pt" fill="#fff" textAnchor="end">Global markets</text>
              <text x="232" y="264" className="flow-pt" fill="rgba(255,255,255,.55)" textAnchor="end" style={{ fontSize: 9 }}>
                Buyers &amp; destinations
              </text>
            </svg>

            <span className="badge">Nigeria ⇄ Global Markets</span>
            <div className="vtext">
              <b>Trade without borders.</b>
              <span>Sourcing, logistics, and market access under one trusted name.</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
