import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Calendar, User, ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/blog-posts";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { categories } from "@/data/categories";

export const metadata: Metadata = {
  title: "Blog",
  description: "Read our latest articles on digital subscriptions, AI tools, VPNs, and more.",
};

export default function BlogPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted mb-8">
        <Link href="/" className="hover:text-gold transition-colors">Home</Link>
        <ChevronRight size={14} />
        <span className="text-white">Blog</span>
      </nav>

      <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold mb-8">
        Our <span className="text-gold">Blog</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Posts */}
        <div className="lg:col-span-2 space-y-6">
          {blogPosts.map((post) => (
            <GlassCard key={post.id} hover className="overflow-hidden">
              <div className="aspect-video bg-elevated flex items-center justify-center">
                <span className="text-4xl text-gold/20 font-bold">
                  {post.title.charAt(0)}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Badge variant="sale">{post.category}</Badge>
                  <div className="flex items-center gap-1 text-xs text-muted">
                    <Calendar size={12} />
                    {new Date(post.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted">
                    <User size={12} />
                    {post.author}
                  </div>
                </div>
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold mb-2">
                  {post.title}
                </h2>
                <p className="text-sm text-muted line-clamp-3">{post.excerpt}</p>
                <Link
                  href="#"
                  className="inline-flex items-center gap-1 text-sm text-gold mt-4 hover:underline"
                >
                  Continue reading <ArrowRight size={14} />
                </Link>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <GlassCard className="p-5">
            <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold mb-4">
              Categories
            </h3>
            <ul className="space-y-2">
              {categories.slice(0, 8).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/product-category/${cat.slug}`}
                    className="flex items-center justify-between text-sm text-muted hover:text-gold transition-colors"
                  >
                    <span>{cat.name}</span>
                    <span className="text-xs">({cat.productCount})</span>
                  </Link>
                </li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard className="p-5">
            <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold mb-4">
              Recent Posts
            </h3>
            <ul className="space-y-3">
              {blogPosts.slice(0, 4).map((post) => (
                <li key={post.id}>
                  <Link href="#" className="text-sm text-muted hover:text-gold transition-colors line-clamp-2">
                    {post.title}
                  </Link>
                  <p className="text-xs text-dim mt-0.5">
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </li>
              ))}
            </ul>
          </GlassCard>
        </aside>
      </div>
    </div>
  );
}
