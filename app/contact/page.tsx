import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Phone, MessageCircle, Mail, Facebook, Twitter, Linkedin, Send } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Sheri Digital Store via WhatsApp, phone, or email.",
};

const contacts = [
  { icon: Phone, label: "Phone", value: "+92 335 2134788", href: "tel:+923352134788" },
  { icon: MessageCircle, label: "WhatsApp", value: "+92 335 2134788", href: "https://wa.me/923352134788" },
  { icon: Mail, label: "Email", value: "info@sheridigitalservices.store", href: "mailto:info@sheridigitalservices.store" },
];

const socials = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: MessageCircle, href: "https://wa.me/923352134788", label: "WhatsApp" },
  { icon: Send, href: "#", label: "Telegram" },
];

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted mb-8">
        <Link href="/" className="hover:text-gold transition-colors">Home</Link>
        <ChevronRight size={14} />
        <span className="text-white">Contact</span>
      </nav>

      <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold mb-8">
        Get in <span className="text-gold">Touch</span>
      </h1>

      {/* Map */}
      <div className="w-full h-[300px] rounded-2xl overflow-hidden border border-border mb-10">
        <iframe
          src="https://www.openstreetmap.org/export/embed.html?bbox=67.0%2C24.85%2C67.1%2C24.95&layer=mapnik"
          className="w-full h-full border-0 grayscale invert opacity-80"
          loading="lazy"
          title="Location Map"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact form */}
        <GlassCard className="p-6">
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold mb-6">
            Send us a Message
          </h2>
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted mb-1 block">First Name</label>
                <input
                  type="text"
                  className="w-full bg-elevated border border-border rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-muted focus:outline-none focus:border-gold/40 transition-colors"
                  placeholder="John"
                />
              </div>
              <div>
                <label className="text-sm text-muted mb-1 block">Last Name</label>
                <input
                  type="text"
                  className="w-full bg-elevated border border-border rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-muted focus:outline-none focus:border-gold/40 transition-colors"
                  placeholder="Doe"
                />
              </div>
            </div>
            <div>
              <label className="text-sm text-muted mb-1 block">Email</label>
              <input
                type="email"
                className="w-full bg-elevated border border-border rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-muted focus:outline-none focus:border-gold/40 transition-colors"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="text-sm text-muted mb-1 block">Message</label>
              <textarea
                rows={5}
                className="w-full bg-elevated border border-border rounded-xl px-4 py-3 text-sm text-white placeholder:text-muted focus:outline-none focus:border-gold/40 transition-colors resize-none"
                placeholder="Your message..."
              />
            </div>
            <Button size="lg">Send Message</Button>
          </form>
        </GlassCard>

        {/* Contact info */}
        <div className="space-y-6">
          <GlassCard className="p-6">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold mb-4">
              Contact Info
            </h2>
            <div className="space-y-4">
              {contacts.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-elevated transition-colors"
                >
                  <div className="p-2 bg-gold/10 rounded-lg">
                    <c.icon size={18} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-muted">{c.label}</p>
                    <p className="text-sm font-medium">{c.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold mb-4">
              Follow Us
            </h2>
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-elevated rounded-xl hover:bg-gold/10 hover:text-gold transition-all"
                  aria-label={s.label}
                >
                  <s.icon size={20} />
                </a>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
