import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#0F172A] mb-4">Contact Us</h1>
          <p className="text-[#64748B] max-w-2xl mx-auto">Have a question or need assistance with your booking? Our support team is here to help you 24/7.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-2xl shadow-sm border">
            <h2 className="text-2xl font-bold text-[#0F172A] mb-6">Send us a message</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <Input placeholder="Your full name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <Input type="email" placeholder="you@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <Input placeholder="How can we help you?" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea 
                  className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F172A] focus-visible:ring-offset-2 min-h-[120px]"
                  placeholder="Write your message here..."
                />
              </div>
              <Button variant="accent" className="w-full">Submit Message</Button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="bg-[#0F172A] text-white p-8 rounded-2xl shadow-md">
              <h3 className="text-xl font-bold mb-6 text-[#D4AF37]">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Mail className="h-5 w-5 mr-4 text-[#D4AF37] mt-1" />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-gray-400">support@mwtravel.com</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Phone className="h-5 w-5 mr-4 text-[#D4AF37] mt-1" />
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className="text-gray-400">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 mr-4 text-[#D4AF37] mt-1" />
                  <div>
                    <p className="font-medium">Office</p>
                    <p className="text-gray-400">123 Travel Blvd, Suite 400<br />New York, NY 10001</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
