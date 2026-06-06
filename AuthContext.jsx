import { useState } from "react";
import { searchProperties } from "../lib/api.js";
import { useToast } from "./Toast.jsx";

export default function FindProperty({ onNavigate }) {
  const notify = useToast();
  const [city, setCity] = useState("");
  const [budget, setBudget] = useState("");
  const [results, setResults] = useState(null); // null = not searched yet
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const c = city.trim();
    const b = parseInt(budget, 10);
    if (c.length < 2) return notify("Please enter a city to search.", "error");
    if (!b || b < 500) return notify("Budget must be at least $500.", "error");

    setBusy(true);
    try {
      const found = await searchProperties({ city: c, budget: b });
      setResults(found);
      if (found.length === 0) {
        notify(`No properties found in ${c} within budget.`, "info");
      } else {
        notify(`Found ${found.length} propert${found.length > 1 ? "ies" : "y"} in ${c}.`, "success");
      }
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="panel">
      <div className="card">
        <p className="eyebrow">Find a home</p>
        <h2 className="display">Find your perfect property</h2>
        <p className="lede">Search live listings by city and maximum budget.</p>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="scity">City</label>
            <input id="scity" value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Geelong" required />
          </div>
          <div className="field">
            <label htmlFor="budget">Maximum budget (AUD)</label>
            <input id="budget" type="number" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="e.g. 2500" required />
          </div>
          <button className="btn btn-primary" type="submit" disabled={busy}>
            {busy ? "Searching…" : "Search properties"}
          </button>
        </form>

        {results !== null && (
          <div className="results">
            <p className="results-head">
              {results.length > 0 ? "Available properties" : "No matches"}
            </p>
            {results.length === 0 ? (
              <div className="empty">
                <p>Nothing in budget here yet.</p>
                <p style={{ fontSize: "0.8rem", marginTop: 6 }}>
                  Try Melbourne, Geelong, Ballarat or Bendigo.
                </p>
              </div>
            ) : (
              results.map((p) => (
                <div className="property" key={p.id}>
                  <h4>{p.property_type} in {p.city}, VIC</h4>
                  <p>{p.description}</p>
                  <p className="rent">${Number(p.rent).toLocaleString()}/month</p>
                  <p style={{ color: "var(--muted)" }}>☎ {p.contact}</p>
                </div>
              ))
            )}
          </div>
        )}

        <button className="btn btn-ghost" onClick={() => onNavigate("home")}>
          Back to home
        </button>
      </div>
    </div>
  );
}
