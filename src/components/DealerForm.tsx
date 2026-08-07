"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { dealerStates } from "@/lib/products";

export default function DealerForm() {
  const [form, setForm] = useState({ business: "", contact: "", phone: "", email: "", state: "", message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Dealership Enquiry — ${form.business || "New Applicant"}`);
    const body = encodeURIComponent(
      `Business Name: ${form.business}\nContact Person: ${form.contact}\nPhone: ${form.phone}\nEmail: ${form.email}\nState / Territory: ${form.state}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:info@ceroliteindia.com?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={handleSubmit} className="card-premium space-y-4 p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="business" className="text-sm font-semibold text-stone-700">
            Business Name
          </label>
          <input
            id="business"
            name="business"
            required
            value={form.business}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-brand-green"
            placeholder="Your firm or shop name"
          />
        </div>
        <div>
          <label htmlFor="contact" className="text-sm font-semibold text-stone-700">
            Contact Person
          </label>
          <input
            id="contact"
            name="contact"
            required
            value={form.contact}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-brand-green"
            placeholder="Full name"
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="text-sm font-semibold text-stone-700">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-brand-green"
            placeholder="Optional"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold text-stone-700">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-brand-green"
            placeholder="you@example.com"
          />
        </div>
      </div>
      <div>
        <label htmlFor="state" className="text-sm font-semibold text-stone-700">
          State / Territory
        </label>
        <select
          id="state"
          name="state"
          required
          value={form.state}
          onChange={handleChange}
          className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-green"
        >
          <option value="">Select a state</option>
          {dealerStates.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
          <option value="Other">Other / Not Listed</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-semibold text-stone-700">
          Tell us about your business
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-brand-green"
          placeholder="Current product lines, store locations, distribution reach..."
        />
      </div>
      <button type="submit" className="btn-primary w-full sm:w-auto">
        Submit Dealership Enquiry <Send size={16} />
      </button>
    </form>
  );
}
