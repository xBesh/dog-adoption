"use client";

import { useState } from "react";

export default function AdoptForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="adopt" className="py-20 px-4 bg-amber-50">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block mb-3 rounded-full bg-amber-100 px-4 py-1 text-sm font-medium text-amber-700">
            Start Your Journey
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-stone-900">
            Apply to Adopt
          </h2>
          <p className="mt-3 text-stone-500">
            Fill out this form and we&apos;ll match you with your perfect companion.
          </p>
        </div>

        {submitted ? (
          <div className="text-center bg-white rounded-2xl p-10 border border-amber-100 shadow-sm">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="text-2xl font-bold text-stone-900 mb-2">Application Received!</h3>
            <p className="text-stone-600 mb-6">
              Thank you for opening your heart and home. We&apos;ll review your application
              and get back to you within 48 hours.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="text-amber-600 font-medium hover:underline"
            >
              Submit another application
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 border border-amber-100 shadow-sm space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1.5">Full Name</label>
                <input
                  required
                  type="text"
                  placeholder="Jane Doe"
                  className="w-full rounded-lg border border-stone-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-shadow"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1.5">Email</label>
                <input
                  required
                  type="email"
                  placeholder="jane@example.com"
                  className="w-full rounded-lg border border-stone-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-shadow"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1.5">Dog You&apos;re Interested In</label>
              <select
                required
                className="w-full rounded-lg border border-stone-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-shadow"
              >
                <option value="">Select a dog...</option>
                <option value="Buddy">Buddy – Golden Retriever</option>
                <option value="Luna">Luna – Border Collie</option>
                <option value="Max">Max – Beagle</option>
                <option value="Daisy">Daisy – Labrador Mix</option>
                <option value="Rocky">Rocky – Husky</option>
                <option value="Coco">Coco – Shih Tzu</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1.5">Why do you want to adopt?</label>
              <textarea
                required
                rows={4}
                placeholder="Tell us about your home, lifestyle, and why you'd make a great pet parent..."
                className="w-full rounded-lg border border-stone-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-shadow resize-y"
              />
            </div>
            <div className="flex items-start gap-2">
              <input required type="checkbox" id="terms" className="mt-1 accent-amber-500" />
              <label htmlFor="terms" className="text-sm text-stone-500">
                I agree to a home visit and understand the adoption fee supports our rescue operations.
              </label>
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-amber-500 px-6 py-3.5 text-base font-semibold text-white hover:bg-amber-600 transition-colors shadow-lg shadow-amber-200 hover:shadow-amber-300"
            >
              Submit Application
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
