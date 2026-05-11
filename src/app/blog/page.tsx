import { BlogCard } from "@/components/features/BlogCard";
import { blogPosts } from "@/lib/mock-data";

export default function BlogPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <div className="bg-[#0F172A] py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">MW Travel Blog</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">Travel tips, guides, and inspiration for your next adventure.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-1/4">
          <div className="bg-white p-6 rounded-xl border">
            <h3 className="font-bold text-[#0F172A] mb-4">Categories</h3>
            <ul className="space-y-2 text-[#64748B]">
              <li className="hover:text-[#D4AF37] cursor-pointer">Cheap Flights</li>
              <li className="hover:text-[#D4AF37] cursor-pointer">Visa Guides</li>
              <li className="hover:text-[#D4AF37] cursor-pointer">Travel Tips</li>
              <li className="hover:text-[#D4AF37] cursor-pointer">Hotels</li>
              <li className="hover:text-[#D4AF37] cursor-pointer">Digital Nomad</li>
              <li className="hover:text-[#D4AF37] cursor-pointer">Budget Travel</li>
            </ul>
          </div>
        </div>

        {/* Main Content */}
        <div className="w-full md:w-3/4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {blogPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
