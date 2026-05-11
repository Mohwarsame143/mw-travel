import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface BlogCardProps {
  post: {
    title: string;
    category: string;
    date: string;
    excerpt: string;
  };
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <Link href="/blog/sample-post">
      <Card className="h-full hover:border-[#D4AF37] transition-all flex flex-col cursor-pointer">
        <div className="h-48 bg-gray-200 relative w-full overflow-hidden">
          {/* Placeholder for actual image */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] to-[#334155] opacity-90"></div>
        </div>
        <CardHeader className="flex-1">
          <div className="flex items-center justify-between text-xs text-[#64748B] mb-2">
            <span className="text-[#D4AF37] font-semibold">{post.category}</span>
            <span>{post.date}</span>
          </div>
          <CardTitle className="text-lg mb-2 line-clamp-2">{post.title}</CardTitle>
          <CardDescription className="line-clamp-3">{post.excerpt}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}
