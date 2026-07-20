import { site } from "../lib/data";
export default function LeadChannels() {
  return (
    <div className="seo-grid">
      <a className="seo-card glass" href={site.whatsappLink}>
        <h3>Distributor Enquiries</h3>
        <p className="muted">   Connect directly with our sales team for distribution opportunities,  wholesale pricing and regional partnerships.    </p>
      </a>
      <a className="seo-card glass" href={`mailto:${site.email}`}>
       <h3>OEM & Private Label</h3>
       <p className="muted">Request custom branding, packaging solutions and private label heat-not-burn products.   </p>
      </a>
      <div className="seo-card glass">
          <h3>Request a Quote</h3>
       <p className="muted">  Submit product requirements, target markets and order volumes for a tailored proposal.  </p>
      </div>
    </div>
  );
}
