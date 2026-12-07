import {
  referenceForSlug,
  type DocReferenceMeta,
} from "@/lib/doc-references";

export type { DocReferenceMeta };

export type DocStatus = "stable" | "beta" | "new";

export type DocItem = {
  title: string;
  /** Path under /docs ("" is the introduction). */
  slug: string;
  description: string;
  status?: DocStatus;
  /** Green tick in the sidebar when the kit surface passed its benchmark pass. */
  benchmarked?: boolean;
  reference?: DocReferenceMeta;
};

export type DocGroup = {
  title: string;
  items: DocItem[];
};

function withRef(item: DocItem): DocItem {
  const reference = item.reference ?? referenceForSlug(item.slug);
  return reference ? { ...item, reference } : item;
}

type DocItemOptions = {
  status?: DocStatus;
  benchmarked?: boolean;
};

function parseItemOptions(
  statusOrOpts?: DocStatus | DocItemOptions,
): DocItemOptions {
  if (statusOrOpts == null) return {};
  if (typeof statusOrOpts === "string") return { status: statusOrOpts };
  return statusOrOpts;
}

const component = (
  name: string,
  title: string,
  description: string,
  statusOrOpts?: DocStatus | DocItemOptions,
): DocItem => {
  const opts = parseItemOptions(statusOrOpts);
  return withRef({
    slug: `components/${name}`,
    title,
    description,
    status: opts.status,
    benchmarked: opts.benchmarked,
  });
};

const block = (
  name: string,
  title: string,
  description: string,
  statusOrOpts?: DocStatus | DocItemOptions,
): DocItem => {
  const opts = parseItemOptions(statusOrOpts);
  return withRef({
    slug: `blocks/${name}`,
    title,
    description,
    status: opts.status,
    benchmarked: opts.benchmarked,
  });
};

const page = (
  name: string,
  title: string,
  description: string,
  statusOrOpts?: DocStatus | DocItemOptions,
): DocItem => {
  const opts = parseItemOptions(statusOrOpts);
  return withRef({
    slug: `pages/${name}`,
    title,
    description,
    status: opts.status,
    benchmarked: opts.benchmarked,
  });
};

export const docsConfig: DocGroup[] = [
{
    title: "Getting started",
    items: [
      { slug: "", title: "Introduction", description: "What Apolyx is and how it is organised." },
      { slug: "installation", title: "Installation", description: "Monorepo workspace import or the apolyx CLI." },
      { slug: "theming", title: "Theming", description: "Three families × light / dark, tokens, and customization." },
      { slug: "cli", title: "CLI", description: "apolyx init, add, and list." },
    ],
  },
{
    title: "Foundations",
    items: [
      {
        slug: "primitives",
        title: "Primitives",
        description: "Slot, Portal, Presence, FocusScope, DismissableLayer, RovingFocus, and friends.",
      },
    ],
  },
{
    title: "Base",
    items: [
      {
        slug: "components",
        title: "All components",
        description: "Browse Base, Custom, and Background — open a card for docs and playground.",
      },
      component(
        "accordion",
        "Accordion",
        "Disclosure skins — default, outline, soft, separated, ghost, elevated.",
        { benchmarked: true },
      ),
      component(
        "alert",
        "Alert",
        "Inline status with soft, solid, outline, glass, and accent skins.",
        { benchmarked: true },
      ),
      component(
        "avatar",
        "Avatar",
        "Image with appearances, badge, DiceBear demos, and stable fallback initials.",
        { benchmarked: true },
      ),
      component(
        "avatar-group",
        "Avatar Group",
        "Overlapping avatars with appearance, cutout/ring stack, and hover lift.",
        { benchmarked: true },
      ),
      component(
        "avatar-status",
        "Avatar Status",
        "Avatar with presence status, appearance skins, and pulse.",
        { benchmarked: true },
      ),
      component(
        "badge",
        "Badge",
        "Status label with solid, soft, glass, accent skins, sizes, and dot.",
        { benchmarked: true },
      ),
      component(
        "button",
        "Button",
        "Actions with soft/glass/accent/elevated skins, icons, shiny, and status tones.",
        { benchmarked: true },
      ),
      component(
        "button-group",
        "Button Group",
        "Joined segments with dropdown and card menus that open under the group.",
        { benchmarked: true },
      ),
      component(
        "card",
        "Card",
        "Surface with soft/glass/elevated/accent skins, sizes, and interactive lift.",
        { benchmarked: true },
      ),
      component(
        "dialog",
        "Dialog",
        "Modal with skins, motion recipes, blur scrim, and AlertDialog.",
        { benchmarked: true },
      ),
      component(
        "dropdown-menu",
        "Dropdown Menu",
        "Menu with skins, sizes, motion recipes, and layout presets.",
        { benchmarked: true },
      ),
      component("empty-state", "Empty State", "Dashed empty surface with illustration, copy, and actions.", "new"),
      component("kbd", "Kbd", "Keyboard key hint."),
      component("popover", "Popover", "Interactive panel anchored to a trigger, with pop, slide, and fade motion."),
      component("progress", "Progress", "Determinate and indeterminate progress bar."),
      component("scroll-area", "Scroll Area", "Owned scrollport with token-styled scrollbars."),
      component("separator", "Separator", "Horizontal or vertical rule."),
      component("skeleton", "Skeleton", "Loading placeholder."),
      component("spinner", "Spinner", "Loading indicator with a screen-reader label."),
      component("tabs", "Tabs", "Tablist with automatic or manual activation."),
      component("text", "Text", "Text and Heading typography scale."),
      component("timeline", "Timeline", "Chronological events with progress, tones, and four layouts."),
      component(
        "toast",
        "Toast",
        "Configurable toast() API with positions, one-shot liquid motion, and ToastCustomizer.",
        { benchmarked: true },
      ),
      component("tooltip", "Tooltip", "Hover and focus hint with a shared delay."),
    ],
  },
{
    title: "Background",
    items: [
      component("cube-field", "Cube Field", "Cursor-ripple isometric cube grid background.", "new"),
      component("hover-boxes", "Hover Boxes", "Interactive box field that lights near the pointer.", "new"),
      component("mesh-gradient", "Mesh Gradient", "Soft animated mesh gradient plate.", "new"),
      component("wave-field", "Wave Field", "Layered sine-wave canvas background.", "new"),
      component("vortex-field", "Vortex Field", "Spiral particle vortex background.", "new"),
      component("lamp-glow", "Lamp Glow", "Top lamp wash for hero sections.", "new"),
      component("sparkle-field", "Sparkle Field", "Twinkling sparkle canvas background.", "new"),
      component("starfield", "Starfield", "Twinkling stars with shooting meteors.", "new"),
      component("particle-field", "Particle Field", "Lightweight drifting particle canvas.", "new"),
      component(
        "particle-drift",
        "Particle Drift",
        "Depth-scaled parallax particle drift (2D canvas).",
        "new",
      ),
      component("pattern-dither", "Pattern Dither", "Ordered dither noise background.", "new"),
      component("pattern-dots", "Pattern Dots", "SVG dot pattern background.", "new"),
      component("pattern-flicker-grid", "Pattern Flicker Grid", "Random cell flicker grid.", "new"),
      component("pattern-hex", "Pattern Hex", "Honeycomb stroke pattern.", "new"),
      component("pattern-light-rays", "Pattern Light Rays", "Rotating radial light rays.", "new"),
      component("pattern-pulse-grid", "Pattern Pulse Grid", "Traveling highlight on a grid.", "new"),
      component("pattern-retro-grid", "Pattern Retro Grid", "Perspective retro floor grid.", "new"),
      component("pattern-ripple", "Pattern Ripple", "Expanding ripple rings.", "new"),
      component("pattern-stripes", "Pattern Stripes", "Diagonal stripe fill.", "new"),
      component("spotlight-beam", "Spotlight Beam", "Page-scale top spotlight beam wash.", "new"),
    ],
  },
{
    title: "Forms",
    items: [
      component("field", "Field", "Labelled field with top, floating, and inline layouts, FieldSet, and counters."),
      component("input", "Input", "Single-line text field with sizes, variants, and native types."),
      component("input-group", "Input Group", "Input or textarea with icons, text, buttons, and toolbars inside one box."),
      component("password-input", "Password Input", "Password field with a show / hide toggle and a strength meter."),
      component("password-rules", "Password Rules", "Password field with an animated requirement checklist and meter.", "new"),
      component("number-input", "Number Input", "Number field with steppers, keyboard stepping, clamping, and Intl formatting."),
      component("input-otp", "Input OTP", "One-time-code entry with paste, SMS autofill, patterns, PIN masking, and resend chrome.", "new"),
      component("input-mask", "Input Mask", "Format-as-you-type input for phones, dates, cards, and custom patterns."),
      component("subscribe-field", "Subscribe Field", "Email signup with a live avatar stack and rolling join counter.", "new"),
      component("dropzone", "Dropzone", "Drag-and-drop file upload with single or multi file lists and progress.", "new"),
      component("select", "Select", "Listbox select with keyboard, typeahead, and Field wiring."),
      component("combobox", "Combobox", "Searchable select with filter input and empty state."),
      component("textarea", "Textarea", "Multi-line text field with variants and auto-resize."),
      component("checkbox", "Checkbox", "Tri-state checkbox."),
      component("radio-group", "Radio Group", "Accessible radio group with roving focus."),
      component("switch", "Switch", "On / off toggle with a draggable, stretchy thumb, SwitchField, and SwitchCard."),
      component("label", "Label", "Accessible form label."),
      {
        slug: "forms/patterns",
        title: "Form patterns",
        description:
          "Layouts, containers, flows, and feedback composed from native forms and React 19 actions.",
      },
    ],
  },
{
    title: "Navigation",
    items: [
      component("breadcrumb", "Breadcrumb", "Path to the current page."),
      component("navigation-menu", "Navigation Menu", "Top navigation with hover-intent panels."),
      component("nav-list", "Nav List", "Vertical sidebar navigation."),
      component("pagination", "Pagination", "Accessible pagination chrome and page-range helper."),
      component("sheet", "Sheet", "Drawer from any edge — left / right sidebars."),
    ],
  },
{
    title: "Data",
    items: [
      component("grid", "Grid", "Responsive CSS grid for cards and tiles."),
      component("list", "List", "Rows with leading, content, and trailing slots."),
      component("table", "Table", "Semantic data table with density and sticky header."),
      component(
        "data-grid",
        "DataGrid",
        "Virtualized grid with column ops, typed filters, and controlled views.",
      ),
    ],
  },
{
    title: "Motion",
    items: [
      { slug: "motion", title: "Overview", description: "Motion tokens and reduced-motion rules." },
      withRef({
        slug: "motion/fade-in",
        title: "FadeIn",
        description: "Opacity and rise entrance.",
      }),
      withRef({
        slug: "motion/stagger",
        title: "Stagger",
        description: "Staggered list entrance.",
      }),
      withRef({
        slug: "motion/pressable",
        title: "Pressable",
        description: "Press scale feedback.",
      }),
      withRef({
        slug: "motion/hover-lift",
        title: "HoverLift",
        description: "Lift on hover for fine pointers.",
      }),
    ],
  },
{
    title: "Charts",
    items: [
      { slug: "charts", title: "Overview", description: "ChartContainer, legend, tooltip, and config." },
      withRef({
        slug: "charts/line-chart",
        title: "Line Chart",
        description: "Line and area series on visx scales.",
      }),
      withRef({
        slug: "charts/bar-chart",
        title: "Bar Chart",
        description: "Grouped and stacked bars.",
      }),
    ],
  },
{
    title: "Custom",
    items: [
      component("activity-bars", "Activity Bars", "Segmented activity columns with a goal line.", "new"),
      component("admit-pass", "Admit Pass", "Ticket-style pass with tilt and glare.", "new"),
      component("aurora-text", "Aurora Text", "Gradient aurora filled headline.", "new"),
      component("beam-link", "Beam Link", "Animated SVG connector between two points.", "new"),
      component("bento-grid", "Bento Grid", "Responsive bento layout grid and tiles.", "new"),
      component("blur-fade", "Blur Fade", "Blur and rise entrance animation.", "new"),
      component("clip-video-text", "Clip Video Text", "Headline text masked with looping video.", "new"),
      component("border-glow", "Border Glow", "Card with traveling conic border.", "new"),
      component("attachments", "Attachments", "Composer attachment chips.", "new"),
      component("card-pack", "Card Pack", "Overlapping pack that fans on hover.", "new"),
      component("canvas-reveal", "Canvas Reveal", "Dot-matrix canvas that reveals content under the pointer.", "new"),
      component("cipher-card", "Cipher Card", "Hover matrix cipher overlay card.", "new"),
      component("cipher-text", "Cipher Text", "Decode-on-view cipher text.", "new"),
      component("direction-hover", "Direction Hover", "Overlay slides in from the pointer entry edge.", "new"),
      component("expand-card", "Expand Card", "Click-expand card with layout motion.", "new"),
      component("expand-grid", "Expand Grid", "Bento grid with click-to-expand cells.", "new"),
      component("focus-cards", "Focus Cards", "Sibling cards dim while one is focused.", "new"),
      component("generate-text", "Generate Text", "Word-by-word blur-in generate effect.", "new"),
      component("confetti-card", "Confetti Card", "Celebration count with raining icon pills.", "new"),
      component("context-meter", "Context Meter", "Context-window usage meter.", "new"),
      component("conversation-shell", "Conversation Shell", "App frame for an agent chat with composer.", "new"),
      component("count-up-card", "Count Up Card", "Vertical metrics conveyor that swells at the focus line.", "new"),
      component("diff-viewer", "Diff Viewer", "Unified diff panel for agent file edits.", "new"),
      component("doc-stack", "Doc Stack", "Stacked document card with fan-in profiles.", "new"),
      component("forge-loader", "Forge Loader", "Generative progress loader with cycling status.", "new"),
      component("float-nav", "Float Nav", "Scroll-hide floating pill navbar.", "new"),
      component("flip-clock", "Flip Clock", "Split-flap minutes and seconds clock.", "new"),
      component("flip-text", "Flip Text", "Letters that roll forward like cubes in a wave.", "new"),
      component("folder-card", "Folder Card", "Folder that opens on hover and fans out sheets.", "new"),
      component("glow-frame", "Glow Frame", "Soft bloom frame with optional traveling border.", "new"),
      component("globe-arcs", "Globe Arcs", "Dotted globe with animated city arcs.", "new"),
      component("hover-border", "Hover Border", "Rotating gradient border on hover.", "new"),
      component("hover-grid", "Hover Grid", "Linked hover highlight grid of cards.", "new"),
      component("image-compare", "Image Compare", "Before/after slider with keyboard support.", "new"),
      component("image-reel", "Image Reel", "Full-bleed image slider with keyboard arrows.", "new"),
      component("layout-flip", "Layout Flip", "Layout-id word flip between phrases.", "new"),
      component("link-peek", "Link Peek", "Hover/focus link preview card.", "new"),
      component("marquee", "Marquee", "Infinite horizontal or vertical scroll track.", "new"),
      component("marquee-card", "Marquee Card", "Alternating marquee tag rows above a short headline.", "new"),
      component("number-ticker", "Number Ticker", "Animated odometer number.", "new"),
      component("parallax-gallery", "Parallax Gallery", "Multi-column gallery with scroll parallax.", "new"),
      component("pin-3d", "Pin 3D", "Perspective pin marker that tilts on hover.", "new"),
      component("pixel-canvas", "Pixel Canvas", "Interactive pixel grid under the pointer.", "new"),
      component("ripple-button", "Ripple Button", "Click ripple feedback button.", "new"),
      component("reveal-card", "Reveal Card", "Hover wipe that reveals hidden content.", "new"),
      component("mega-nav", "Mega Nav", "Hover mega-menu marketing navbar.", "new"),
      component("mention-picker", "Mention Picker", "At-mention list for a chat composer.", "new"),
      component("app-sidebar", "App Sidebar", "Collapsible app sidebar with icon rail.", "new"),
      component("message-actions", "Message Actions", "Copy, regenerate, and feedback for a message.", "new"),
      component("metric-spark-card", "Metric Spark Card", "Metric tile with an animated SVG sparkline.", "new"),
      component("model-picker", "Model Picker", "Composer model switcher with reasoning effort.", "new"),
      component("pointer-follow", "Pointer Follow", "Labeled chip that follows the pointer.", "new"),
      component("price-badge", "Price Badge", "Price pill with glyph-by-glyph rolling animation and optional compare-at.", "new"),
      component("pulse-card", "Pulse Card", "Heart-rate summary with animated ECG.", "new"),
      component("qr-badge", "QR Badge", "QR matrix that dissolves into a scan badge and grows back.", "new"),
      component("rag-sources", "RAG Sources", "Retrieved RAG chunks with scores.", "new"),
      component("reasoning-block", "Reasoning Block", "Collapsible chain-of-thought panel.", "new"),
      component("receipt-card", "Receipt Card", "Service receipt that prints line-by-line.", "new"),
      component("scroll-hero", "Scroll Hero", "Device/hero frame that scales with scroll.", "new"),
      component("scroll-progress", "Scroll Progress", "Fixed viewport scroll progress bar.", "new"),
      component("shimmer-button", "Shimmer Button", "CTA with sliding highlight.", "new"),
      component("shimmer-text", "Shimmer Text", "Shimmering text sheen.", "new"),
      component("slash-menu", "Slash Menu", "Slash-command palette for a chat composer.", "new"),
      component("sound-ring", "Sound Ring", "Canvas ring of bars that pulses like an audio meter.", "new"),
      component("sources-list", "Sources List", "Cited sources under an assistant reply.", "new"),
      component("stack-cards", "Stack Cards", "Cycling stack — front card drops and tucks behind.", "new"),
      component("stamp", "Stamp", "Circle or square seal with orbiting caption and tick ring.", "new"),
      component("step-loader", "Step Loader", "Multi-step loading checklist with auto-advance.", "new"),
      component("sticky-scroll", "Sticky Scroll", "Sticky panel that updates through scroll sections.", "new"),
      component("story-quote", "Story Quote", "Testimonial quote with accent rise-in.", "new"),
      component("streaming-message", "Streaming Message", "Assistant message that streams word by word.", "new"),
      component("svg-mask", "Svg Mask", "Cursor-following SVG mask reveal.", "new"),
      component("swipe-deck", "Swipe Deck", "Draggable swipe card deck.", "new"),
      component("task-checklist", "Task Checklist", "Agent task checklist with pending, running, done.", "new"),
      component("terminal-output", "Terminal Output", "Styled terminal log panel.", "new"),
      component("testimonial-reel", "Testimonial Reel", "Animated testimonial carousel.", "new"),
      component("text-highlight", "Text Highlight", "Marker that sweeps behind a phrase in view.", "new"),
      component("text-reveal", "Text Reveal", "Word or character blur-rise reveal.", "new"),
      component("trace-beam", "Trace Beam", "Scroll-linked vertical tracing beam.", "new"),
      component("typewriter-text", "Typewriter Text", "Character-by-character typing.", "new"),
      component("vanish-input", "Vanish Input", "Cycling placeholders with vanish-on-submit.", "new"),
      component("word-cycle", "Word Cycle", "Rotating headline word.", "new"),
      component("text-swap", "Text Swap", "Perspective 3D swap between two phrases.", "new"),
      component("thinking-bot", "Thinking Bot", "Bot avatar with bouncing dots.", "new"),
      component("thinking-ring", "Thinking Ring", "Breathing dot ring with shimmering status label.", "new"),
      component("thinking-sparkle", "Thinking Sparkle", "Soft pulsing sparkle with status copy.", "new"),
      component("thinking-wave", "Thinking Wave", "Equalizer-style thinking bars with a status label.", "new"),
      component("agent-handoff", "Agent Handoff", "Specialist transfer card with context payload.", "new"),
      component("agent-memory", "Agent Memory", "Expandable drawer of learned agent memory rules.", "new"),
      component("agent-question", "Agent Question", "Clarifying question with selectable options.", "new"),
      component("agent-timeline", "Agent Timeline", "Vertical timeline of agent run events.", "new"),
      component("artifact-panel", "Artifact Panel", "Collapsible list of generated files and links.", "new"),
      component("background-tasks", "Background Tasks", "Background jobs with progress and status.", "new"),
      component("browser-agent", "Browser Agent", "Browser automation URL bar and screenshot chrome.", "new"),
      component("checkpoint-rewind", "Checkpoint Rewind", "Session checkpoints with code or chat restore.", "new"),
      component("cost-tracker", "Cost Tracker", "Token and cost usage breakdown meter.", "new"),
      component("error-retry", "Error Retry", "Failed step card with retry and dismiss.", "new"),
      component("guardrail-check", "Guardrail Check", "Safety and policy verification before an agent runs.", "new"),
      component("mcp-servers", "MCP Servers", "MCP server list with connect toggles.", "new"),
      component("model-arena", "Model Arena", "Side-by-side model reply comparison.", "new"),
      component("oauth-consent", "OAuth Consent", "Permission card for connecting an agent to an app.", "new"),
      component("plan-review", "Plan Review", "Approve, edit, or reject an agent plan.", "new"),
      component("sandbox-preview", "Sandbox Preview", "Code sandbox preview frame with status.", "new"),
      component("scheduled-trigger", "Scheduled Trigger", "Cron trigger card with enable and next run.", "new"),
      component("secret-request", "Secret Request", "Masked input to supply an API key or secret.", "new"),
      component("sql-query-card", "SQL Query Card", "SQL query with a results table.", "new"),
      component("staged-action", "Staged Action", "Preview a staged side-effect before confirm.", "new"),
      component("sub-agents", "Sub Agents", "Parallel sub-agent lanes with status.", "new"),
      component("tool-approval", "Tool Approval", "Approve or deny an agent tool with side effects.", "new"),
      component("voice-agent", "Voice Agent", "Voice assistant card with start and end call.", "new"),
      component("voice-orb", "Voice Orb", "Pulsing orb driven by a 0–1 voice level.", "new"),
      component("tool-call", "Tool Call", "Collapsible card for one agent tool call.", "new"),
      component(
        "trace-waterfall",
        "Trace Waterfall",
        "Live agent span waterfall with playhead, nested kinds, errors, and a detail panel.",
        "new",
      ),
    ],
  },
{
    title: "Blocks",
    items: [
      block("app-shelf", "App Shelf", "Horizontal shelf of app tiles.", "new"),
      block("creative-home-hero", "Creative Home Hero", "Bold creative landing hero.", "new"),
      block("dashboard-home", "Dashboard Home", "Marketing dashboard preview chrome.", "new"),
      block("design-results", "Design Results", "Masonry-ish design result cards.", "new"),
      block("hero-chat", "Hero Chat", "Hero with mini conversation preview.", "new"),
      block("hero-grid", "Hero Grid", "Hero on a blinking integrations grid.", "new"),
      block("hero-pill", "Hero Pill", "Centered hero with cycling headline pill.", "new"),
      block("hero-waitlist", "Hero Waitlist", "Hero with email join field.", "new"),
      block("launch-perks", "Launch Perks", "Launch offer perk chips.", "new"),
      block("leads-table", "Leads Table", "Presentational leads table.", "new"),
      block("moodboard-generator", "Moodboard Generator", "Palette swatches, prompt, and mood tiles.", "new"),
      block("pricing-tiers", "Pricing Tiers", "Three plans with monthly/annual toggle.", "new"),
      block("quote", "Quote", "Large testimonial quote block.", "new"),
      block(
        "testimonial-carousel-tall",
        "Testimonial Carousel Tall",
        "Tall photo column with quote carousel.",
        "new",
      ),
      block("testimonial-carousel", "Testimonial Carousel", "Compact photo and quote carousel.", "new"),
      block(
        "testimonial-highlight",
        "Testimonial Highlight",
        "Centered quote with avatar switcher.",
        "new",
      ),
      block(
        "testimonial-marquee-grid",
        "Testimonial Marquee Grid",
        "Dual marquee rows of quote cards.",
        "new",
      ),
      block(
        "testimonial-drag-bg",
        "Testimonial Drag Background",
        "Featured quote over draggable quote field.",
        "new",
      ),
      block("testimonial-masonry", "Testimonial Masonry", "Masonry grid of quote cards.", "new"),
      block("sign-in", "Sign In", "Email/password sign-in with OAuth buttons.", "new"),
      block("stats-grid", "Stats Grid", "Stats over a subtle grid background.", "new"),
      block("stats-ticker", "Stats Ticker", "Stats section composing NumberTicker.", "new"),
      block("feature-motion-card", "Feature Motion Card", "Animated marketing feature card.", "new"),
      block("faq-dashed", "FAQ Dashed", "FAQ list with dashed dividers.", "new"),
      block("faq-accordion", "FAQ Accordion", "FAQ section using Accordion.", "new"),
      block("faq-backdrop", "FAQ Backdrop", "FAQ over a decorative backdrop.", "new"),
      block("empty-gallery", "Empty Gallery", "Empty state with picture placeholders.", "new"),
      block("empty-cards", "Empty Cards", "Empty state with card placeholders.", "new"),
      block("empty-grid", "Empty Grid", "Vertical grid empty state.", "new"),
      block("navbar-shadow", "Navbar Shadow", "Dark shadow marketing navbar.", "new"),
      block("text-blur-fade-block", "Text Blur Fade Block", "Section with staggered BlurFade text.", "new"),
      block("text-flip-block", "Text Flip Block", "Section with WordCycle headline.", "new"),
      block("text-typewriter-block", "Text Typewriter Block", "Section with TypewriterText.", "new"),
      block("team", "Team", "Team member grid.", "new"),
      block("team-about-cards", "Team About Cards", "About copy plus team cards.", "new"),
      block("team-timeline", "Team Timeline", "Team members as timeline cards.", "new"),
      block("team-avatars", "Team Avatars", "Compact avatar team section.", "new"),
      block("team-light", "Team Light", "Airy light-background team section.", "new"),
      block("team-scales", "Team Scales", "Team cards that scale on hover.", "new"),
      block("the-shift", "The Shift", "Before/after comparison section.", "new"),
      block("usage-card", "Usage Card", "Usage meter card with optional breakdown.", "new"),
    ],
  },
{
    title: "Pages",
    items: [
      page(
        "settings",
        "Settings",
        "Account preferences page composed from Field, Switch, and Card.",
      ),
      page(
        "multi-step",
        "Multi-step onboarding",
        "Wizard flow with steps, validation, and progress.",
      ),
      page(
        "conversation",
        "Agent conversation",
        "Full chat shell with composer, messages, and chrome.",
        "new",
      ),
      page("sign-in", "Sign in", "Email/password auth screen with OAuth buttons.", "new"),
      page(
        "dashboard-home",
        "Dashboard home",
        "Marketing dashboard preview chrome as a full page.",
        "new",
      ),
      page(
        "creative-home",
        "Creative home",
        "Bold creative landing as a full-bleed page.",
        "new",
      ),
      page(
        "subscribe",
        "Subscribe",
        "Email capture with live join counter and avatars.",
        "new",
      ),
    ],
  },
];

export const allDocs: DocItem[] = docsConfig.flatMap((g) => g.items);

/** Shippable kit surfaces — not guides, indexes, or pattern galleries. */
export function isKitSurface(item: DocItem): boolean {
  if (
    item.slug === "components" ||
    item.slug === "motion" ||
    item.slug === "charts" ||
    item.slug === "forms/patterns"
  ) {
    return false;
  }
  return (
    item.slug.startsWith("components/") ||
    item.slug.startsWith("motion/") ||
    item.slug.startsWith("charts/")
  );
}

export function kitSurfaceCount(group?: DocGroup): number {
  const items = group ? group.items : allDocs;
  return items.filter(
    (item) =>
      isKitSurface(item) ||
      item.slug.startsWith("blocks/") ||
      item.slug.startsWith("pages/"),
  ).length;
}

export function findDoc(slug: string) {
  return allDocs.find((d) => d.slug === slug);
}

export function docHref(slug: string) {
  return slug ? `/docs/${slug}` : "/docs";
}

/** Content file (without extension) under src/content/docs. */
export function docFile(slug: string) {
  return slug || "index";
}

export function neighbours(slug: string) {
  const i = allDocs.findIndex((d) => d.slug === slug);
  return { prev: allDocs[i - 1], next: allDocs[i + 1] };
}
