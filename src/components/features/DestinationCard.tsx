import Image from "next/image";
import { Plane } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface DestinationCardProps {
  destination: {
    from: string;
    to: string;
    price: number;
    currency: string;
    image: string;
  };
}

export function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <Card className="group cursor-pointer">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={destination.image}
          alt={`Flight to ${destination.to}`}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-white font-semibold text-lg">{destination.to}</p>
          <div className="flex items-center text-gray-200 text-sm">
            <span>{destination.from}</span>
            <Plane className="h-3 w-3 mx-2" />
            <span>{destination.to}</span>
          </div>
        </div>
      </div>
      <CardContent className="p-4">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-xs text-gray-500">Starting from</p>
            <p className="text-xl font-bold text-[#0F172A]">
              {destination.currency} {destination.price}
            </p>
          </div>
          <Button variant="outline" size="sm" className="group-hover:bg-[#D4AF37] group-hover:text-white group-hover:border-[#D4AF37]">
            Find Deals
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
