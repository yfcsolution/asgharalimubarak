import Image from "next/image";
import { Montserrat, Playfair_Display } from "next/font/google";
import type { ReactNode } from "react";

import { SITE_NAME, SITE_SLOGAN } from "@/lib/site";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: "900",
  style: "italic",
  display: "swap",
});

/** Reverse of the Quaid coin: the flag of Pakistan with a moving fabric ripple. */
function FlagFace({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 200 200" className="brand-coin-flag" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={`${id}-disc`}>
          <circle cx="100" cy="100" r="93" />
        </clipPath>
        <linearGradient id={`${id}-ripple`} x1="0" x2="100" y1="0" y2="18" gradientUnits="userSpaceOnUse" spreadMethod="repeat">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="0.3" stopColor="#000" stopOpacity="0.26" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0.2" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="99" fill="#c9973f" />
      <circle cx="100" cy="100" r="95" fill="#f3d58d" />
      <g clipPath={`url(#${id}-disc)`}>
        <rect width="200" height="200" fill="#01411c" />
        <rect width="54" height="200" fill="#fff" />
        <circle cx="121" cy="103" r="43" fill="#fff" />
        <circle cx="133" cy="92" r="39" fill="#01411c" />
        <polygon
          points="0,-17 4,-5.5 16.2,-5.3 6.5,2.1 10,13.8 0,6.8 -10,13.8 -6.5,2.1 -16.2,-5.3 -4,-5.5"
          transform="translate(145 79) rotate(18)"
          fill="#fff"
        />
        <rect className="brand-coin-ripple" x="-100" width="400" height="200" fill={`url(#${id}-ripple)`} />
      </g>
    </svg>
  );
}

/** Reverse of the AAM coin: name and slogan. Decorative; the same words are live text in the banner. */
function NameFace() {
  return (
    <svg viewBox="0 0 200 200" className="brand-coin-flag" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="name-disc" cx="0.5" cy="0.38" r="0.65">
          <stop offset="0" stopColor="#8c1530" />
          <stop offset="1" stopColor="#43030f" />
        </radialGradient>
        <linearGradient id="name-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdeebd" />
          <stop offset="1" stopColor="#d9a441" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="99" fill="#c9973f" />
      <circle cx="100" cy="100" r="95" fill="#f3d58d" />
      <circle cx="100" cy="100" r="92" fill="url(#name-disc)" />
      <g textAnchor="middle" fill="url(#name-gold)" fontWeight="700">
        <text x="100" y="62" fontSize="28" textLength="136" lengthAdjust="spacingAndGlyphs">
          AAM NEWS
        </text>
        <text x="100" y="88" fontSize="23" textLength="112">
          DIGITAL
        </text>
      </g>
      <path d="M45 99H92M108 99H155" stroke="#c9973f" strokeWidth="1.2" />
      <path d="M100 94l5 5-5 5-5-5z" fill="#f3d58d" />
      <g textAnchor="middle" fill="#fff" fontWeight="600" fontStyle="italic" fontSize="16">
        <text x="100" y="119">“New Generation’s</text>
        <text x="100" y="137">News Leader”</text>
      </g>
      <g textAnchor="middle" fill="url(#name-gold)" fontWeight="700" fontSize="12.5">
        <text x="100" y="158">40 Years of Excellence</text>
        <text x="100" y="173">in Journalism</text>
      </g>
    </svg>
  );
}

/** Two-sided coin that turns in 3D. Motion is CSS-only and stops for prefers-reduced-motion. */
function Coin({ className, back, children }: { className: string; back: ReactNode; children: ReactNode }) {
  return (
    <div className={`brand-coin ${className}`}>
      <div className="brand-coin-inner">
        <div className="brand-coin-face">{children}</div>
        <div className="brand-coin-face brand-coin-face--back">{back}</div>
      </div>
    </div>
  );
}

/** AAM News Digital 2027 homepage banner. Copy is live text, not baked into an image. */
export function BrandBanner() {
  return (
    <section className={`brand-banner ${playfair.className}`} aria-label="AAM News Digital">
      <div className="brand-banner-inner">
        <Coin className="brand-coin--quaid" back={<FlagFace id="flag-quaid" />}>
          <Image
            src="/images/banner/quaid-150-seal.webp"
            alt="150th birth anniversary of Quaid-i-Azam Mohammad Ali Jinnah, 1876–2026"
            width={232}
            height={232}
            className="brand-coin-image"
            sizes="150px"
          />
        </Coin>
        <div className="brand-banner-copy">
          <p className="brand-banner-title">
            AAM <span className={montserrat.className}>NEWS</span> DIGITAL
          </p>
          <p className="brand-banner-name">{SITE_NAME}</p>
          <p className="brand-banner-slogan">
            <strong>2027</strong>, {SITE_SLOGAN.replace("'", "’")}
          </p>
          <p className="brand-banner-promise">
            40 years of Responsible, Credible, Truth and Accurate Journalism{" "}
            <em>without fear or favor</em>
          </p>
        </div>
        <Coin className="brand-coin--aam" back={<NameFace />}>
          <Image
            src="/images/banner/aam-news-digital-seal.webp"
            alt="AAM News Digital seal with gold relief portrait of Asghar Ali Mubarak, 2027"
            width={560}
            height={560}
            className="brand-coin-image"
            sizes="(max-width: 767px) 110px, 190px"
            preload
          />
        </Coin>
      </div>
    </section>
  );
}
