import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Pal-Pro Builders for your next construction project. Located in Totowa, NJ, serving NJ and NY.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            Ready to discuss your next project? Get in touch with our team today.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-primary mb-6">Send Us a Message</h2>
              <form
                action="https://formsubmit.co/mail@palprobuilders.com"
                method="POST"
                className="space-y-5"
              >
                <input type="hidden" name="_subject" value="Website Contact Form" />
                <input type="hidden" name="_captcha" value="false" />
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                    <input name="first_name" required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                    <input name="last_name" required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                    <input name="email" type="email" required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input name="phone" type="tel" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
                  <input name="subject" required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                  <textarea name="message" required rows={5} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none" />
                </div>
                <button
                  type="submit"
                  className="bg-accent hover:bg-accent-dark text-primary-dark font-semibold px-8 py-3 rounded-lg transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <h3 className="text-lg font-bold text-primary mb-4">Contact Information</h3>
              <div className="space-y-4 text-sm text-gray-600">
                <div>
                  <div className="font-semibold text-primary">Address</div>
                  <p>40 Vreeland Ave, Suite 105<br />Totowa, NJ 07512</p>
                </div>
                <div>
                  <div className="font-semibold text-primary">Phone</div>
                  <p><a href="tel:2013473217" className="hover:text-accent">(201) 347-3217</a></p>
                </div>
                <div>
                  <div className="font-semibold text-primary">Fax</div>
                  <p>(201) 470-6480</p>
                </div>
                <div>
                  <div className="font-semibold text-primary">Email</div>
                  <p><a href="mailto:mail@palprobuilders.com" className="hover:text-accent">mail@palprobuilders.com</a></p>
                </div>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden shadow-sm border border-gray-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3016.5!2d-74.2235!3d40.9045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2ff0b3b3b3b3b%3A0x0!2s40+Vreeland+Ave%2C+Totowa%2C+NJ+07512!5e0!3m2!1sen!2sus!4v1700000000000"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Pal-Pro Builders Location"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
