import Link from "next/link";
import { imageForPage } from "../lib/data";
export default function Hero() {
  return (
    <section className="hero">
      <div className="shell hero-grid">
        <div>
          <p className="eyebrow">Premium heat not burn experience</p>
          <h1>
            Elevate Your
            <br />
            Senses
          </h1>
          <p className="lead">
            KOKEN brings innovation, quality and style together with FIVE SENSES
            tobacco sticks, herbal sticks, device enquiries and custom branding
            solutions.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-icon">♢</div>
              <span>Premium Quality</span>
            </div>
            <div className="stat">
              <div className="stat-icon">♕</div>
              <span>FIVE SENSES Range</span>
            </div>
            <div className="stat">
              <div className="stat-icon">▣</div>
              <span>Custom Branding</span>
            </div>
            <div className="stat">
              <div className="stat-icon">◎</div>
              <span>Hnb Production License Holder</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Link className="btn primary" href="/tobacco-sticks">
              Explore Flavours
            </Link>
            <Link className="btn" href="/contact#quote">
              Request Quote →
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="smoke" />
          <div className="spark" />
          <div className="pdf-hero-card">
            <img
  src={imageForPage(30)}
  alt="KOKEN FIVE SENSES premium Heat not Burn product collection"
  style={{
    width: "100%",
    maxWidth: "980px",
    height: "auto",
    objectFit: "contain",
    background: "transparent",
    display: "block",
    position: "relative",
    zIndex: 10,
    filter:
      "drop-shadow(0 0 35px rgba(255, 200, 120, 0.22)) drop-shadow(0 35px 90px rgba(0, 0, 0, 0.75))"
  }}
/>
          </div>
        </div>
      </div>
    </section>
  );
}
