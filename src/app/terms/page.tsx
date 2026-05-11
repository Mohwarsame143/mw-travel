export default function TermsPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-4xl font-bold text-[#0F172A] mb-8 text-center">Terms of Service</h1>
        
        <div className="bg-white p-8 rounded-2xl shadow-sm border space-y-6 text-[#64748B] leading-relaxed">
          <p className="text-sm text-gray-500">Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-2xl font-bold text-[#0F172A] mt-8 mb-4">1. Acceptance of Terms</h2>
          <p>By accessing and using the MW Travel website ("Site"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our Site.</p>
          
          <h2 className="text-2xl font-bold text-[#0F172A] mt-8 mb-4">2. Affiliate Relationships</h2>
          <p>MW Travel operates as an affiliate partner for various travel service providers (including but not limited to airlines, hotels, car rental agencies, and eSIM providers). When you click on links to various merchants on this site and make a purchase, this can result in this site earning a commission.</p>
          
          <h2 className="text-2xl font-bold text-[#0F172A] mt-8 mb-4">3. Visa Information</h2>
          <p>The visa information provided on MW Travel is for general guidance purposes only. We do not guarantee visa approval. Visa requirements can change without notice, and the final decision rests solely with the respective consulate or embassy. Users are responsible for verifying all requirements before applying.</p>
          
          <h2 className="text-2xl font-bold text-[#0F172A] mt-8 mb-4">4. Limitation of Liability</h2>
          <p>MW Travel acts only as a search and discovery platform. We are not a travel agency and do not process payments for flights, hotels, cars, or eSIMs directly. Any disputes regarding bookings must be resolved directly with the provider you booked with.</p>
        </div>
      </div>
    </div>
  );
}
