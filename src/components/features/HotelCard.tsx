import Image from "next/image";
import { Star, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function HotelCard() {
  return (
    <Card className="flex flex-col sm:flex-row overflow-hidden group cursor-pointer">
      <div className="relative w-full sm:w-1/3 h-48 sm:h-auto">
        <Image
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600&h=400"
          alt="Luxury Hotel"
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center text-xs font-bold text-[#0F172A]">
          <Star className="h-3 w-3 text-[#D4AF37] mr-1 fill-current" />
          4.8
        </div>
      </div>
      <div className="flex-1 p-5 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-[#0F172A]">Grand Resort & Spa</h3>
          </div>
          <div className="flex items-center text-sm text-[#64748B] mb-4">
            <MapPin className="h-4 w-4 mr-1" />
            <span>Bali, Indonesia • 2 km to center</span>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-2 py-1 bg-gray-100 text-xs rounded-md text-gray-600">Free WiFi</span>
            <span className="px-2 py-1 bg-gray-100 text-xs rounded-md text-gray-600">Pool</span>
            <span className="px-2 py-1 bg-gray-100 text-xs rounded-md text-gray-600">Breakfast</span>
          </div>
        </div>
        <div className="flex justify-between items-end border-t pt-4">
          <div>
            <p className="text-xs text-gray-500 mb-1">Price per night</p>
            <p className="text-2xl font-bold text-[#0F172A]">$120</p>
          </div>
          <Button variant="accent">View Deal</Button>
        </div>
      </div>
    </Card>
  );
}
