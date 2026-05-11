import { Shield, Clock, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface VisaCardProps {
  country: {
    name: string;
    continent: string;
    type: string;
    processingTime: string;
  };
}

export function VisaCard({ country }: VisaCardProps) {
  return (
    <Card className="hover:border-[#D4AF37] transition-colors">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-xl">{country.name}</CardTitle>
            <CardDescription>{country.continent}</CardDescription>
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {country.type}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 mb-6 text-sm text-[#64748B]">
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-2 text-[#D4AF37]" />
            <span>Processing: {country.processingTime}</span>
          </div>
          <div className="flex items-center">
            <FileText className="h-4 w-4 mr-2 text-[#D4AF37]" />
            <span>Document Checklist Available</span>
          </div>
          <div className="flex items-center">
            <Shield className="h-4 w-4 mr-2 text-[#D4AF37]" />
            <span>Expert Review Included</span>
          </div>
        </div>
        <Button className="w-full" variant="outline">View Requirements</Button>
      </CardContent>
    </Card>
  );
}
