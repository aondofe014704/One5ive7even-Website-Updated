import { tradeCategories, productsDisclaimer } from '@/data/products';

/**
 * Products / Trade Categories section on a dark navy-deep background.
 */
export default function Products() {
  return (
    <section id="products">
      <div className="grain" />

      <div className="wrap">
        <div className="sec-head reveal" style={{ maxWidth: 640 }}>
          <span className="eyebrow" style={{ color: 'var(--gold-bright)' }}>
            Products &amp; Trade Categories
          </span>
          <h2 style={{ color: '#fff' }}>What we move.</h2>
          <p style={{ color: 'rgba(255,255,255,.7)' }}>
            A flexible portfolio across agriculture, food, electronics, and
            general merchandise.
          </p>
        </div>

        <div className="cat-grid">
          {tradeCategories.map((cat) => (
            <div className="cat reveal" key={cat.k}>
              <span className="k">{cat.k}</span>
              <h4>{cat.title}</h4>
              <p>{cat.body}</p>
            </div>
          ))}
        </div>

        <p className="disclaimer reveal">{productsDisclaimer}</p>
      </div>
    </section>
  );
}
