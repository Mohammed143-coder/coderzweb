# Graph Report - coderzweb-startup  (2026-12-07)

## Corpus Check
- 66 files · ~38,693 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .ico 1, .css 1)

## Summary
- 256 nodes · 455 edges · 20 communities (14 shown, 6 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `90bc22f5`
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
- Testimonials/index.tsx
- LiquidEther.tsx
- next.config.js
- brand.ts
- declarations.d.ts
- app/page.tsx
- ShinyText.tsx

## God Nodes (most connected - your core abstractions)
1. `next` - 28 edges
2. `useScrollReveal()` - 26 edges
3. `HomeSections()` - 16 edges
4. `compilerOptions` - 16 edges
5. `react` - 16 edges
6. `react-icons` - 11 edges
7. `ClientLayout()` - 7 edges
8. `scripts` - 7 edges
9. `LogoLoop` - 6 edges
10. `lucide-react` - 6 edges

## Surprising Connections (you probably didn't know these)
- `Home()` --calls--> `HomeSections()`  [EXTRACTED]
  app/page.tsx → components/home/index.tsx
- `AboutSectionTwo()` --calls--> `useScrollReveal()`  [EXTRACTED]
  components/About/AboutSectionTwo.tsx → lib/useScrollReveal.ts
- `ModernFAQ()` --calls--> `useScrollReveal()`  [EXTRACTED]
  components/Common/ModernFAQ.jsx → lib/useScrollReveal.ts
- `Testimonials()` --calls--> `useScrollReveal()`  [EXTRACTED]
  components/Testimonials/index.tsx → lib/useScrollReveal.ts
- `Video()` --calls--> `useScrollReveal()`  [EXTRACTED]
  components/Video/index.tsx → lib/useScrollReveal.ts

## Import Cycles
- None detected.

## Communities (20 total, 6 thin omitted)

### Community 0 - "home/index.tsx"
Cohesion: 0.14
Nodes (22): AboutSectionOne(), AboutSectionTwo(), ModernFAQ(), Hero(), TypeWriter(), AboutSectionTwo, Blog, Contact (+14 more)

### Community 1 - "package.json"
Cohesion: 0.06
Nodes (46): dependencies, encoding@^0.1.13, eslint@8.33.0, eslint-config-next@13.1.6, @langchain/core@^0.3.78, @langchain/groq@^0.2.4, next-sitemap@^4.2.3, next-themes@^0.2.1 (+38 more)

### Community 2 - "LogoLoop.tsx"
Cohesion: 0.31
Nodes (9): ANIMATION_CONFIG, cx(), LogoItem, LogoLoop, LogoLoopProps, toCssLength(), useAnimationLoop(), useImageLoader() (+1 more)

### Community 3 - "Testimonials/index.tsx"
Cohesion: 0.30
Nodes (6): getBlogData(), Blog(), SingleBlog(), getImagePath(), Author, Blog

### Community 4 - "layout.tsx"
Cohesion: 0.15
Nodes (12): metadata, poppins, RootLayout(), Providers(), Gtag(), ClientLayout(), Header(), menuData (+4 more)

### Community 5 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, forceConsistentCasingInFileNames, incremental, isolatedModules, jsx, lib (+10 more)

### Community 6 - "Pricing/index.tsx"
Cohesion: 0.20
Nodes (9): ChatBox(), ChatBox, Footer(), WhatsApp, Pricing(), OfferList(), PricingBox(), react-icons@^5.5.0 (+1 more)

### Community 7 - "Features/index.tsx"
Cohesion: 0.29
Nodes (8): featuresData, Features(), getTags(), Props, SingleFeature(), lucide-react@^0.553.0, lucide-react, Feature

### Community 8 - "next"
Cohesion: 0.09
Nodes (10): dynamic, ContactPage(), contactPageSchema, metadata, metadata, metadata, Breadcrumb(), Contact() (+2 more)

### Community 9 - "Portfolio/index.tsx"
Cohesion: 0.29
Nodes (7): Portfolio(), portfolioData, accentColors, categoryColors, SinglePortfolio(), techIcons, Portfolio

### Community 10 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, lint:fix, postinstall, start

### Community 11 - "Testimonials/index.tsx"
Cohesion: 0.44
Nodes (5): SectionTitle(), getTestimonialData(), Testimonials(), SingleTestimonial(), Testimonial

### Community 12 - "LiquidEther.tsx"
Cohesion: 0.29
Nodes (5): defaultColors, LiquidEther(), LiquidEtherProps, LiquidEtherWebGL, SimOptions

### Community 18 - "app/page.tsx"
Cohesion: 0.40
Nodes (4): Home(), metadata, serviceCatalogSchema, FaqSchema()

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `home/index.tsx`, `package.json`, `Testimonials/index.tsx`, `layout.tsx`, `Pricing/index.tsx`, `Portfolio/index.tsx`, `app/page.tsx`?**
  _High betweenness centrality (0.344) - this node is a cross-community bridge._
- **Should `home/index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13725490196078433 - nodes in this community are weakly interconnected._
- **Why does `react` connect `home/index.tsx` to `package.json`, `LogoLoop.tsx`, `layout.tsx`, `Pricing/index.tsx`, `LiquidEther.tsx`, `ShinyText.tsx`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05782312925170068 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `package.json` to `next`, `Pricing/index.tsx`, `Features/index.tsx`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `layout.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14624505928853754 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._