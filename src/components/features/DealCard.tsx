import { Tag } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function DealCard() {
  return (
    <Card className="overflow-hidden border-2 border-[#D4AF37]/20 hover:border-[#D4AF37] transition-all">
      <div className="bg-[#0F172A] text-white px-4 py-2 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <Tag className="h-4 w-4 text-[#D4AF37]" />
          <span className="font-semibold text-sm">Flash Sale</span>
        </div>
        <span className="text-xs bg-[#D4AF37] text-[#0F172A] px-2 py-1 rounded font-bold">Ends in 24h</span>
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-bold mb-2">London to New York</h3>
        <p className="text-[#64748B] text-sm mb-4">Round trip • Direct • Includes 1 checked bag</p>
        <div className="flex justify-between items-end">
          <div>
            <p className="text-sm text-gray-500 line-through">$850</p>
            <p className="text-3xl font-bold text-[#0F172A]">$499</p>
          </div>
          <Button variant="accent">Book Now</Button>
        </div>
      </CardContent>
    </Card>
  );
}
