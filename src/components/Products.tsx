import Image from 'next/image';
import { tradeCategories, productsDisclaimer } from '@/data/products';

/**
 * Products / Trade Categories section on a dark navy-deep background.
 * Cards with images show a product photo above the category text.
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

              {/* Product image — only on categories that have one */}
              {cat.image && (
                <div className="cat-img-wrap">
                  <Image
                    src={cat.image}
                    alt={cat.imageAlt ?? cat.title}
                    fill
                    sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
              )}

              <div className="cat-body">
                <span className="k">{cat.k}</span>
                <h4>{cat.title}</h4>
                <p>{cat.body}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="disclaimer reveal">{productsDisclaimer}</p>
      </div>
    </section>
  );
}
