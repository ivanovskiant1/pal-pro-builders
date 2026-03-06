import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white/80 py-12">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-lg font-bold text-white mb-3">
            <span className="text-accent">PAL-PRO</span> BUILDERS
          </h3>
          <p className="text-sm leading-relaxed">
            Building inspiring spaces since 2013. Licensed in NJ, NY, and NYC
            with $20M bonding capacity.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm">
            <Link href="/services" className="hover:text-accent transition-colors">Services</Link>
            <Link href="/portfolio" className="hover:text-accent transition-colors">Portfolio</Link>
            <Link href="/qualifications" className="hover:text-accent transition-colors">Qualifications</Link>
            <Link href="/contact" className="hover:text-accent transition-colors">Contact</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Contact</h4>
          <div className="text-sm space-y-1">
            <p>40 Vreeland Ave, Suite 105</p>
            <p>Totowa, NJ 07512</p>
            <p>Phone: (201) 347-3217</p>
            <p>Fax: (201) 470-6480</p>
            <p>
              <a href="mailto:mail@palprobuilders.com" className="hover:text-accent transition-colors">
                mail@palprobuilders.com
              </a>
            </p>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-white/10 text-center text-sm text-white/50">
        © {new Date().getFullYear()} Pal-Pro Builders, LLC. All rights reserved.
      </div>
    </footer>
  );
}
