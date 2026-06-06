import { useState } from "react";
import { postProperty } from "../lib/api.js";
import { useToast } from "./Toast.jsx";

const TYPES = ["Apartment", "House", "Villa", "Studio", "PG"];

export default function PostProperty({ onNavigate, onPosted }) {
  const notify = useToast();
  const [form, setForm] = useState({
    city: "",
    rent: "",
    property_type: "",
    contact: "",
  });
  const [busy, setBusy] = useState(false);

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();

    const city = form.city.trim();
    const rent = parseInt(form.rent, 10);
    const contact = form.contact.trim();

    if (city.length < 2) return notify("Please enter a valid city name.", "error");
    if (!form.property_type) return notify("Please choose a property type.", "error");
    if (!rent || rent < 500) return notify("Rent must be at least $500.", "error");
    if (rent > 100000) return notify("Please enter a realistic rent amount.", "error");
    // Australian mobile: 04XX XXX XXX
    if (!/^04\d{2}\s?\d{3}\s?\d{3}$/.test(contact))
      return notify("Enter a valid Australian mobile (04XX XXX XXX).", "error");

    setBusy(true);
    try {
      await postProperty({
        city,
        rent,
        property_type: form.property_type,
        contact,
        description: `${form.property_type} in ${city}, Victoria`,
      });
      notify("Property listed in Victoria!", "success");
      onPosted(`Your ${form.property_type.toLowerCase()} in ${city} has been listed successfully.`);
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="panel">
      <div className="card">
        <p className="eyebrow">List a rental</p>
        <h2 className="display">Post your property</h2>
        <p className="lede">Tenants will contact you directly — no middlemen.</p>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="city">City</label>
            <input id="city" value={form.city} onChange={update("city")} placeholder="e.g. Melbourne" required />
          </div>
          <div className="field">
            <label htmlFor="rent">Monthly rent (AUD)</label>
            <input id="rent" type="number" value={form.rent} onChange={update("rent")} placeholder="e.g. 2200" required />
          </div>
          <div className="field">
            <label htmlFor="ptype">Property type</label>
            <select id="ptype" value={form.property_type} onChange={update("property_type")} required>
              <option value="">Select a type</option>
              {TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="contact">Australian mobile number</label>
            <input id="contact" type="tel" value={form.contact} onChange={update("contact")} placeholder="04XX XXX XXX" required />
          </div>

          <button className="btn btn-primary" type="submit" disabled={busy}>
            {busy ? "Submitting…" : "Submit property"}
          </button>
        </form>

        <button className="btn btn-ghost" onClick={() => onNavigate("home")}>
          Back to home
        </button>
      </div>
    </div>
  );
}
