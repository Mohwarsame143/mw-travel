export default function AboutPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-4xl font-bold text-[#0F172A] mb-8 text-center">About MW Travel</h1>
        
        <div className="bg-white p-8 rounded-2xl shadow-sm border space-y-6 text-[#64748B] leading-relaxed">
          <p>
            Welcome to MW Travel, your ultimate companion for exploring the world affordably and conveniently. We believe that travel should be accessible to everyone—whether you're a student studying abroad, a digital nomad, an immigrant visiting family, or a budget traveler seeking new adventures.
          </p>
          
          <h2 className="text-2xl font-bold text-[#0F172A] mt-8 mb-4">Our Mission</h2>
          <p>
            Our mission is to simplify the complex world of international travel. By aggregating the best deals on flights, hotels, car rentals, and eSIMs, we save you time and money. We also understand the administrative hurdles of crossing borders, which is why we provide comprehensive visa guides and checklists to make your journey as smooth as possible.
          </p>
          
          <h2 className="text-2xl font-bold text-[#0F172A] mt-8 mb-4">How We Work</h2>
          <p>
            MW Travel partners with industry-leading travel providers like Kiwi, Booking.com, Rentalcars, and Airalo to bring you a seamless booking experience. As an affiliate platform, we earn a small commission when you book through our links, at absolutely no extra cost to you. This enables us to maintain our platform and continue bringing you the best travel deals.
          </p>

          <div className="bg-[#F8FAFC] p-6 rounded-xl mt-8 border">
            <h3 className="font-bold text-[#0F172A] mb-2">The MW Travel Promise:</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>100% transparency in pricing and fees.</li>
              <li>Hand-picked, reliable travel partners.</li>
              <li>Commitment to user privacy and security.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
