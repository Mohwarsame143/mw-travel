export default function PrivacyPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-4xl font-bold text-[#0F172A] mb-8 text-center">Privacy Policy</h1>
        
        <div className="bg-white p-8 rounded-2xl shadow-sm border space-y-6 text-[#64748B] leading-relaxed">
          <p className="text-sm text-gray-500">Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-2xl font-bold text-[#0F172A] mt-8 mb-4">1. Information We Collect</h2>
          <p>We collect information that you provide directly to us, such as when you subscribe to our newsletter, fill out a contact form, or interact with our search features. This may include your email address, name, and search preferences.</p>
          
          <h2 className="text-2xl font-bold text-[#0F172A] mt-8 mb-4">2. How We Use Your Information</h2>
          <p>We use the information we collect to operate our platform, improve your user experience, and communicate with you about travel deals and updates (if you have opted in). We do not sell your personal data to third parties.</p>
          
          <h2 className="text-2xl font-bold text-[#0F172A] mt-8 mb-4">3. Cookies and Tracking</h2>
          <p>We use cookies and similar tracking technologies to track activity on our Site and hold certain information. This helps us analyze traffic and properly track affiliate referrals to our partners.</p>
          
          <h2 className="text-2xl font-bold text-[#0F172A] mt-8 mb-4">4. Third-Party Links</h2>
          <p>Our Site contains links to third-party websites (our affiliate partners). Once you leave our Site, we are not responsible for the privacy practices or the content of those websites. We encourage you to review their respective privacy policies.</p>
        </div>
      </div>
    </div>
  );
}
