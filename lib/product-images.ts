// Maps product slugs to their image paths and brand colors
// Images sourced from sheridigitalstore.com + brand logos + gradient fallbacks

type ProductBrand = {
  image?: string;
  gradient: [string, string]; // [from, to] colors for gradient background
  textColor: string;
};

const brandMap: Record<string, ProductBrand> = {
  // AI Tools
  "chatgpt-plus-premium": { image: "/products/chatgpt.jpg", gradient: ["#10a37f", "#1a7f64"], textColor: "#ffffff" },
  "midjourney-premium": { image: "/products/midjourney.png", gradient: ["#0d1117", "#1a1f36"], textColor: "#ffffff" },
  "grammarly-premium": { image: "/products/grammarly.svg", gradient: ["#15c39a", "#0b8f6e"], textColor: "#ffffff" },
  "claude-pro-account": { image: "/products/claude.png", gradient: ["#d4a27f", "#c4956e"], textColor: "#1a1a1a" },
  "gemini-advanced": { image: "/products/gemini.png", gradient: ["#4285f4", "#1a73e8"], textColor: "#ffffff" },
  "copilot-pro": { image: "/products/copilot.png", gradient: ["#1f2328", "#0d1117"], textColor: "#ffffff" },
  "jasper-ai-premium": { image: "/products/jasper.png", gradient: ["#f43f5e", "#e11d48"], textColor: "#ffffff" },
  "perplexity-pro": { image: "/products/perplexity.png", gradient: ["#20b2aa", "#008b8b"], textColor: "#ffffff" },

  // VPN
  "nordvpn-premium": { image: "/products/nordvpn.svg", gradient: ["#4687ff", "#3366cc"], textColor: "#ffffff" },
  "expressvpn-premium": { image: "/products/express-vpn.png", gradient: ["#da3940", "#b22d33"], textColor: "#ffffff" },
  "surfshark-vpn": { image: "/products/surfshark.png", gradient: ["#178fe1", "#1267a8"], textColor: "#ffffff" },
  "cyberghost-vpn": { image: "/products/cyberghost.png", gradient: ["#fdc738", "#e6b400"], textColor: "#1a1a1a" },
  "mullvad-vpn": { image: "/products/mullvad.png", gradient: ["#294a6b", "#1e3a5f"], textColor: "#ffffff" },

  // Streaming
  "netflix-premium-4k": { image: "/products/netflix.png", gradient: ["#e50914", "#b20710"], textColor: "#ffffff" },
  "disney-plus-premium": { image: "/products/disney-plus.png", gradient: ["#113ccf", "#0e2eb3"], textColor: "#ffffff" },
  "amazon-prime-video": { image: "/products/amazon-prime.png", gradient: ["#00a8e1", "#0088c2"], textColor: "#ffffff" },
  "hbo-max-premium": { image: "/products/hbo.png", gradient: ["#6027b0", "#4a1d8c"], textColor: "#ffffff" },
  "crunchyroll-premium": { image: "/products/crunchyroll.png", gradient: ["#f47521", "#d4621a"], textColor: "#ffffff" },
  "youtube-premium-account": { image: "/products/youtube.png", gradient: ["#ff0000", "#cc0000"], textColor: "#ffffff" },

  // Study
  "coursera-plus-annual": { image: "/products/coursera.png", gradient: ["#0056d2", "#0044a8"], textColor: "#ffffff" },
  "skillshare-premium": { image: "/products/skillshare.png", gradient: ["#00ff84", "#00cc6a"], textColor: "#1a1a1a" },
  "udemy-business": { image: "/products/udemy.png", gradient: ["#a435f0", "#8b2cc8"], textColor: "#ffffff" },
  "duolingo-super": { image: "/products/duolingo.png", gradient: ["#58cc02", "#48a802"], textColor: "#ffffff" },
  "scribd-premium": { image: "/products/scribd.png", gradient: ["#1a6cff", "#1456cc"], textColor: "#ffffff" },
  "chegg-study-premium": { image: "/products/chegg.png", gradient: ["#f27e27", "#d06820"], textColor: "#ffffff" },
  "brilliant-premium": { image: "/products/brilliant.png", gradient: ["#1d1d1b", "#333330"], textColor: "#ffffff" },

  // Social Media
  "linkedin-premium-business": { image: "/products/linkedin.png", gradient: ["#0077b5", "#005e93"], textColor: "#ffffff" },
  "linkedin-premium-career": { image: "/products/linkedin.png", gradient: ["#0077b5", "#005e93"], textColor: "#ffffff" },
  "linkedin-learning": { image: "/products/linkedin.png", gradient: ["#0077b5", "#005e93"], textColor: "#ffffff" },
  "instagram-growth-tool": { image: "/products/instagram.png", gradient: ["#e1306c", "#c2185b"], textColor: "#ffffff" },

  // Graphic Design
  "canva-pro-premium": { image: "/products/canva.png", gradient: ["#7d2ae8", "#6420b0"], textColor: "#ffffff" },
  "adobe-creative-cloud": { image: "/products/adobe.webp", gradient: ["#ff0000", "#cc0000"], textColor: "#ffffff" },
  "figma-professional": { image: "/products/figma.png", gradient: ["#a259ff", "#8240cc"], textColor: "#ffffff" },
  "envato-elements": { image: "/products/envato.webp", gradient: ["#82b541", "#6a9435"], textColor: "#ffffff" },
  "remove-bg-premium": { image: "/products/removebg.png", gradient: ["#2563eb", "#1d4ed8"], textColor: "#ffffff" },

  // Antivirus
  "norton-360-premium": { image: "/products/norton.png", gradient: ["#fdc738", "#e6b400"], textColor: "#1a1a1a" },
  "kaspersky-total-security": { image: "/products/kaspersky.svg", gradient: ["#006d5c", "#005a4c"], textColor: "#ffffff" },
  "malwarebytes-premium": { image: "/products/malwarebytes.png", gradient: ["#0063c6", "#004fa0"], textColor: "#ffffff" },
  "bitdefender-total-security": { image: "/products/bitdefender.png", gradient: ["#ed1c24", "#c4171e"], textColor: "#ffffff" },

  // Windows / Office
  "windows-11-pro-key": { image: "/products/windows.png", gradient: ["#0078d4", "#0060aa"], textColor: "#ffffff" },
  "microsoft-office-365": { image: "/products/microsoft-office.png", gradient: ["#d83b01", "#b33200"], textColor: "#ffffff" },
  "windows-10-pro-key": { image: "/products/windows.png", gradient: ["#0078d4", "#0060aa"], textColor: "#ffffff" },
  "microsoft-office-2021": { image: "/products/microsoft-office.png", gradient: ["#d83b01", "#b33200"], textColor: "#ffffff" },
  "visual-studio-pro": { image: "/products/visual-studio.png", gradient: ["#5c2d91", "#4a2476"], textColor: "#ffffff" },

  // Cloud Storage
  "google-one-2tb": { image: "/products/google-one.svg", gradient: ["#4285f4", "#3367d6"], textColor: "#ffffff" },
  "dropbox-plus": { image: "/products/dropbox.png", gradient: ["#0061fe", "#004fcc"], textColor: "#ffffff" },
  "icloud-plus-2tb": { image: "/products/icloud.png", gradient: ["#3b82f6", "#2563eb"], textColor: "#ffffff" },

  // Music
  "spotify-premium-account": { image: "/products/spotify.png", gradient: ["#1db954", "#179443"], textColor: "#ffffff" },
  "apple-music-account": { image: "/products/apple-music.png", gradient: ["#fc3c44", "#d4333a"], textColor: "#ffffff" },
  "tidal-hifi-plus": { image: "/products/tidal.svg", gradient: ["#000000", "#1a1a1a"], textColor: "#ffffff" },

  // Gaming
  "xbox-game-pass-ultimate": { image: "/products/xbox.png", gradient: ["#107c10", "#0e6a0e"], textColor: "#ffffff" },
  "ps-plus-premium": { image: "/products/playstation.png", gradient: ["#003791", "#002a73"], textColor: "#ffffff" },
  "steam-wallet-5000": { image: "/products/steam.png", gradient: ["#1b2838", "#141d27"], textColor: "#ffffff" },

  // Productivity
  "notion-team-plan": { image: "/products/notion.png", gradient: ["#000000", "#191919"], textColor: "#ffffff" },
  "todoist-pro": { image: "/products/todoist.png", gradient: ["#e44332", "#c4382a"], textColor: "#ffffff" },

  // Website Development
  "custom-website-development": { gradient: ["#0ea5e9", "#0284c7"], textColor: "#ffffff" },
  "hosting-domain-package": { gradient: ["#6366f1", "#4f46e5"], textColor: "#ffffff" },

  // Lifetime Deals
  "canva-pro-lifetime": { image: "/products/canva.png", gradient: ["#7d2ae8", "#6420b0"], textColor: "#ffffff" },
  "grammarly-lifetime": { image: "/products/grammarly.svg", gradient: ["#15c39a", "#0b8f6e"], textColor: "#ffffff" },
  "nordvpn-lifetime": { image: "/products/nordvpn.svg", gradient: ["#4687ff", "#3366cc"], textColor: "#ffffff" },
  "office-365-lifetime": { image: "/products/microsoft-office.png", gradient: ["#d83b01", "#b33200"], textColor: "#ffffff" },
  "spotify-premium-lifetime": { image: "/products/spotify.png", gradient: ["#1db954", "#179443"], textColor: "#ffffff" },
  "netflix-premium-lifetime": { image: "/products/netflix.png", gradient: ["#e50914", "#b20710"], textColor: "#ffffff" },
};

export function getProductBrand(slug: string): ProductBrand {
  return brandMap[slug] || { gradient: ["#1a1a24", "#111118"], textColor: "#f5c518" };
}
