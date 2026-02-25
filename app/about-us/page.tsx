import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Monitor, Share2, ShieldCheck, Award, Code, Globe } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Sheri Digital Store — Pakistan's trusted marketplace for premium digital subscriptions since 2021.",
};

const pillars = [
  { icon: ShieldCheck, title: "Digital Subscriptions", desc: "Premium subscriptions for AI, VPN, streaming, and productivity tools." },
  { icon: Monitor, title: "Windows / Office", desc: "Genuine license keys for Windows, Office, and professional software." },
  { icon: Share2, title: "Social Media", desc: "LinkedIn Premium, Instagram tools, and social media growth services." },
  { icon: Award, title: "Quality Service", desc: "24/7 WhatsApp support, instant delivery, and money-back warranty." },
];

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted mb-8">
        <Link href="/" className="hover:text-gold transition-colors">Home</Link>
        <ChevronRight size={14} />
        <span className="text-white">About Us</span>
      </nav>

      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl md:text-4xl font-bold mb-4">
          About <span className="text-gold">Sheri Digital Store</span>
        </h1>
        <p className="text-lg text-muted">
          A Digital Company which deals in Digital Subscriptions and Digital Services since 2021.
        </p>
      </div>

      {/* 4 Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {pillars.map((pillar) => (
          <GlassCard key={pillar.title} hover className="p-6 text-center">
            <div className="inline-flex p-3 bg-gold/10 rounded-xl mb-4">
              <pillar.icon size={28} className="text-gold" />
            </div>
            <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold mb-2">
              {pillar.title}
            </h3>
            <p className="text-sm text-muted">{pillar.desc}</p>
          </GlassCard>
        ))}
      </div>

      {/* About text */}
      <GlassCard className="p-8 mb-16 max-w-4xl mx-auto">
        <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold mb-4">
          Who We Are
        </h2>
        <div className="text-muted leading-relaxed space-y-4">
          <p>
            Sheri Digital Store is Pakistan&apos;s leading marketplace for premium digital subscriptions and services.
            Since 2021, we have been providing high-quality digital products at unbeatable prices to customers worldwide.
          </p>
          <p>
            Our mission is simple: make premium digital tools accessible to everyone. Whether you&apos;re a student
            needing Coursera access, a professional looking for LinkedIn Premium, or a creative seeking Adobe Creative
            Cloud — we&apos;ve got you covered at a fraction of the retail price.
          </p>
          <p>
            With 24/7 WhatsApp support, instant delivery, and a satisfaction warranty on every purchase, we&apos;ve
            built trust with thousands of satisfied customers across Pakistan and beyond.
          </p>
        </div>
      </GlassCard>

      {/* Services */}
      <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-center mb-8">
        What Services We <span className="text-gold">Provide</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <GlassCard hover className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gold/10 rounded-xl">
              <Code size={24} className="text-gold" />
            </div>
            <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold text-lg">
              Website Development
            </h3>
          </div>
          <p className="text-sm text-muted mb-4">
            Professional custom website development with modern UI/UX, responsive design, SEO optimization, and fast loading speeds.
          </p>
          <a
            href="https://wa.me/923352134788?text=Hi,%20I%27m%20interested%20in%20website%20development%20services."
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button size="sm">Order Now</Button>
          </a>
        </GlassCard>

        <GlassCard hover className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gold/10 rounded-xl">
              <Globe size={24} className="text-gold" />
            </div>
            <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold text-lg">
              Hosting & Domain
            </h3>
          </div>
          <p className="text-sm text-muted mb-4">
            Complete hosting and domain packages with cPanel, free SSL, unlimited bandwidth, and .com domain included.
          </p>
          <a
            href="https://wa.me/923352134788?text=Hi,%20I%27m%20interested%20in%20hosting%20and%20domain%20services."
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button size="sm">Order Now</Button>
          </a>
        </GlassCard>
      </div>
    </div>
  );
}
