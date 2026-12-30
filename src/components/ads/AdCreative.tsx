import type { AdCreativeId } from "@/data/ads";

/** Original pizza illustration with one slice lifted out. */
function Pizza() {
  const toppings = [
    [100, 42], [66, 62], [58, 104], [82, 142], [122, 146], [150, 116], [104, 98], [84, 84],
  ];
  return (
    <svg viewBox="0 0 200 200" className="adc-pizza" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="adc-cheese">
          <stop offset="0" stopColor="#ffd873" />
          <stop offset="1" stopColor="#f3a52f" />
        </radialGradient>
        <mask id="adc-pizza-cut">
          <rect width="200" height="200" fill="#fff" />
          <path d="M100 100L118 0H200V62Z" fill="#000" />
        </mask>
        <clipPath id="adc-pizza-slice">
          <path d="M100 100L118 0H200V62Z" />
        </clipPath>
        <g id="adc-pizza-base">
          <circle cx="100" cy="100" r="92" fill="#a9581b" />
          <circle cx="100" cy="100" r="87" fill="#d98a35" />
          <circle cx="100" cy="100" r="76" fill="#c8371f" />
          <circle cx="100" cy="100" r="73" fill="url(#adc-cheese)" />
          {toppings.map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r="11" fill="#9f1f16" />
              <circle cx={x - 2} cy={y - 2} r="8.5" fill="#c93a29" />
            </g>
          ))}
          <circle cx="137" cy="63" r="11" fill="#9f1f16" />
          <circle cx="135" cy="61" r="8.5" fill="#c93a29" />
          <g fill="#3f8f3a">
            <ellipse cx="78" cy="46" rx="7" ry="3.4" transform="rotate(-30 78 46)" />
            <ellipse cx="46" cy="84" rx="7" ry="3.4" transform="rotate(40 46 84)" />
            <ellipse cx="102" cy="124" rx="7" ry="3.4" transform="rotate(15 102 124)" />
            <ellipse cx="136" cy="136" rx="7" ry="3.4" transform="rotate(-50 136 136)" />
            <ellipse cx="128" cy="84" rx="6" ry="3" transform="rotate(20 128 84)" />
          </g>
        </g>
      </defs>
      <use href="#adc-pizza-base" mask="url(#adc-pizza-cut)" />
      <g className="adc-pizza-slice">
        <use href="#adc-pizza-base" clipPath="url(#adc-pizza-slice)" />
      </g>
    </svg>
  );
}

function YfcCreative() {
  return (
    <span className="adc adc--yfc">
      <span className="adc-brand">
        <b>YFC</b> Solution
      </span>
      <span className="adc-copy">
        <span className="adc-headline">We build the systems that run your business.</span>
        <span className="adc-tags">
          <span>Websites</span>
          <span>CRM</span>
          <span>Software</span>
          <span>Marketing</span>
        </span>
      </span>
      <span className="adc-cta">Book a free consultation</span>
    </span>
  );
}

function SliceCreative() {
  return (
    <span className="adc adc--slice">
      <Pizza />
      <span className="adc-brand">Slice ’n’ Story</span>
      <span className="adc-copy">
        <span className="adc-headline">Every slice has a story!</span>
        <span className="adc-place">Ramzan Market, Main Jinnah Rd, Bani Gala</span>
      </span>
      <span className="adc-cta">Get directions</span>
    </span>
  );
}

/** Live HTML/SVG ads: sharp at any size and laid out by the shape of the slot. */
export function AdCreative({ creative }: { creative: AdCreativeId }) {
  return creative === "yfc" ? <YfcCreative /> : <SliceCreative />;
}
