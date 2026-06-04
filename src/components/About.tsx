import Image from 'next/image';
import { pillars } from '@/data/about';

/**
 * About section — write-up + value pillars on the left,
 * fullcup.jpeg product photo on the right.
 */
export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="about-grid">

          {/* ── Left: copy + pillars ── */}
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

          {/* ── Right: fullcup product image ── */}
          <div className="about-photo-stack reveal">

            {/* Main image */}
            <div className="about-photo-main">
              <Image
                src="/assets/fullcup.jpeg"
                alt="Full clay cup — One5ive7even premium trade product"
                fill
                sizes="(max-width: 900px) 100vw, 45vw"
                style={{ objectFit: 'cover', objectPosition: 'center' }}
                priority
              />
              {/* Badge overlay */}
              <span className="badge">Nigeria ⇄ Global Markets</span>

              {/* Bottom gradient caption overlay on the image */}
              <div className="about-img-overlay">
                <b>Trade without borders.</b>
                <span>Sourcing, logistics &amp; market access — one trusted name.</span>
              </div>
            </div>

            {/* Floating stat card */}
            <div className="about-stat-card">
              <div className="about-stat-row">
                <div className="about-stat">
                  <b>Export</b>
                  <span>Nigerian produce to global markets</span>
                </div>
                <div className="about-stat">
                  <b>Import</b>
                  <span>Quality goods into Nigeria</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
