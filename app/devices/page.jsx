import QuoteForm from "../../components/QuoteForm";
import Footer from "../../components/Footer";
import { imageForPage } from "../../lib/data";
export const metadata = {
  title: "Devices | Koken HNB Device Enquiries",
  description:
    "Request information for Koken HNB devices, colour options, distributor enquiries and custom branding.",
};
export default function Page() {
  return (
    <main className="section">
      <div className="shell split">
        <div>
          <p className="eyebrow">Devices</p>
          <h1>Premium HNB device enquiries</h1>
          <p className="muted">
            Use the quote form for device colour, distributor and custom
            branding requests.
          </p>
          <img
            src={imageForPage(30)}
            alt="FIVE SENSES product and stick lineup"
            style={{
              borderRadius: 20,
              marginTop: 22,
              border: "1px solid var(--line)",
            }}
          />
        </div>
        <QuoteForm />
      </div>
      <Footer />
    </main>
  );
}
