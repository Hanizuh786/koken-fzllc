"use client";
import { useState } from "react";
import { allProducts, markets } from "../lib/data";
export default function QuoteForm() {
  const [status, setStatus] = useState("");
  async function submit(e) {
    e.preventDefault();
    setStatus("Submitting...");
    const payload = Object.fromEntries(new FormData(e.currentTarget).entries());
    const res = await fetch("/api/quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setStatus(
      res.ok
        ? "Quote request captured. A copy is stored in the lead endpoint."
        : "Could not submit. Please use WhatsApp or email.",
    );
  }
  return (
    <form className="form glass" id="quote" onSubmit={submit}>
      <div className="form-grid">
        <input className="input" name="name" placeholder="Full name" required />
        <input
          className="input"
          name="company"
          placeholder="Company name"
          required
        />
      </div>
      <div className="form-grid">
        <input
          className="input"
          name="email"
          type="email"
          placeholder="Email"
          required
        />
        <input
          className="input"
          name="whatsapp"
          placeholder="WhatsApp number"
          required
        />
      </div>
      <div className="form-grid">
        <select className="input" name="interest">
          <option>Distributor enquiry</option>
          <option>OEM / private label</option>
          <option>Tobacco sticks</option>
          <option>Herbal sticks</option>
          <option>Devices</option>
        </select>
        <select className="input" name="product">
          {allProducts.map((p) => (
            <option key={p.slug}>
              {p.name} - {p.category}
            </option>
          ))}
        </select>
      </div>
      <div className="form-grid">
        <input
          className="input"
          name="quantity"
          placeholder="Expected quantity"
        />
        <select className="input" name="market">
          {markets.map((m) => (
            <option key={m.slug}>{m.name}</option>
          ))}
        </select>
      </div>
      <textarea
        className="input"
        name="message"
        placeholder="Packaging, market, OEM, device, distributor or private label requirements..."
      />
      <input type="hidden" name="source" value="website-quote-form" />
      <div
        className="warning"
        style={{ borderRadius: 12, fontSize: 13, padding: 10 }}
      >
        Products may contain nicotine. Regulatory requirements vary by market.
      </div>
      <button className="btn primary" type="submit">
        Submit Quote Request
      </button>
      {status && <p className="gold">{status}</p>}
    </form>
  );
}
