import { ShieldCheck, Clock, CreditCard, HeadphonesIcon } from "lucide-react";

export function TrustBadges() {
  const badges = [
    { icon: <ShieldCheck className="h-8 w-8" />, title: "Secure Booking", desc: "Your data is protected" },
    { icon: <Clock className="h-8 w-8" />, title: "Best Price Guarantee", desc: "We match lower prices" },
    { icon: <CreditCard className="h-8 w-8" />, title: "Flexible Payments", desc: "Pay your way securely" },
    { icon: <HeadphonesIcon className="h-8 w-8" />, title: "24/7 Support", desc: "Here to help anytime" },
  ];

  return (
    <section className="py-12 bg-white border-y">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {badges.map((badge, idx) => (
            <div key={idx} className="flex flex-col items-center p-4">
              <div className="mb-4 text-[#D4AF37] bg-[#F8FAFC] p-4 rounded-full">
                {badge.icon}
              </div>
              <h4 className="font-semibold text-[#0F172A] mb-1">{badge.title}</h4>
              <p className="text-sm text-[#64748B]">{badge.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
