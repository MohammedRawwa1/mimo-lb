import Link from "next/link";
import { BrandMark } from "./brand-mark";
import { siteContent } from "@/content/site-content";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <BrandMark />
          <p className="footer-description">
            Clarity has movement. Premium positioning and motion-led digital
            experiences for people with valuable expertise.
          </p>
        </div>

        <div className="footer-links">
          <span className="eyebrow">Explore</span>
          <Link href="/#method">Method</Link>
          <Link href="/#offers">Offers</Link>
          <Link href="/about">About</Link>
          <Link href="/apply">Apply</Link>
        </div>

        <div className="footer-links">
          <span className="eyebrow">Legal</span>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/disclaimer">Disclaimer</Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>{siteContent.brand.copyright}</span>
        <span>Based in Lebanon</span>
      </div>
    </footer>
  );
}
