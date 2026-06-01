import { services } from '@/data/services';

/**
 * Services section — 6 service cards in a 2-column grid.
 */
export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Our Services</span>
          <h2>End-to-end trade, one partner.</h2>
          <p>
            From farm and factory to final market — we support the connections,
            sourcing discussions, documentation planning, and movement of goods.
          </p>
        </div>

        <div className="svc-grid">
          {services.map((svc) => (
            <div className="svc reveal" key={svc.tag}>
              <div className="tag">{svc.tag}</div>
              <h3>{svc.title}</h3>
              <p>{svc.body}</p>
              <span className="chip">{svc.chip}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
