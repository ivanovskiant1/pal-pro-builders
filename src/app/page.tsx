import Image from "next/image";
import Link from "next/link";

const stats = [
  { value: "13+", label: "Years Experience" },
  { value: "$20M", label: "Bonding Capacity" },
  { value: "8+", label: "Major Projects" },
  { value: "NJ/NY", label: "Licensed" },
];

const services = [
  { title: "General Construction", icon: "🏗️", desc: "End-to-end construction solutions for residential and commercial projects." },
  { title: "Design-Build", icon: "📐", desc: "Integrated design and construction under one roof for seamless delivery." },
  { title: "Site Work", icon: "🚧", desc: "Excavation, utilities, paving, sidewalks, and retaining walls." },
  { title: "Demolition", icon: "💥", desc: "Safe and efficient demolition from residential to large-scale commercial." },
  { title: "Concrete", icon: "🧱", desc: "Foundations, slabs, sidewalks, driveways, and decorative elements." },
  { title: "Masonry", icon: "🪨", desc: "Brickwork, stone veneers, concrete structures, and restoration." },
];

const projects = [
  { name: "Lincoln Elementary School Addition", location: "Edison, NJ", image: "/images/lincoln-elementary.jpg", tag: "Education" },
  { name: "New Public Library", location: "Franklin Township, NJ", image: "/images/franklin-library.jpg", tag: "Municipal" },
  { name: "Historical Renovation of Building 56", location: "Sandy Hook, NJ", image: "/images/sandy-hook.jpg", tag: "Historical" },
  { name: "Memorial Public Library", location: "Maplewood, NJ", image: "/images/maplewood-library.jpg", tag: "Municipal" },
];

const testimonials = [
  { name: "Gerald M. Eckert", title: "School Business Administrator, Randolph Township Public Schools", quote: "I am writing this letter to inform you of the excellent job that Pal-Pro Builders, LLC did for the Randolph Township Schools. We are satisfied with the work that they have done for us." },
  { name: "Thomas O'Hern", title: "Business Administrator/Board Secretary, Ramsey Board of Education", quote: "Our district has high standards and is very pleased with the work performed. Thanks to the hard work of Pal-Pro, the gym ceiling and lobby are truly impressive spaces that the district is extremely proud of." },
  { name: "Peter C. Campisano", title: "U.S.A Architects", quote: "Pal Pro Builders worked with the owner and our team to get the job done. They came to every project meeting with a work schedule and plan of attack that got us through." },
  { name: "Prabhu Patel", title: "Architect, Middlesex County NJ", quote: "This letter is to applaud you for your efforts and commitment to Building 216 in Edison, New Jersey for your Professional ability to do excellent work." },
  { name: "Pamela Hinman", title: "Business Administrator, North Plainfield Board of Education", quote: "I am writing this letter to inform the reader(s) of the excellent outcome of the building project Pal-Pro did at the East End School." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-primary text-white py-28 md:py-40">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/80 to-primary/60" />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Building Inspiring Spaces
            <br />
            <span className="text-accent">Since 2013</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-8">
            $1–20M residential & commercial construction across New Jersey and
            New York. Bonded, certified, and trusted.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/portfolio"
              className="bg-accent hover:bg-accent-dark text-primary-dark font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              View Our Work
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white/40 hover:border-accent hover:text-accent px-8 py-3 rounded-lg transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary-dark text-white py-6">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-3xl md:text-4xl font-bold text-accent">{s.value}</div>
              <div className="text-sm text-white/70 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-4">Our Services</h2>
          <p className="text-center text-gray-600 mb-12 max-w-xl mx-auto">
            Comprehensive construction solutions tailored to your project needs.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="glass-card rounded-xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="text-3xl mb-3">{s.icon}</div>
                <h3 className="text-lg font-semibold text-primary mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/services" className="text-accent font-semibold hover:underline">
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-4">Featured Projects</h2>
          <p className="text-center text-gray-600 mb-12 max-w-xl mx-auto">
            A selection of our completed construction projects across NJ and NY.
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            {projects.map((p) => (
              <div
                key={p.name}
                className="group relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              >
                <Image
                  src={p.image}
                  alt={p.name}
                  width={800}
                  height={500}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 p-6 text-white">
                  <span className="text-xs bg-accent/90 text-primary-dark font-semibold px-2 py-1 rounded">
                    {p.tag}
                  </span>
                  <h3 className="text-lg font-bold mt-2">{p.name}</h3>
                  <p className="text-sm text-white/80">{p.location}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/portfolio" className="text-accent font-semibold hover:underline">
              View All Projects →
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">What Our Clients Say</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="text-accent text-4xl mb-3">&ldquo;</div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">{t.quote}</p>
                <div className="border-t pt-3">
                  <div className="font-semibold text-primary text-sm">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Ready to Build Your Next Project?</h2>
          <p className="text-white/80 mb-8">
            Contact us today to discuss your construction needs. We bring experience, quality, and commitment to every project.
          </p>
          <Link
            href="/contact"
            className="bg-accent hover:bg-accent-dark text-primary-dark font-semibold px-10 py-4 rounded-lg transition-colors inline-block"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </>
  );
}
