import Link from 'next/link';
import QuoteForm from '../../../components/QuoteForm';
import Footer from '../../../components/Footer';
import { markets, tobaccoProducts, herbalProducts } from '../../../lib/data';
import { notFound } from 'next/navigation';
export async function generateStaticParams(){return markets.map(m=>({market:m.slug}))}
export async function generateMetadata({params}){const m=markets.find(x=>x.slug===params.market); if(!m) return {}; return {title:m.title,description:`Request Koken/FIVE SENSES heat-not-burn, herbal stick, OEM and distributor enquiries for ${m.name}.`}}
export default function Page({params}){const m=markets.find(x=>x.slug===params.market); if(!m) notFound(); return <main className="section"><div className="shell split"><div><p className="eyebrow">Geo Landing Page</p><h1>{m.title}</h1><p className="muted">This location page is designed for search visibility and quote capture for {m.name}. It links tobacco, herbal, devices and private label enquiry paths.</p><div className="seo-grid">{[...tobaccoProducts.slice(0,3),...herbalProducts.slice(0,3)].map(p=><Link href={`/products/${p.slug}`} className="seo-card glass" key={p.slug}><h3>{p.name}</h3><p className="muted">{p.category}</p></Link>)}</div></div><QuoteForm/></div><Footer/></main>}
