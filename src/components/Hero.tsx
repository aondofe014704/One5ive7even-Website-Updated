import { heroStats } from '@/data/hero';

/**
 * Full-viewport hero section with animated globe, headline,
 * CTA buttons, stats, and scroll hint.
 */
export default function Hero() {
  return (
    <section className="hero" id="home">
      {/* Background grid overlay */}
      <div className="hero-grid" />

      {/* Animated globe system */}
      <div className="globe-wrap" aria-hidden="true">
        <div className="orbit"><div className="node" /></div>
        <div className="orbit o2"><div className="node" /></div>
        <div className="globe" />
        <div className="meridian m1" />
        <div className="meridian m2" />
        <div className="meridian m3" />
        <div className="meridian m4" />
        <div className="globe-core" />
      </div>

      {/* Hero content */}
      <div className="wrap hero-inner">
        <span className="eyebrow">Global Trade · Nigeria to the World</span>

        <h1>
          Connecting Nigerian produce with{' '}
          <em>global markets</em>.
        </h1>

        <p className="sub">
          One5ive7even is an international trading company built on reliable
          sourcing, ethical trade, and lasting partnerships — exporting
          agro-produce from Nigeria and supplying quality merchandise and
          electronics across borders.
        </p>

        <div className="hero-actions">
          <a href="#contact" className="btn btn-gold">
            <span>Partner With Us →</span>
          </a>
          <a href="#services" className="btn btn-ghost">
            <span>Explore Our Services</span>
          </a>
        </div>

        {/* Stats */}
        <div className="hero-stats">
          {heroStats.map((stat) => (
            <div className="s" key={stat.bold}>
              <b>{stat.bold}</b>
              <span>{stat.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="scroll-hint" aria-hidden="true">
        <div className="line" />
        Scroll
      </div>
    </section>
  );
}
