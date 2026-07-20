import { allProducts, imageForPage, markets } from '../../../lib/data';
import QuoteForm from '../../../components/QuoteForm';
import Footer from '../../../components/Footer';
import { notFound } from 'next/navigation';
export async function generateStaticParams(){return allProducts.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}){const p=allProducts.find(x=>x.slug===params.slug); if(!p) return {}; return {title:`${p.name} ${p.category} | FIVE SENSES`,description:`${p.name} ${p.category} by FIVE SENSES. ${p.notes.join(', ')}. Request distributor, OEM or quote details from Koken International FZ LLC.`}}
export default function Page({params}){const p=allProducts.find(x=>x.slug===params.slug); if(!p) notFound(); const jsonLd={'@context':'https://schema.org','@type':'Product',name:`${p.name} ${p.category}`,brand:'FIVE SENSES',category:p.category,description:p.notes.join(', '),areaServed:markets.map(m=>m.name)}; return <main className="section"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/><div className="shell split"><div><p className="eyebrow">{p.category}</p><h1>{p.name}</h1><p className="muted">{p.notes.join(' · ')}</p><img src={imageForPage(p.page)} alt={`${p.name} ${p.category} packaging`} style={{borderRadius:22,border:'1px solid var(--line)',marginTop:24}}/></div><QuoteForm/></div><Footer/></main>}
