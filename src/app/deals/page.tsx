import { DealCard } from "@/components/features/DealCard";

export default function DealsPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <div className="bg-[#0F172A] py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Exclusive Travel Deals</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">Hand-picked flash sales, error fares, and exclusive discounts for our community.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="flex gap-4 mb-8 overflow-x-auto no-scrollbar pb-2">
          <button className="px-4 py-2 bg-[#D4AF37] text-[#0F172A] font-medium rounded-md whitespace-nowrap">All Deals</button>
          <button className="px-4 py-2 bg-white text-[#64748B] border font-medium rounded-md whitespace-nowrap hover:bg-gray-50">Flights</button>
          <button className="px-4 py-2 bg-white text-[#64748B] border font-medium rounded-md whitespace-nowrap hover:bg-gray-50">Hotels</button>
          <button className="px-4 py-2 bg-white text-[#64748B] border font-medium rounded-md whitespace-nowrap hover:bg-gray-50">Car Rentals</button>
          <button className="px-4 py-2 bg-white text-[#64748B] border font-medium rounded-md whitespace-nowrap hover:bg-gray-50">eSIM</button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <DealCard />
          <DealCard />
          <DealCard />
          <DealCard />
          <DealCard />
          <DealCard />
        </div>
      </div>
    </div>
  );
}
