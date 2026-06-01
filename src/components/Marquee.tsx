import { marqueeItems } from '@/data/hero';

/**
 * Infinite-scroll ticker strip between the Hero and About sections.
 */
export default function Marquee() {
  // Duplicate the items so the CSS animation loops seamlessly
  const track = [...marqueeItems, ...marqueeItems];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {/* Two identical spans so translateX(-50%) creates a seamless loop */}
        <span>
          {marqueeItems.map((item) => (
            <b key={item}>{item}</b>
          ))}
        </span>
        <span>
          {marqueeItems.map((item) => (
            <b key={`${item}-2`}>{item}</b>
          ))}
        </span>
      </div>
    </div>
  );
}
