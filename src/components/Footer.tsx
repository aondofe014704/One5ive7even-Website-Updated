'use client';

import { useEffect, useState } from 'react';
import { footerColumns } from '@/data/footer';

/**
 * Site footer — brand column, three link columns, and copyright bar.
 */
export default function Footer() {
  const [year, setYear] = useState('');

  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);

  return (
    <footer role="contentinfo">
      <div className="wrap">
        <div className="foot-grid">

          {/* Brand column */}
          <div className="foot-brand">
            <a href="#home" className="logo">
              One5<span className="dot" /><b>ive7even</b>
            </a>
            <p>
              A global, general-purpose trading company connecting Nigerian
              agro-produce and quality merchandise with markets around the world.
            </p>
            <p className="taglines" style={{ marginTop: 18 }}>
              &ldquo;Trade without borders. Trust without compromise.&rdquo;
            </p>
          </div>

          {/* Link columns */}
          {footerColumns.map((col) => (
            <div className="foot-col" key={col.heading}>
              <h5>{col.heading}</h5>
              {col.links.map((link) => (
                <a key={link.label} href={link.href}>{link.label}</a>
              ))}
            </div>
          ))}

        </div>

        {/* Bottom bar */}
        <div className="foot-bottom">
          <p>
            © {year} One5ive7even. All rights reserved.
            International Trade · Sourcing · Supply.
          </p>
          <p>Nigeria ⇄ United States ⇄ Global</p>
        </div>
      </div>
    </footer>
  );
}
