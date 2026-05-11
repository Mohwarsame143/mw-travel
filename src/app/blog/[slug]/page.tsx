import Link from "next/link";
import { ArrowLeft, Calendar, User } from "lucide-react";

export default function BlogPostPage() {
  return (
    <div className="bg-white min-h-screen pb-16">
      <div className="bg-[#0F172A] py-16 text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="flex justify-center mb-6">
            <span className="bg-[#D4AF37] text-[#0F172A] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              Travel Tips
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            The Ultimate Guide to Finding Cheap Flights Worldwide
          </h1>
          <div className="flex items-center justify-center text-gray-400 text-sm space-x-6">
            <div className="flex items-center">
              <User className="h-4 w-4 mr-2" />
              MW Travel Team
            </div>
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              Oct 24, 2023
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-3xl -mt-8 relative z-10">
        <div className="bg-gray-200 w-full h-64 md:h-96 rounded-2xl shadow-xl mb-12 overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0F172A] to-blue-900 opacity-60" />
        </div>

        <article className="prose prose-lg max-w-none text-[#334155]">
          <p className="lead text-xl text-[#64748B] font-medium mb-8">
            Finding affordable flights doesn't have to be a full-time job. With the right tools and a bit of flexibility, you can save hundreds of dollars on your next international trip.
          </p>
          
          <h2 className="text-2xl font-bold text-[#0F172A] mt-8 mb-4">1. Be Flexible with Your Dates</h2>
          <p className="mb-6">
            Airline ticket prices vary greatly depending on the day of the week, time of year, and upcoming holidays. Flying during the middle of the week is generally cheaper than flying on a weekend.
          </p>

          <h2 className="text-2xl font-bold text-[#0F172A] mt-8 mb-4">2. Use Incognito Mode</h2>
          <p className="mb-6">
            Airlines and booking sites use cookies to track your searches. If a particular route is repeatedly searched, the site may increase the price to scare you into booking quickly. Always search in an incognito or private browsing window.
          </p>

          <h2 className="text-2xl font-bold text-[#0F172A] mt-8 mb-4">3. Book in Advance (But Not Too Far)</h2>
          <p className="mb-6">
            The sweet spot for booking international flights is generally between 2 to 8 months before your departure date. Booking at the very last minute often results in premium pricing for business travelers.
          </p>

          <div className="bg-[#F8FAFC] p-6 rounded-xl my-8 border-l-4 border-[#D4AF37]">
            <p className="font-medium text-[#0F172A] m-0">
              Pro Tip: Don't just search for round-trip tickets. Sometimes booking two separate one-way tickets on different airlines can be significantly cheaper.
            </p>
          </div>
        </article>

        <div className="mt-12 pt-8 border-t">
          <Link href="/blog" className="inline-flex items-center text-[#64748B] hover:text-[#D4AF37] transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to all posts
          </Link>
        </div>
      </div>
    </div>
  );
}
