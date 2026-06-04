import Image from 'next/image';
import { whyItems } from '@/data/why';

/**
 * "Why Choose Us" section — full-width product banner above
 * the 9 reason cards in a 3-column grid.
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

        {/* Full-width product banner */}
        <div className="why-banner reveal">
          <Image
            src="/assets/clayrubber.jpeg"
            alt="Clay rubber products — One5ive7even quality merchandise"
            fill
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center 40%' }}
          />
          <div className="why-banner-overlay">
            <span>Quality you can see. Reliability you can count on.</span>
          </div>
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
