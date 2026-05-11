import { HeroSearch } from "@/components/features/HeroSearch";
import { HotelCard } from "@/components/features/HotelCard";

export default function HotelsPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <div className="bg-[#0F172A] py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Book Your Stay</h1>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">Find the perfect hotel, apartment, or resort for your next trip.</p>
          {/* Note: HeroSearch ideally would accept a defaultTab prop, but for now we just show it. 
              In a real app we'd pass defaultTab="hotels" */}
          <HeroSearch />
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-[#0F172A] mb-8">Top Hotels</h2>
        <div className="grid grid-cols-1 gap-6">
          <HotelCard />
          <HotelCard />
          <HotelCard />
          <HotelCard />
        </div>
      </div>
    </div>
  );
}
