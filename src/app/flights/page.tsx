import { HeroSearch } from "@/components/features/HeroSearch";
import { DestinationCard } from "@/components/features/DestinationCard";
import { destinations } from "@/lib/mock-data";

export default function FlightsPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <div className="bg-[#0F172A] py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Find Cheap Flights</h1>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">Compare flight deals from thousands of airlines and travel agents.</p>
          <HeroSearch />
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-[#0F172A] mb-8">Popular Routes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </div>
    </div>
  );
}
