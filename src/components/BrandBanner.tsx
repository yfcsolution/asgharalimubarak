import Image from "next/image";
import { Playfair_Display } from "next/font/google";

import { SITE_NAME, SITE_SLOGAN } from "@/lib/site";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

/** AAM News Digital 2027 homepage banner. Copy is live text, not baked into an image. */
export function BrandBanner() {
  return (
    <section className={`brand-banner ${playfair.className}`} aria-label="AAM News Digital">
      <div className="brand-banner-inner">
        <Image
          src="/images/banner/quaid-150-seal.webp"
          alt="150th birth anniversary of Quaid-i-Azam Mohammad Ali Jinnah, 1876–2026"
          width={232}
          height={232}
          className="brand-banner-seal brand-banner-seal--quaid"
          sizes="150px"
        />
        <div className="brand-banner-copy">
          <p className="brand-banner-title">
            AAM <span>News</span> Digital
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
        <Image
          src="/images/banner/aam-news-digital-seal.webp"
          alt="AAM News Digital seal with gold relief portrait of Asghar Ali Mubarak, 2027"
          width={560}
          height={560}
          className="brand-banner-seal brand-banner-seal--aam"
          sizes="(max-width: 767px) 110px, 190px"
          preload
        />
      </div>
    </section>
  );
}
