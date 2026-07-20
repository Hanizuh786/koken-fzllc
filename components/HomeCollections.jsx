import Link from "next/link";
import { imageForPage } from "../lib/data";
const cards = [
  {
    title: "Tobacco Sticks",
    sub: "10 Rich Flavours",
    href: "/tobacco-sticks",
    img: 31,
    c: "#8d4b18",
  },
  {
    title: "Herbal Sticks",
    sub: "Nicotine-free options available",
    href: "/herbal-sticks",
    img: 32,
    c: "#0d683c",
  },
  {
    title: "Devices",
    sub: "Premium HNB Devices",
    href: "/devices",
    img: 40,
    c: "#153c78",
  },
  {
    title: "Custom Branding",
    sub: "Your Brand, Our Quality",
    href: "/custom-branding",
    img: 35,
    c: "#463063",
  },
];
export default function HomeCollections() {
  return (
    <section className="home-block">
      <div className="shell">
        <h2 className="section-title">Our Collections</h2>
        <div className="collection-grid">
          {cards.map((c) => (
            <Link
              className="collection-card glass"
              href={c.href}
              key={c.title}
              style={{ "--c": c.c }}
            >
              <div>
                <h3>{c.title}</h3>
                <p>{c.sub}</p>
              </div>
              <img src={imageForPage(c.img)} alt={c.title} />
              <span className="arrow">→</span>
            </Link>
          ))}
        </div>
        <div className="benefits glass">
          <div className="benefit">
            <span className="ico">♢</span>
            <div>
              <strong>Premium HNB Products</strong>
                 <span>Tobacco & Herbal Stick collections</span>
            </div>
          </div>
          <div className="benefit">
            <span className="ico">♨</span>
            <div>
             <strong>Advanced HNB Technology</strong>
                 <span>Modern Heat-not-Burn innovation</span>
            </div>
          </div>
          <div className="benefit">
            <span className="ico">✉</span>
            <div>
             <strong>OEM & Private Label</strong>
                <span>Custom branding and packaging solutions</span>
            </div>
          </div>
          <div className="benefit">
            <span className="ico">◎</span>
            <div>
              <strong>Global Distribution</strong>
                 <span>UAE, GCC, Europe, Asia & Africa</span>
            </div>
          </div>
        </div>
        <div className="footer-row glass">
          <div className="footcell">
            <span className="ico">⌖</span>
            <div>
              <strong>Al Hamra Industrial Zone-FZ RAK</strong>
              <span>Ras Al Khaimah, UAE</span>
            </div>
          </div>
          <div className="footcell">
            <span className="ico">☏</span>
            <div>
              <strong>+971 56 505 3048</strong>
              <span>WhatsApp Available</span>
            </div>
          </div>
          <div className="footcell">
            <span className="ico">✉</span>
            <div>
              <strong>sales@koken-inc.cn</strong>
              <span>Email Us</span>
            </div>
          </div>
          <div className="footcell">
            <span className="ico">in</span>
            <div>
              <strong>linkedin.com/company/kokenstick</strong>
              <span>Follow Us</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
