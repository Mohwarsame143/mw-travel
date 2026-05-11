import { HeroSearch } from "@/components/features/HeroSearch";
import { TrustBadges } from "@/components/features/TrustBadges";
import { FAQ } from "@/components/features/FAQ";
import { Newsletter } from "@/components/features/Newsletter";
import { DestinationCard } from "@/components/features/DestinationCard";
import { destinations } from "@/lib/mock-data";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-[#0F172A] py-20 pb-32">
        <div className="absolute inset-0 overflow-hidden">
          {/* We would typically use a high quality Next Image here, but using a gradient for now to ensure fast loading and clean look */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] to-[#334155] opacity-90" />
        </div>
        
        <div className="container relative mx-auto px-4 text-center z-10">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Find Cheap Flights, Hotels & <br className="hidden md:block" />
            <span className="text-[#D4AF37]">Travel Deals Worldwide</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-12">
            Your gateway to affordable adventures. Compare prices, book with confidence, and explore the world without breaking the bank.
          </p>
          
          <div className="relative -mb-40">
            <HeroSearch />
          </div>
        </div>
      </section>

      {/* Trust Badges - Spaced down to account for overlapping HeroSearch */}
      <div className="pt-32">
        <TrustBadges />
      </div>

      {/* Featured Destinations */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-[#0F172A] mb-2">Featured Destinations</h2>
              <p className="text-[#64748B]">Discover our most popular flight routes at unbeatable prices.</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#0F172A] mb-6">Why Choose MW Travel?</h2>
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-bold text-[#0F172A] mb-2 flex items-center">
                    <span className="w-8 h-8 rounded-full bg-[#D4AF37] text-[#0F172A] flex items-center justify-center mr-3 text-sm">1</span>
                    Transparent Pricing
                  </h4>
                  <p className="text-[#64748B] ml-11">We show you the final price upfront. No hidden fees or surprise charges during checkout.</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-[#0F172A] mb-2 flex items-center">
                    <span className="w-8 h-8 rounded-full bg-[#D4AF37] text-[#0F172A] flex items-center justify-center mr-3 text-sm">2</span>
                    Global Network
                  </h4>
                  <p className="text-[#64748B] ml-11">Access to hundreds of airlines, hotels, and local partners to give you the best options.</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-[#0F172A] mb-2 flex items-center">
                    <span className="w-8 h-8 rounded-full bg-[#D4AF37] text-[#0F172A] flex items-center justify-center mr-3 text-sm">3</span>
                    All-in-One Platform
                  </h4>
                  <p className="text-[#64748B] ml-11">From flights and hotels to eSIMs and visa help, plan your entire trip in one place.</p>
                </div>
              </div>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0F172A] to-blue-900 opacity-80" />
              {/* Optional Placeholder for an image */}
            </div>
          </div>
        </div>
      </section>

      <FAQ />
      <Newsletter />
    </>
  );
}
