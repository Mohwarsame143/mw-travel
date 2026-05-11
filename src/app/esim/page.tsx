import { EsimCard } from "@/components/features/EsimCard";
import { esims } from "@/lib/mock-data";

export default function EsimPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <div className="bg-[#0F172A] py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Stay Connected Anywhere</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">Instant activation. No roaming charges. Get your travel eSIM today.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-[#0F172A] mb-8">Top eSIM Packages</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {esims.map((esim) => (
            <EsimCard key={esim.id} esim={esim} />
          ))}
        </div>
      </div>
    </div>
  );
}
