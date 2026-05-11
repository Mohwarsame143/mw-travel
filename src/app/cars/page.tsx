import { HeroSearch } from "@/components/features/HeroSearch";
import { CarCard } from "@/components/features/CarCard";

export default function CarsPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <div className="bg-[#0F172A] py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Car Rentals</h1>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">Compare prices from top rental companies.</p>
          <HeroSearch />
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-[#0F172A] mb-8">Available Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CarCard />
          <CarCard />
          <CarCard />
        </div>
      </div>
    </div>
  );
}
