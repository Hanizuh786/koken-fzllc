import QuoteForm from '../../components/QuoteForm';
import LeadChannels from '../../components/LeadChannels';
import Footer from '../../components/Footer';
import { imageForPage } from '../../lib/data';
export const metadata={title:'Custom Branding and OEM | Koken International FZ LLC',description:'Request OEM, private label, packaging customisation, distributor pricing and market-specific specifications for FIVE SENSES products.'};
export default function Page(){return <main className="section"><div className="shell split"><div><p className="eyebrow">OEM / Private Label</p><h1>Custom branding and distributor quotes</h1><p className="muted">Build a lead flow for private label packaging, market-specific requirements, device colour selection and quantity-based quotes.</p><img src={imageForPage(23)} alt="Koken International FZ LLC contact page from profile" style={{borderRadius:20,marginTop:22,border:'1px solid var(--line)'}}/><LeadChannels/></div><QuoteForm/></div><Footer/></main>}
