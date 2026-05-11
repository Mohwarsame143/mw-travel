"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";

export function Newsletter() {
  return (
    <section className="py-20 bg-[#0F172A] text-white">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <Mail className="h-12 w-12 mx-auto text-[#D4AF37] mb-6" />
        <h2 className="text-3xl font-bold mb-4">Never Miss a Travel Deal</h2>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
          Subscribe to our newsletter and get the latest flight discounts, hotel promotions, and travel tips delivered straight to your inbox.
        </p>
        <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
          <Input 
            type="email" 
            placeholder="Enter your email" 
            className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus-visible:ring-[#D4AF37]" 
          />
          <Button variant="accent" className="shrink-0">Subscribe</Button>
        </form>
        <p className="text-xs text-gray-500 mt-4">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
}
