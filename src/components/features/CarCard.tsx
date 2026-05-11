import Image from "next/image";
import { Users, Briefcase, Settings, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function CarCard() {
  return (
    <Card className="hover:border-[#D4AF37] transition-all cursor-pointer">
      <div className="p-4 relative h-40 w-full flex items-center justify-center bg-[#F8FAFC]">
        <Image
          src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=600&h=400"
          alt="Compact Car"
          fill
          className="object-contain p-4"
        />
      </div>
      <CardContent className="p-5 border-t">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-bold text-[#0F172A]">Economy</h3>
            <p className="text-sm text-[#64748B]">Toyota Yaris or similar</p>
          </div>
          <div className="text-right">
            <p className="text-xl font-bold text-[#0F172A]">$35</p>
            <p className="text-xs text-gray-500">/day</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3 mb-6 text-sm text-[#64748B]">
          <div className="flex items-center">
            <Users className="h-4 w-4 mr-2" />
            <span>4 Seats</span>
          </div>
          <div className="flex items-center">
            <Briefcase className="h-4 w-4 mr-2" />
            <span>2 Bags</span>
          </div>
          <div className="flex items-center">
            <Settings className="h-4 w-4 mr-2" />
            <span>Automatic</span>
          </div>
          <div className="flex items-center">
            <Zap className="h-4 w-4 mr-2" />
            <span>Electric/Gas</span>
          </div>
        </div>
        
        <Button className="w-full" variant="outline">Select Vehicle</Button>
      </CardContent>
    </Card>
  );
}
