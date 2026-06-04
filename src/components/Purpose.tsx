import Image from 'next/image';
import { mvCards } from '@/data/purpose';

// One product image per card — adds warmth to the dark navy section
const cardImages = [
  { src: '/assets/decortray.jpeg', alt: 'Decorative clay tray — quality trade product' },
  { src: '/assets/twocray.jpeg',   alt: 'Two clay product units — reliable supply' },
];

/**
 * Mission & Vision section on a dark navy background,
 * each card now features a product photo above the text.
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
          {mvCards.map((card, i) => (
            <div className="mv-card reveal" key={card.num}>

              {/* Product photo at the top of each card */}
              <div className="mv-card-img">
                <Image
                  src={cardImages[i].src}
                  alt={cardImages[i].alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>

              <div className="mv-card-body">
                <div className="num">{card.num}</div>
                <span className="eyebrow">{card.eyebrow}</span>
                <h3>{card.heading}</h3>
                <p>{card.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
