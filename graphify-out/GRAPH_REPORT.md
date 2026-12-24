# Graph Report - coderzweb-startup  (2026-12-24)

## Corpus Check
- 68 files · ~38,211 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .ico 1, .css 1)

## Summary
- 261 nodes · 460 edges · 20 communities (15 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5300bdda`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- home/index.tsx
- package.json
- LogoLoop.tsx
- Testimonials/index.tsx
- layout.tsx
- compilerOptions
- Pricing/index.tsx
- Features/index.tsx
- next
- Portfolio/index.tsx
- scripts
- useScrollReveal
- LiquidEther.tsx
- next.config.js
- brand.ts
- declarations.d.ts
- Pricing/index.tsx
- route.js

## God Nodes (most connected - your core abstractions)
1. `next` - 28 edges
2. `useScrollReveal()` - 26 edges
3. `react` - 16 edges
4. `compilerOptions` - 16 edges
5. `HomeSections()` - 14 edges
6. `react-icons` - 10 edges
7. `scripts` - 8 edges
8. `ClientLayout()` - 7 edges
9. `LogoLoop` - 6 edges
10. `lucide-react` - 6 edges

## Surprising Connections (you probably didn't know these)
- `AboutSectionOne()` --calls--> `useScrollReveal()`  [EXTRACTED]
  components/About/AboutSectionOne.tsx → lib/useScrollReveal.ts
- `Hero()` --calls--> `useScrollReveal()`  [EXTRACTED]
  components/Hero/index.tsx → lib/useScrollReveal.ts
- `techLogos` --calls--> `useScrollReveal()`  [EXTRACTED]
  components/TechLogos.tsx → lib/useScrollReveal.ts
- `AboutSectionTwo()` --calls--> `useScrollReveal()`  [EXTRACTED]
  components/About/AboutSectionTwo.tsx → lib/useScrollReveal.ts
- `Video()` --calls--> `useScrollReveal()`  [EXTRACTED]
  components/Video/index.tsx → lib/useScrollReveal.ts

## Import Cycles
- None detected.

## Communities (20 total, 5 thin omitted)

### Community 0 - "home/index.tsx"
Cohesion: 0.14
Nodes (18): Home(), metadata, serviceCatalogSchema, AboutSectionOne(), CAPABILITIES, PROOF_POINTS, FaqSchema(), Hero() (+10 more)

### Community 1 - "package.json"
Cohesion: 0.07
Nodes (38): dependencies, encoding@^0.1.14, eslint@8.33.0, eslint-config-next@13.1.6, @langchain/core@^0.3.78, next@^13.5.6, react@^18.2.0, react-dom@^18.2.0 (+30 more)

### Community 2 - "LogoLoop.tsx"
Cohesion: 0.31
Nodes (9): ANIMATION_CONFIG, cx(), LogoItem, LogoLoop, LogoLoopProps, toCssLength(), useAnimationLoop(), useImageLoader() (+1 more)

### Community 3 - "Testimonials/index.tsx"
Cohesion: 0.30
Nodes (6): getBlogData(), Blog(), SingleBlog(), getImagePath(), Author, Blog

### Community 4 - "layout.tsx"
Cohesion: 0.12
Nodes (14): metadata, poppins, RootLayout(), Providers(), Gtag(), ClientLayout(), Header(), menuData (+6 more)

### Community 5 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, forceConsistentCasingInFileNames, incremental, isolatedModules, jsx, lib (+10 more)

### Community 6 - "Pricing/index.tsx"
Cohesion: 0.33
Nodes (5): ChatBox(), ChatBox, Footer(), WhatsApp, react-icons

### Community 7 - "Features/index.tsx"
Cohesion: 0.29
Nodes (8): featuresData, Features(), getTags(), Props, SingleFeature(), lucide-react@^0.553.0, lucide-react, Feature

### Community 8 - "next"
Cohesion: 0.12
Nodes (9): ContactPage(), contactPageSchema, metadata, metadata, ErrorPage(), metadata, Breadcrumb(), Contact() (+1 more)

### Community 9 - "Portfolio/index.tsx"
Cohesion: 0.29
Nodes (7): Portfolio(), portfolioData, accentColors, categoryColors, SinglePortfolio(), techIcons, Portfolio

### Community 10 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, lint, lint:fix, postinstall, start, test

### Community 11 - "useScrollReveal"
Cohesion: 0.14
Nodes (14): AboutSectionTwo(), ModernFAQ(), SectionTitle(), ShinyTextProps, LogoLoop, techLogos, TechLogos(), getTestimonialData() (+6 more)

### Community 12 - "LiquidEther.tsx"
Cohesion: 0.22
Nodes (7): defaultColors, LiquidEther(), LiquidEtherProps, LiquidEtherWebGL, SimOptions, three@^0.180.0, three

### Community 19 - "Pricing/index.tsx"
Cohesion: 0.39
Nodes (5): Pricing(), OfferList(), PricingBox(), MARKUP_BY_KEY, parsePricing()

### Community 20 - "route.js"
Cohesion: 0.27
Nodes (8): dynamic, isRateLimited(), POST(), requestLog, ALLOWED_ROLES, sanitizeChatMessages(), @langchain/groq@^0.2.4, @langchain/groq

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `home/index.tsx`, `package.json`, `Testimonials/index.tsx`, `layout.tsx`, `Pricing/index.tsx`, `Portfolio/index.tsx`, `useScrollReveal`, `Pricing/index.tsx`, `route.js`?**
  _High betweenness centrality (0.367) - this node is a cross-community bridge._
- **Should `home/index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14492753623188406 - nodes in this community are weakly interconnected._
- **Why does `react` connect `useScrollReveal` to `home/index.tsx`, `package.json`, `LogoLoop.tsx`, `layout.tsx`, `Pricing/index.tsx`, `LiquidEther.tsx`, `Pricing/index.tsx`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07152496626180836 - nodes in this community are weakly interconnected._
- **Why does `useScrollReveal()` connect `useScrollReveal` to `home/index.tsx`, `Testimonials/index.tsx`, `Features/index.tsx`, `next`, `Portfolio/index.tsx`, `Pricing/index.tsx`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `layout.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11965811965811966 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._