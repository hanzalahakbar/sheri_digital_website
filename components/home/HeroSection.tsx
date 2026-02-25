"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { CountdownTimer } from "@/components/ui/CountdownTimer";
import { ArrowRight, Sparkles } from "lucide-react";

export function HeroSection() {
  const [targetDate, setTargetDate] = useState<Date | null>(null);

  useEffect(() => {
    setTargetDate(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000));
  }, []);

  return (
    <section className="relative overflow-hidden">
      {/* Background hero image */}
      <Image
        src="/hero-banner.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-15"
        priority
      />
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-gold/5 via-background/80 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 relative">
        <div className="max-w-3xl mx-auto text-center">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold/10 border border-gold/20 rounded-full text-sm text-gold mb-6 animate-fade-in-up">
            <Sparkles size={14} />
            Trusted. Premium. Secure.
          </div>

          {/* Headline */}
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl md:text-5xl lg:text-6xl font-bold leading-tight animate-fade-in-up" style={{ animationDelay: "100ms" }}>
            Unlock{" "}
            <span className="text-gold">Premium Digital</span>{" "}
            Services
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-muted mt-4 max-w-xl mx-auto animate-fade-in-up" style={{ animationDelay: "200ms" }}>
            AI Tools, Graphic Design, Study Resources, LinkedIn Premium, VPNs,
            Streaming & More — at unbeatable prices.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8 animate-fade-in-up" style={{ animationDelay: "300ms" }}>
            <Link href="/shop">
              <Button as="span" size="lg">
                Shop Now
                <ArrowRight size={18} />
              </Button>
            </Link>
            <Link href="/shop">
              <Button as="span" variant="secondary" size="lg">
                View More
              </Button>
            </Link>
          </div>

          {/* Countdown */}
          <div className="mt-10 flex flex-col items-center gap-2 animate-fade-in-up" style={{ animationDelay: "400ms" }}>
            <p className="text-sm text-muted">Limited-time offers end in:</p>
            {targetDate && <CountdownTimer targetDate={targetDate} />}
          </div>
        </div>
      </div>
    </section>
  );
}
