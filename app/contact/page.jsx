import QuoteForm from '../../components/QuoteForm';
import LeadChannels from '../../components/LeadChannels';
import Footer from '../../components/Footer';
import { site } from '../../lib/data';
export const metadata={title:'Contact Koken International FZ LLC | Request Quote',description:'Contact Koken International FZ LLC for WhatsApp, email, distributor, OEM, private label, HNB sticks and herbal product quote enquiries.'};
export default function Page(){return <main className="section"><div className="shell split"><div><p className="eyebrow">Contact Us</p><h1>Request quote</h1><p className="muted" style={{lineHeight:1.8}}>WhatsApp: {site.whatsapp}<br/>Email: {site.email}<br/>Address: {site.address}</p><LeadChannels/></div><QuoteForm/></div><Footer/></main>}
