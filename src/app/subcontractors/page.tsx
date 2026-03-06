import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Subcontractors",
  description: "Join the Pal-Pro Builders team as a subcontractor. Submit your prequalification application today.",
};

export default function SubcontractorsPage() {
  return (
    <>
      <section className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Subcontractors</h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            We partner with skilled subcontractors who share our commitment to quality, safety, and reliability. Apply to join our network.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-2xl font-bold text-primary mb-6">Prequalification Application</h2>
            <form
              action="https://formsubmit.co/mail@palprobuilders.com"
              method="POST"
              className="space-y-5"
            >
              <input type="hidden" name="_subject" value="Subcontractor Prequalification" />
              <input type="hidden" name="_captcha" value="false" />
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Contact Name *</label>
                  <input name="name" required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company *</label>
                  <input name="company" required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Trade / Specialty *</label>
                <input name="trade" required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none" />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                  <input name="email" type="email" required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                  <input name="phone" type="tel" required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Certifications</label>
                <input name="certifications" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none" placeholder="e.g., OSHA, MBE, WBE, SBE" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea name="message" rows={4} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none" />
              </div>
              <button
                type="submit"
                className="bg-accent hover:bg-accent-dark text-primary-dark font-semibold px-8 py-3 rounded-lg transition-colors w-full sm:w-auto"
              >
                Submit Application
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
