import { objectives } from '@/data/purpose';

/**
 * Core Objectives section — 8 cards in a 4-column grid.
 */
export default function Objectives() {
  return (
    <section id="objectives">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Core Objectives</span>
          <h2>Clear goals. Measurable trust.</h2>
          <p>
            The commitments that define how we build value for every partner
            across the trade chain.
          </p>
        </div>

        <div className="obj-grid">
          {objectives.map((obj) => (
            <div className="obj reveal" key={obj.n}>
              <div className="n">{obj.n}</div>
              <h4>{obj.title}</h4>
              <p>{obj.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
