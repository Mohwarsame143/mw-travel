import { Wifi, Globe, Smartphone, Signal } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface EsimCardProps {
  esim: {
    country: string;
    data: string;
    validity: string;
    price: number;
  };
}

export function EsimCard({ esim }: EsimCardProps) {
  return (
    <Card className="hover:shadow-md transition-all border-t-4 border-t-[#D4AF37]">
      <CardContent className="p-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-3">
            <div className="bg-[#F8FAFC] p-3 rounded-full">
              <Globe className="h-6 w-6 text-[#0F172A]" />
            </div>
            <h3 className="text-xl font-bold text-[#0F172A]">{esim.country}</h3>
          </div>
          <p className="text-2xl font-bold text-[#0F172A]">${esim.price}</p>
        </div>
        
        <div className="space-y-4 mb-6">
          <div className="flex justify-between items-center text-sm border-b pb-2">
            <span className="text-[#64748B] flex items-center">
              <Wifi className="h-4 w-4 mr-2 text-[#D4AF37]" /> Data
            </span>
            <span className="font-semibold">{esim.data}</span>
          </div>
          <div className="flex justify-between items-center text-sm border-b pb-2">
            <span className="text-[#64748B] flex items-center">
              <Signal className="h-4 w-4 mr-2 text-[#D4AF37]" /> Validity
            </span>
            <span className="font-semibold">{esim.validity}</span>
          </div>
        </div>
        
        <Button className="w-full bg-[#0F172A] hover:bg-[#334155] text-white">Buy Now</Button>
      </CardContent>
    </Card>
  );
}
