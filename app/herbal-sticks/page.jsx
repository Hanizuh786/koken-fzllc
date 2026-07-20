import ProductGrid from '../../components/ProductGrid';
import Footer from '../../components/Footer';
import { herbalProducts, imageForPage } from '../../lib/data';
export const metadata={title:'Herbal Sticks | FIVE SENSES Herbal Product Designs',description:'Explore FIVE SENSES herbal sticks including Blueberry, Tomentose Pummelo Peel, Strawberry, Mint, Mango and Coffee.'};
export default function Page(){return <main className="section"><div className="shell"><p className="eyebrow">Herbal Sticks</p><h1>FIVE SENSES herbal range</h1><img src={imageForPage(16)} alt="Herbal sticks introduction from FIVE SENSES PDF" style={{borderRadius:22,margin:'22px 0',border:'1px solid var(--line)'}}/><ProductGrid items={herbalProducts}/></div><Footer/></main>}
