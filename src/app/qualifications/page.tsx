import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Qualifications",
  description: "Pal-Pro Builders qualifications: $20M bonding, DPMC classification, SDA prequalification, Small Business Enterprise approved.",
};

const qualifications = [
  { icon: "🛡️", title: "Bonding Capacity", desc: "$20M single project / $40M aggregate bonding through top-rated surety companies." },
  { icon: "🏛️", title: "DPMC Classification", desc: "New Jersey Division of Property Management & Construction classified up to $40M." },
  { icon: "🎓", title: "SDA Prequalification", desc: "Schools Development Authority prequalified for projects up to $40M." },
  { icon: "📋", title: "Small Business Enterprise", desc: "Approved Small Business Enterprise (SBE) status for public contracting." },
  { icon: "📍", title: "Multi-State Registration", desc: "Fully registered and licensed to operate in New Jersey, New York, and New York City." },
];

const letters = [
  { name: "Randolph Township Public Schools", person: "Gerald M. Eckert" },
  { name: "Ramsey Board of Education", person: "Thomas O'Hern" },
  { name: "U.S.A Architects", person: "Peter C. Campisano" },
  { name: "Middlesex County", person: "Prabhu Patel" },
  { name: "North Plainfield Board of Education", person: "Pamela Hinman" },
];

export default function QualificationsPage() {
  return (
    <>
      <section className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Qualifications</h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            Licensed, bonded, and certified — we meet the highest standards for public and private construction.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {qualifications.map((q) => (
              <div
                key={q.title}
                className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow border border-gray-100 text-center"
              >
                <div className="text-5xl mb-4">{q.icon}</div>
                <h2 className="text-xl font-bold text-primary mb-3">{q.title}</h2>
                <p className="text-gray-600 text-sm">{q.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-primary text-center mb-8">Recommendation Letters</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {letters.map((l) => (
              <div key={l.name} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="text-2xl mb-2">📄</div>
                <h3 className="font-semibold text-primary">{l.name}</h3>
                <p className="text-sm text-gray-500 mb-3">{l.person}</p>
                <a
                  href={`https://palprobuilders.com/recommendations`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent text-sm font-semibold hover:underline"
                >
                  View Letter →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
