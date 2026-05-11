import Link from "next/link";
import { Plane, Globe, MessageCircle, Share2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <Link href="/" className="flex items-center space-x-2 mb-4">
            <Plane className="h-6 w-6 text-[#D4AF37]" />
            <span className="text-xl font-bold">MW Travel</span>
          </Link>
          <p className="text-sm text-gray-400 mb-4">
            Your trusted partner for cheap flights, hotels, and seamless travel experiences worldwide.
          </p>
          <div className="flex space-x-4">
            <Link href="#" className="text-gray-400 hover:text-[#D4AF37]">
              <Globe className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-gray-400 hover:text-[#D4AF37]">
              <MessageCircle className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-gray-400 hover:text-[#D4AF37]">
              <Share2 className="h-5 w-5" />
            </Link>
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-lg mb-4 text-[#D4AF37]">Services</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link href="/flights" className="hover:text-white">Cheap Flights</Link></li>
            <li><Link href="/hotels" className="hover:text-white">Hotels</Link></li>
            <li><Link href="/cars" className="hover:text-white">Car Rentals</Link></li>
            <li><Link href="/esim" className="hover:text-white">eSIM Cards</Link></li>
            <li><Link href="/visa" className="hover:text-white">Visa Help</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-lg mb-4 text-[#D4AF37]">Company</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link href="/deals" className="hover:text-white">Travel Deals</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-lg mb-4 text-[#D4AF37]">Legal</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} MW Travel. All rights reserved.</p>
        <p className="mt-2 text-xs">MW Travel does not guarantee visa approval. Services are provided in partnership with affiliate providers.</p>
      </div>
    </footer>
  );
}
