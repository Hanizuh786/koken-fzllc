import { site } from "../lib/data";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-row glass">
        <div className="footcell">
          <span className="ico">⌖</span>
          <div>
            <strong>{site.address}</strong>
            <span>Location</span>
          </div>
        </div>
        <a className="footcell" href={site.whatsappLink}>
          <span className="ico">☏</span>
          <div>
            <strong>{site.whatsapp}</strong>
            <span>WhatsApp Available</span>
          </div>
        </a>
        <a className="footcell" href={`mailto:${site.email}`}>
          <span className="ico">✉</span>
          <div>
            <strong>{site.email}</strong>
            <span>Email Us</span>
          </div>
        </a>
        <a className="footcell" href={site.linkedIn}>
          <span className="ico">in</span>
          <div>
            <strong>LinkedIn</strong>
            <span>Follow Koken</span>
          </div>
        </a>
      </div>
      <div className="shell small" style={{ marginTop: 18 }}>
        Adult B2B product information only. Product availability and label
        requirements vary by jurisdiction.
      </div>
    </footer>
  );
}
