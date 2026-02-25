"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Upload, Loader2, Link as LinkIcon, X } from "lucide-react";
import { uploadProductImage } from "@/lib/admin-products";

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
}

export default function ImageUpload({ value, onChange }: ImageUploadProps) {
  const [tab, setTab] = useState<"upload" | "url">("upload");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Please select an image file");
      return;
    }

    setError("");
    setUploading(true);

    const { url, error } = await uploadProductImage(file);

    setUploading(false);

    if (error) {
      setError(error);
    } else if (url) {
      onChange(url);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div>
      {/* Tabs */}
      <div className="flex gap-1 mb-3">
        <button
          type="button"
          onClick={() => setTab("upload")}
          className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${
            tab === "upload"
              ? "bg-gold/15 text-gold border border-gold/30"
              : "bg-elevated text-muted border border-border hover:text-white"
          }`}
        >
          <Upload size={12} className="inline mr-1.5 -mt-0.5" />
          Upload
        </button>
        <button
          type="button"
          onClick={() => setTab("url")}
          className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${
            tab === "url"
              ? "bg-gold/15 text-gold border border-gold/30"
              : "bg-elevated text-muted border border-border hover:text-white"
          }`}
        >
          <LinkIcon size={12} className="inline mr-1.5 -mt-0.5" />
          Paste URL
        </button>
      </div>

      {/* Upload tab */}
      {tab === "upload" && (
        <div>
          {uploading ? (
            <div className="flex flex-col items-center justify-center py-8 border border-border rounded-xl bg-elevated">
              <Loader2 size={24} className="animate-spin text-gold mb-2" />
              <span className="text-sm text-muted">Uploading...</span>
            </div>
          ) : (
            <div
              onClick={() => fileInputRef.current?.click()}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              className="flex flex-col items-center justify-center py-8 border border-dashed border-border rounded-xl bg-elevated hover:border-gold/40 hover:bg-gold/5 transition-colors cursor-pointer"
            >
              <Upload size={24} className="text-muted mb-2" />
              <span className="text-sm text-muted">
                Drop an image here or click to browse
              </span>
              <span className="text-xs text-muted/50 mt-1">
                JPG, PNG, WebP up to 5MB
              </span>
            </div>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleInputChange}
            className="hidden"
          />
        </div>
      )}

      {/* URL tab */}
      {tab === "url" && (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g. https://example.com/image.jpg"
          className="w-full px-4 py-2.5 bg-elevated border border-border rounded-xl text-white text-sm placeholder:text-muted/50 focus:outline-none focus:border-gold/50 transition-colors"
        />
      )}

      {error && (
        <p className="text-xs text-red mt-2">{error}</p>
      )}

      {/* Preview */}
      {value && (
        <div className="mt-3 relative inline-block">
          <div className="relative w-32 h-32 rounded-xl overflow-hidden border border-border bg-elevated">
            <Image
              src={value}
              alt="Preview"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute -top-2 -right-2 w-5 h-5 bg-red rounded-full flex items-center justify-center hover:bg-red/80 transition-colors"
          >
            <X size={12} className="text-white" />
          </button>
        </div>
      )}
    </div>
  );
}
