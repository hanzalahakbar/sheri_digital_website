import Link from "next/link";
import Image from "next/image";
import { Facebook, Twitter, Linkedin, MessageCircle, Send, Phone } from "lucide-react";
import { categories } from "@/data/categories";

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: MessageCircle, href: "https://wa.me/923352134788", label: "WhatsApp" },
  { icon: Send, href: "#", label: "Telegram" },
];

export function Footer() {
  const half = Math.ceil(categories.length / 2);
  const col1 = categories.slice(0, half);
  const col2 = categories.slice(half);

  return (
    <footer className="bg-surface border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link href="/">
              <Image
                src="/logo.webp"
                alt="Sheri Digital Store"
                width={160}
                height={45}
                loading="lazy"
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-sm text-muted mt-3 leading-relaxed">
              Pakistan&apos;s trusted marketplace for premium digital subscriptions
              and services since 2021.
            </p>
            <div className="flex items-center gap-3 mt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-elevated rounded-lg hover:bg-gold/10 hover:text-gold transition-all"
                  aria-label={social.label}
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Categories Col 1 */}
          <div>
            <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold mb-4">
              Categories
            </h3>
            <ul className="space-y-2">
              {col1.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/product-category/${cat.slug}`}
                    className="text-sm text-muted hover:text-gold transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories Col 2 */}
          <div>
            <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold mb-4">
              More Categories
            </h3>
            <ul className="space-y-2">
              {col2.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/product-category/${cat.slug}`}
                    className="text-sm text-muted hover:text-gold transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+923352134788"
                  className="flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors"
                >
                  <Phone size={14} />
                  +92 335 2134788
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/923352134788"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors"
                >
                  <MessageCircle size={14} />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@sheridigitalservices.store"
                  className="text-sm text-muted hover:text-gold transition-colors"
                >
                  info@sheridigitalservices.store
                </a>
              </li>
            </ul>
            <div className="mt-4">
              <Link href="/shop" className="text-sm text-muted hover:text-gold transition-colors">
                Shop
              </Link>
              <span className="text-border mx-2">|</span>
              <Link href="/about-us" className="text-sm text-muted hover:text-gold transition-colors">
                About
              </Link>
              <span className="text-border mx-2">|</span>
              <Link href="/contact" className="text-sm text-muted hover:text-gold transition-colors">
                Contact
              </Link>
              <span className="text-border mx-2">|</span>
              <Link href="/blog" className="text-sm text-muted hover:text-gold transition-colors">
                Blog
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted" suppressHydrationWarning>
            &copy; {new Date().getFullYear()} Sheri Digital Store. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs text-muted">
            <span className="px-2 py-1 bg-elevated rounded">JazzCash</span>
            <span className="px-2 py-1 bg-elevated rounded">EasyPaisa</span>
            <span className="px-2 py-1 bg-elevated rounded">Bank Transfer</span>
            <span className="px-2 py-1 bg-elevated rounded">WhatsApp Pay</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
