import { whyItems } from '@/data/why';

/**
 * "Why Choose Us" section — 9 reason cards in a 3-column grid.
 */
export default function WhyUs() {
  return (
    <section id="why">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Why Choose Us</span>
          <h2>Built to be the partner you keep.</h2>
          <p>
            Reasons businesses, suppliers, and buyers choose One5ive7even for
            their international trade.
          </p>
        </div>

        <div className="why-grid">
          {whyItems.map((item) => (
            <div className="why reveal" key={item.title}>
              <div className="bullet">✓</div>
              <h4>{item.title}</h4>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
