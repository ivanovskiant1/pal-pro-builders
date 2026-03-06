import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Explore Pal-Pro Builders' completed projects including schools, libraries, municipal buildings, and historical renovations across NJ.",
};

const projects = [
  { name: "Lincoln Elementary School Addition", location: "Edison, NJ", image: "/images/lincoln-elementary.jpg", tag: "Education" },
  { name: "New Public Library", location: "Franklin Township, NJ", image: "/images/franklin-library.jpg", tag: "Municipal" },
  { name: "Historical Renovation of Building 56", location: "Sandy Hook, NJ", image: "/images/sandy-hook.jpg", tag: "Historical" },
  { name: "Memorial Public Library", location: "Maplewood, NJ", image: "/images/maplewood-library.jpg", tag: "Municipal" },
  { name: "New Field House & Field Reconstruction", location: "North Plainfield, NJ", image: "/images/north-plainfield.jpg", tag: "Education" },
  { name: "Municipal Building Renovation", location: "West Windsor, NJ", image: "/images/west-windsor.jpg", tag: "Municipal" },
  { name: "Lobby, Toilets & Gym Renovations", location: "Ramsey H.S., NJ", image: "/images/ramsey-hs.jpg", tag: "Education" },
  { name: "County Building 216 Phase 2 Renovation", location: "Edison, NJ", image: "/images/edison-216.jpg", tag: "Municipal" },
];

const tagColor: Record<string, string> = {
  Education: "bg-blue-100 text-blue-800",
  Municipal: "bg-green-100 text-green-800",
  Historical: "bg-amber-100 text-amber-800",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Our Portfolio</h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            A showcase of completed projects demonstrating our commitment to quality construction across education, municipal, and historical sectors.
          </p>
        </div>
      </section>
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p) => (
            <div
              key={p.name}
              className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.name}
                  width={800}
                  height={500}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <span className={`text-xs font-semibold px-2 py-1 rounded ${tagColor[p.tag] || ""}`}>
                  {p.tag}
                </span>
                <h3 className="text-lg font-bold text-primary mt-3">{p.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{p.location}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
