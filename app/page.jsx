import Hero from "../components/Hero";
import HomeCollections from "../components/HomeCollections";
import ProductGrid from "../components/ProductGrid";
import LeadChannels from "../components/LeadChannels";
import Footer from "../components/Footer";
import { tobaccoProducts, herbalProducts } from "../lib/data";
export default function Home() {
  return (
    <main>
      <Hero />
      <HomeCollections />
      <section className="section">
        <div className="shell section-head">
          <div>
            <p className="eyebrow">Tobacco Collection</p>
            <h2>Premium Heat-Not-Burn Tobacco Sticks</h2>
          </div>
         <p className="muted">  Discover the FIVE SENSES tobacco range, developed to deliver rich flavour,consistent quality and a refined heat-not-burn experience for modern consumers.  </p>
        </div>
        <div className="shell">
          <ProductGrid items={tobaccoProducts.slice(0, 6)} />
        </div>
      </section>
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="shell section-head">
          <div>
           <p className="eyebrow">Herbal Collection</p>
            <h2>Nicotine-Free Herbal Alternatives</h2>

          </div>
          <p className="muted"> A carefully crafted range of Herbal Sticks offering smooth flavour profiles designed for consumers seeking tobacco-free heat-not-burn options.  </p>
        </div>
        <div className="shell">
          <ProductGrid items={herbalProducts} />
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <p className="eyebrow">Business Solutions</p>
          <h2>Distribution, Wholesale & OEM Opportunities</h2>
          <LeadChannels />
        </div>
      </section>
      <Footer />
    </main>
  );
}
