import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description: "Pal-Pro Builders offers general construction, design-build, site work, demolition, concrete, masonry, and carpentry services across NJ and NY.",
};

const services = [
  { title: "General Construction", icon: "🏗️", desc: "We deliver end-to-end construction solutions for projects ranging from residential renovations to large-scale commercial builds. Our experienced team manages every phase from pre-construction through final delivery." },
  { title: "Design-Build", icon: "📐", desc: "Our integrated design-build approach brings architecture and construction under one roof, streamlining communication and reducing costs. We handle concept through completion as a single point of responsibility." },
  { title: "Site Work", icon: "🚧", desc: "Comprehensive site preparation including excavation, storm/water/sewer/gas utilities, asphalt paving, sidewalks, curbing, and retaining walls. We ensure your site is ready for construction." },
  { title: "Demolition", icon: "💥", desc: "Safe and efficient demolition services from residential teardowns to large-scale commercial structures. We handle all permits, environmental compliance, and debris removal." },
  { title: "Concrete", icon: "🧱", desc: "Expert concrete work including foundations, structural slabs, sidewalks, driveways, and decorative elements. We deliver durable, precision-finished results for every project." },
  { title: "Masonry", icon: "🪨", desc: "Quality masonry services including brickwork, stone veneers, concrete block structures, and historical restoration. Our craftsmen bring precision and artistry to every wall and facade." },
  { title: "Carpentry", icon: "🪚", desc: "Professional carpentry services including metal and wood framing, acoustical ceiling installations, and commercial door installations. We bring precision craftsmanship to every detail." },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Our Services</h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            From ground-up construction to specialized trades, we deliver quality craftsmanship across every phase of your project.
          </p>
        </div>
      </section>
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100"
            >
              <div className="text-4xl mb-4">{s.icon}</div>
              <h2 className="text-xl font-bold text-primary mb-3">{s.title}</h2>
              <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
