import { mvCards } from '@/data/purpose';

/**
 * Mission & Vision section on a dark navy background.
 */
export default function Purpose() {
  return (
    <section id="purpose">
      <div className="glow" />
      <div className="glow2" />

      <div className="wrap">
        <div className="sec-head reveal" style={{ maxWidth: 640 }}>
          <span className="eyebrow">Mission &amp; Vision</span>
          <h2 style={{ color: '#fff' }}>What drives us forward.</h2>
        </div>

        <div className="mv-grid">
          {mvCards.map((card) => (
            <div className="mv-card reveal" key={card.num}>
              <div className="num">{card.num}</div>
              <span className="eyebrow">{card.eyebrow}</span>
              <h3>{card.heading}</h3>
              <p>{card.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
