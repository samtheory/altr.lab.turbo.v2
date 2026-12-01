export type DocReferenceMeta = {
  kind: "idea" | "inspired";
  label: string;
  href?: string;
};

const ORIGINAL: DocReferenceMeta = { kind: "idea", label: "Original" };

const magic = (path: string): DocReferenceMeta => ({
  kind: "inspired",
  label: "Magic UI",
  href: `https://magicui.design/docs/components/${path}`,
});

const aceternity = (path: string): DocReferenceMeta => ({
  kind: "inspired",
  label: "Aceternity",
  href: `https://ui.aceternity.com/components/${path}`,
});

const aceternityBlock = (path: string): DocReferenceMeta => ({
  kind: "inspired",
  label: "Aceternity",
  href: `https://ui.aceternity.com/blocks/${path}`,
});

const nextui = (): DocReferenceMeta => ({
  kind: "inspired",
  label: "NextUI",
});

const shadcnStudio = (): DocReferenceMeta => ({
  kind: "inspired",
  label: "Shadcn Studio",
  href: "https://shadcnstudio.com/components",
});

/**
 * Leaf-name → reference map from Docs feature ledgers
 * (Magic UI S0012, Aceternity S0013/S0014, NextUI S0006–S0011, Shadcn Studio S0004/S0005).
 * Unmapped kit surfaces resolve to Original via {@link referenceForSlug}.
 */
const BY_LEAF: Record<string, DocReferenceMeta> = {
  // —— Magic UI (apolyx-F0015) ——
  marquee: magic("marquee"),
  "bento-grid": magic("bento-grid"),
  "reveal-list": magic("animated-list"),
  "dock-bar": magic("dock"),
  "globe-arcs": magic("globe"),
  "social-quote-card": magic("tweet-card"),
  "orbit-ring": magic("orbiting-circles"),
  "magnify-lens": magic("lens"),
  "cursor-glow": magic("pointer"),
  "edge-fade-blur": magic("progressive-blur"),
  "dot-map": magic("dotted-map"),
  "beam-link": magic("animated-beam"),
  "border-glow": magic("border-beam"),
  "shine-frame": magic("shine-border"),
  "spotlight-card": magic("magic-card"),
  "glare-surface": magic("glare-hover"),
  "meteor-shower": magic("meteors"),
  "confetti-burst": magic("confetti"),
  "confetti-card": magic("confetti"),
  "particle-field": magic("particles"),
  "theme-morph-toggle": magic("animated-theme-toggler"),
  "blur-fade": magic("blur-fade"),
  "text-motion": magic("text-animate"),
  "typewriter-text": magic("typing-animation"),
  "line-shadow-text": magic("line-shadow-text"),
  "aurora-text": magic("aurora-text"),
  "clip-video-text": magic("video-text"),
  "number-ticker": magic("number-ticker"),
  "shimmer-text": magic("animated-shiny-text"),
  "gradient-flow-text": magic("animated-gradient-text"),
  "text-reveal": magic("text-reveal"),
  "scramble-text": magic("hyper-text"),
  "word-cycle": magic("word-rotate"),
  "scroll-velocity-text": magic("scroll-based-velocity"),
  "sparkle-text": magic("sparkles-text"),
  "morph-text": magic("morphing-text"),
  "spin-label": magic("spinning-text"),
  "text-highlight": magic("highlighter"),
  "flip-text": magic("text-3d-flip"),
  "browser-frame": magic("safari"),
  "phone-frame": magic("iphone"),
  "android-frame": magic("android"),
  "shimmer-button": magic("shimmer-button"),
  "ripple-button": magic("ripple-button"),
  "pattern-flicker-grid": magic("flickering-grid"),
  "pattern-pulse-grid": magic("animated-grid-pattern"),
  "pattern-retro-grid": magic("retro-grid"),
  "pattern-ripple": magic("ripple"),
  "pattern-dots": magic("dot-pattern"),
  "pattern-hex": magic("hexagon-pattern"),
  "pattern-stripes": magic("striped-pattern"),
  "pattern-light-rays": magic("light-rays"),
  "particle-drift": magic("floating-3d-particles"),
  "pattern-dither": magic("dither-field"),
  "file-tree": magic("file-tree"),
  "diff-viewer": magic("code-comparison"),
  "scroll-progress": magic("scroll-progress"),
  "gradient-glow-card": magic("neon-gradient-card"),
  "comic-text": magic("comic-text"),
  "kinetic-text": magic("kinetic-text"),
  "pixel-reveal": magic("pixel-image"),
  "pulse-button": magic("pulsating-button"),
  "magnet-button": magic("interactive-hover-button"),
  "progress-ring": magic("animated-circular-progress-bar"),
  "backlight-plate": magic("backlight"),
  "glyph-matrix": magic("glyph-matrix"),

  // —— Aceternity components (apolyx-F0016) ——
  "cube-field": aceternity("background-cubes-grid"),
  "hover-boxes": aceternity("background-boxes"),
  "mesh-gradient": aceternity("background-gradient"),
  "wave-field": aceternity("wavy-background"),
  "vortex-field": aceternity("vortex"),
  "lamp-glow": aceternity("lamp-effect"),
  "sparkle-field": aceternity("sparkles"),
  starfield: aceternity("shooting-stars-and-stars-background"),
  "spotlight-beam": aceternity("spotlight-new"),
  "glow-frame": aceternity("glowing-effect"),
  "hover-border": aceternity("hover-border-gradient"),
  "pin-3d": aceternity("3d-pin"),
  "direction-hover": aceternity("direction-aware-hover"),
  "hover-grid": aceternity("card-hover-effect"),
  "focus-cards": aceternity("focus-cards"),
  "cipher-card": aceternity("evervault-card"),
  "expand-card": aceternity("expandable-card"),
  "card-pack": aceternity("cards-free"),
  "reveal-card": aceternity("text-reveal-card"),
  "expand-grid": aceternity("layout-grid"),
  "canvas-reveal": aceternity("canvas-reveal-effect"),
  "pixel-canvas": aceternity("pixelated-canvas"),
  "svg-mask": aceternity("svg-mask-effect"),
  "sticky-scroll": aceternity("sticky-scroll-reveal"),
  "scroll-hero": aceternity("container-scroll-animation"),
  "parallax-gallery": aceternity("parallax-scroll"),
  "image-reel": aceternity("images-slider"),
  "image-compare": aceternity("compare"),
  "trace-beam": aceternity("tracing-beam"),
  "pointer-follow": aceternity("following-pointer"),
  "float-nav": aceternity("floating-navbar"),
  "mega-nav": aceternity("navbar-menu"),
  "app-sidebar": aceternity("sidebar"),
  "step-loader": aceternity("multi-step-loader"),
  "forge-loader": aceternity("image-generation-loader"),
  "vanish-input": aceternity("placeholders-and-vanish-input"),
  "link-peek": aceternity("link-preview"),
  dropzone: aceternity("file-upload"),
  timeline: aceternity("timeline"),
  "generate-text": aceternity("text-generate-effect"),
  "cipher-text": aceternity("encrypted-text"),
  "layout-flip": aceternity("layout-text-flip"),
  "testimonial-reel": aceternity("animated-testimonials"),

  // —— Aceternity blocks ——
  "testimonial-carousel-tall": aceternityBlock(
    "testimonials/testimonials-photo-carousel-tall",
  ),
  "testimonial-carousel": aceternityBlock(
    "testimonials/testimonials-photo-carousel",
  ),
  "testimonial-highlight": aceternityBlock(
    "testimonials/testimonials-with-centered-highlight",
  ),
  "testimonial-marquee-grid": aceternityBlock(
    "testimonials/testimonials-marquee-grid-boxed",
  ),
  "testimonial-drag-bg": aceternityBlock(
    "testimonials/testimonials-background-with-drag",
  ),
  "testimonial-masonry": aceternityBlock("testimonials/testimonials-masonry-grid"),
  "team-about-cards": aceternityBlock("team-sections/about-us-section-with-cards"),
  "team-timeline": aceternityBlock("team-sections/team-section-with-timeline-cards"),
  "team-avatars": aceternityBlock("team-sections/team-section-with-small-avatars"),
  "team-light": aceternityBlock("team-sections/team-section-with-light-background"),
  "team-scales": aceternityBlock("team-sections/team-section-with-scales"),
  "stats-grid": aceternityBlock("stats-sections/stats-with-grid-background"),
  "stats-ticker": aceternityBlock("stats-sections/stats-with-number-ticker"),
  "feature-motion-card": aceternityBlock("cards/feature-block-animated-card"),
  "faq-dashed": aceternityBlock("faqs/faqs-with-dashed-lines"),
  "faq-accordion": aceternityBlock(
    "faqs/frequently-asked-questions-with-accordion",
  ),
  "faq-backdrop": aceternityBlock("faqs/simple-faqs-with-background"),
  "empty-gallery": aceternityBlock("empty-states/empty-state-with-pictures"),
  "empty-cards": aceternityBlock("empty-states/empty-state-with-cards"),
  "empty-grid": aceternityBlock("empty-states/empty-state-vertical-grid"),
  "navbar-shadow": aceternityBlock("navbars/navbar-dark-shadow"),
  "text-blur-fade-block": aceternityBlock(
    "text-animations/text-animation-blur-fade-in",
  ),
  "text-flip-block": aceternityBlock("text-animations/text-animation-flipping-words"),
  "text-typewriter-block": aceternityBlock(
    "text-animations/text-animation-typewriter-effect",
  ),

  // —— NextUI-inspired waves (S0006–S0011) ——
  "password-rules": nextui(),
  "input-otp": nextui(),
  "subscribe-field": nextui(),
  "avatar-group": nextui(),
  "avatar-status": nextui(),
  "empty-state": nextui(),
  "price-badge": nextui(),
  "qr-badge": nextui(),
  stamp: nextui(),
  "sound-ring": nextui(),
  "marquee-card": nextui(),
  "count-up-card": nextui(),
  "folder-card": nextui(),
  "stack-cards": nextui(),
  "swipe-deck": nextui(),
  "metric-spark-card": nextui(),
  "story-quote": nextui(),
  "receipt-card": nextui(),
  "text-swap": nextui(),
  "doc-stack": nextui(),
  "admit-pass": nextui(),
  "activity-bars": nextui(),
  "flip-clock": nextui(),
  "pulse-card": nextui(),
  "conversation-shell": nextui(),
  "thinking-ring": nextui(),
  "thinking-wave": nextui(),
  "thinking-sparkle": nextui(),
  "thinking-bot": nextui(),
  "streaming-message": nextui(),
  "message-actions": nextui(),
  "reasoning-block": nextui(),
  "tool-call": nextui(),
  "trace-waterfall": nextui(),
  "task-checklist": nextui(),
  "terminal-output": nextui(),
  "sources-list": nextui(),
  "context-meter": nextui(),
  attachments: nextui(),
  "model-picker": nextui(),
  "mention-picker": nextui(),
  "slash-menu": nextui(),
  "rag-sources": nextui(),
  "agent-handoff": nextui(),
  "agent-memory": nextui(),
  "agent-question": nextui(),
  "agent-timeline": nextui(),
  "artifact-panel": nextui(),
  "background-tasks": nextui(),
  "browser-agent": nextui(),
  "checkpoint-rewind": nextui(),
  "cost-tracker": nextui(),
  "error-retry": nextui(),
  "guardrail-check": nextui(),
  "mcp-servers": nextui(),
  "model-arena": nextui(),
  "oauth-consent": nextui(),
  "plan-review": nextui(),
  "sandbox-preview": nextui(),
  "scheduled-trigger": nextui(),
  "secret-request": nextui(),
  "sql-query-card": nextui(),
  "staged-action": nextui(),
  "sub-agents": nextui(),
  "tool-approval": nextui(),
  "voice-agent": nextui(),
  "voice-orb": nextui(),

  // —— Shadcn Studio product-gate / popover waves ——
  accordion: shadcnStudio(),
  combobox: shadcnStudio(),
  select: shadcnStudio(),
  popover: shadcnStudio(),
  "radio-group": shadcnStudio(),
  pagination: shadcnStudio(),
  "data-grid": shadcnStudio(),
};

function leafOf(slug: string) {
  return slug.includes("/") ? slug.slice(slug.lastIndexOf("/") + 1) : slug;
}

/** Resolve attribution for a docs slug. Guides/indexes stay undefined. */
export function referenceForSlug(slug: string): DocReferenceMeta | undefined {
  if (
    !slug ||
    slug === "components" ||
    slug === "base" ||
    slug === "custom" ||
    slug === "background" ||
    slug === "motion" ||
    slug === "charts" ||
    slug === "forms/patterns" ||
    slug === "installation" ||
    slug === "theming" ||
    slug === "cli" ||
    slug === "primitives"
  ) {
    return undefined;
  }

  if (
    slug.startsWith("components/") ||
    slug.startsWith("blocks/") ||
    slug.startsWith("pages/") ||
    slug.startsWith("motion/") ||
    slug.startsWith("charts/")
  ) {
    return BY_LEAF[leafOf(slug)] ?? ORIGINAL;
  }

  return undefined;
}
