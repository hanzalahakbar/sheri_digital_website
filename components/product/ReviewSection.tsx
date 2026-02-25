"use client";

import { useState } from "react";
import { StarRating } from "@/components/ui/StarRating";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import type { Product } from "@/types";

interface ReviewSectionProps {
  product: Product;
}

export function ReviewSection({ product }: ReviewSectionProps) {
  const [activeTab, setActiveTab] = useState<"description" | "reviews">("description");
  const [rating, setRating] = useState(0);

  return (
    <div className="mt-12">
      {/* Tabs */}
      <div className="flex gap-1 border-b border-border">
        <button
          onClick={() => setActiveTab("description")}
          className={`px-6 py-3 text-sm font-medium transition-colors cursor-pointer ${
            activeTab === "description"
              ? "text-gold border-b-2 border-gold"
              : "text-muted hover:text-white"
          }`}
        >
          Description
        </button>
        <button
          onClick={() => setActiveTab("reviews")}
          className={`px-6 py-3 text-sm font-medium transition-colors cursor-pointer ${
            activeTab === "reviews"
              ? "text-gold border-b-2 border-gold"
              : "text-muted hover:text-white"
          }`}
        >
          Reviews ({product.reviewCount})
        </button>
      </div>

      {/* Content */}
      <div className="pt-8">
        {activeTab === "description" ? (
          <div className="prose prose-invert max-w-none">
            <p className="text-muted leading-relaxed">{product.description}</p>
            {product.features.length > 0 && (
              <div className="mt-6">
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold mb-4">
                  Features
                </h3>
                <ul className="space-y-2">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-muted"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            {/* Rating summary */}
            <GlassCard className="p-6">
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-4xl font-bold text-gold">{product.rating}</p>
                  <StarRating rating={product.rating} size={16} className="mt-1" />
                  <p className="text-xs text-muted mt-1">
                    {product.reviewCount} reviews
                  </p>
                </div>
                <div className="flex-1 space-y-2">
                  {[5, 4, 3, 2, 1].map((star) => {
                    const percent = star === 5 ? 70 : star === 4 ? 20 : star === 3 ? 7 : 2;
                    return (
                      <div key={star} className="flex items-center gap-2">
                        <span className="text-xs text-muted w-3">{star}</span>
                        <div className="flex-1 h-2 bg-elevated rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gold rounded-full"
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted w-8">{percent}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </GlassCard>

            {/* Review form */}
            <GlassCard className="p-6">
              <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold mb-4">
                Be the first to review &ldquo;{product.name}&rdquo;
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-muted mb-2 block">
                    Your rating
                  </label>
                  <StarRating
                    rating={rating}
                    interactive
                    onChange={setRating}
                    size={24}
                  />
                </div>

                {["Value for money", "Durability", "Delivery speed"].map(
                  (criterion) => (
                    <div key={criterion}>
                      <label className="text-sm text-muted mb-2 block">
                        {criterion}
                      </label>
                      <StarRating
                        rating={0}
                        interactive
                        onChange={() => {}}
                        size={18}
                      />
                    </div>
                  )
                )}

                <div>
                  <label className="text-sm text-muted mb-2 block">
                    Your review
                  </label>
                  <textarea
                    rows={4}
                    className="w-full bg-elevated border border-border rounded-xl px-4 py-3 text-sm text-white placeholder:text-muted focus:outline-none focus:border-gold/40 transition-colors resize-none"
                    placeholder="Write your review here..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-muted mb-2 block">Pros</label>
                    <input
                      type="text"
                      className="w-full bg-elevated border border-border rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-muted focus:outline-none focus:border-gold/40 transition-colors"
                      placeholder="What did you like?"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-muted mb-2 block">Cons</label>
                    <input
                      type="text"
                      className="w-full bg-elevated border border-border rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-muted focus:outline-none focus:border-gold/40 transition-colors"
                      placeholder="What could be better?"
                    />
                  </div>
                </div>

                <Button size="md">Submit Review</Button>
              </div>
            </GlassCard>
          </div>
        )}
      </div>
    </div>
  );
}
