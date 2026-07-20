import ProductGrid from '../../components/ProductGrid';
import Footer from '../../components/Footer';
import { tobaccoProducts } from '../../lib/data';
export const metadata={title:'Tobacco Sticks | FIVE SENSES Heat Not Burn Products UAE',description:'Explore FIVE SENSES tobacco stick flavours including Bronzy, Blue, Silver, Menthol, Tobacco, Blueberry, Green, Yellow, Haze and Vanilla.'};
export default function Page(){return <main className="section"><div className="shell"><p className="eyebrow">Tobacco Sticks</p><h1>FIVE SENSES tobacco range</h1><p className="muted">Product pages use the supplied PDF packaging designs and flavour notes.</p><ProductGrid items={tobaccoProducts}/></div><Footer/></main>}
