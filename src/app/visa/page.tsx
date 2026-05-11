import { VisaCard } from "@/components/features/VisaCard";
import { visaCountries } from "@/lib/mock-data";

export default function VisaPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <div className="bg-[#0F172A] py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Visa Requirements & Guides</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">Everything you need to know about visas, e-visas, and travel documents.</p>
          <div className="mt-8 inline-block bg-yellow-900/50 text-yellow-200 px-4 py-2 rounded-md text-sm border border-yellow-700">
            Disclaimer: MW Travel provides guidance but does not guarantee visa approval.
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-[#0F172A] mb-8">Popular Destinations</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visaCountries.map((country) => (
            <VisaCard key={country.id} country={country} />
          ))}
        </div>
      </div>
    </div>
  );
}
