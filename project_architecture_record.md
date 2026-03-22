# Project Architecture Record

This document contains the exhaustive mapping of the Next.js frontend application structure, covering all routing logic, components, data stores, and functions.

## 1. Pages & Routing (`src/app/`)
The frontend is built using the Next.js App Router paradigm.

*   **`/` - Home Page (`src/app/page.tsx`)**
    *   **Export:** `export default function Home()`
    *   **Purpose:** The primary landing page featuring scroll-telling, hero assets, the `UniverseCanvas` backdrop, and direct CTA links to the Shop.
*   **`/about` - About Page (`src/app/about/page.tsx`)**
    *   **Export:** `export default function AboutPage()`
    *   **Purpose:** Static narrative routing describing the brand background or company ethos.
*   **`/contact` - Contact Page (`src/app/contact/page.tsx`)**
    *   **Export:** `export default function ContactPage()`
    *   **Purpose:** Customer support access point and contact forms.
*   **`/product/[id]` - Product Detail Page (`src/app/product/[id]/page.tsx`)**
    *   **Export:** `export default function ProductDetailPage()`
    *   **Purpose:** The dynamic PDP. It handles parameter-based routing (`[id]`) and renders the interactive 3D `ShoeModel` using React Three Fiber alongside sticky scrolly-telling copy and variant selectors.
*   **`/reviews` - Reviews Page (`src/app/reviews/page.tsx`)**
    *   **Export:** `export default function ReviewsPage()`
    *   **Purpose:** Renders the masonry grid layout of product testimonials and social proof blocks.
*   **`/shop` - Main Storefront (`src/app/shop/page.tsx`)**
    *   **Export:** `export default function ShopPage()`
    *   **Purpose:** Renders the main product grid, category filtering system, and utilizes framer-motion layout transitions.
*   **`/technology` - Technology Details (`src/app/technology/page.tsx`)**
    *   **Export:** `export default function TechnologyPage()`
    *   **Purpose:** Dedicated page explaining the technical specs and "kinetics" of the product offerings.
*   **Root Layout (`src/app/layout.tsx`)**
    *   **Export:** `export default function RootLayout({ children })`
    *   **Export:** `export const metadata: Metadata`
    *   **Purpose:** The global wrapper injecting `SmoothScroll` (Lenis), `ThemeProvider` (Dark/Light mode context), the `Header` navigation, and defining global SEO tags.

## 2. React Components (`src/components/`)
Reusable UI modules utilized across the application.

*   **`AnimatedTextReveal.tsx`**
    *   **Export:** `export default function AnimatedTextReveal()`
    *   **Purpose:** Wraps text in `framer-motion` variants to sequentially fade and slide words/characters into view on scroll.
*   **`GlassPanel.tsx`**
    *   **Export:** `export default function GlassPanel()`
    *   **Export:** `export function cn(...inputs: ClassValue[])`
    *   **Purpose:** Provides the underlying "optical glass" aesthetic container using CSS backdrop-filters. Also exports a generic `cn()` tailwind-merge utility for class concatenation.
*   **`Header.tsx`**
    *   **Export:** `export default function Header()`
    *   **Purpose:** Global sticky navigation bar rendering the brand logo, navigation links, and importing the `ThemeToggle`.
*   **`MagneticButton.tsx`**
    *   **Export:** `export default function MagneticButton()`
    *   **Purpose:** Advanced framer-motion interaction component that physically tracks and pulls towards user cursor movement.
*   **`SmoothScroll.tsx`**
    *   **Export:** `export default function SmoothScroll()`
    *   **Purpose:** Initializes and mounts Lenis smooth scrolling for high-refresh-rate wheel and trackpad physics site-wide.
*   **`ThemeProvider.tsx`**
    *   **Export:** `export function ThemeProvider()`
    *   **Export:** `export const useTheme = () => {}`
    *   **Purpose:** Context boundary for managing and persisting Light/Dark mode. Extracts context functionality via its own exposed `useTheme` hook.
*   **`ThemeToggle.tsx`**
    *   **Export:** `export default function ThemeToggle()`
    *   **Purpose:** Sits in the `Header` to switch between `dark`, `light`, and `system` preferences.
*   **`UniverseCanvas.tsx`**
    *   **Export:** `export default function UniverseCanvas()`
    *   **Purpose:** A background WebGL (React Three Fiber) canvas rendering ambient 3D particles/nodes.

## 3. Libraries, Data, and State (`src/lib/` & `src/hooks/`)
The foundational data layer and global state managers.

*   **`useCart.ts` (`src/hooks/useCart.ts`)**
    *   **Export:** `export function useCart()`
    *   **Purpose:** Global shopping cart logic state hook. Exposes methods like `addToCart(item)` and state variables like `isAdding`.
*   **`data.ts` (`src/lib/data.ts`)**
    *   **Export:** `export const MOCK_PRODUCTS: Product[]`
    *   **Purpose:** The temporary, hardcoded product catalog arrays holding pricing, mock IDs, and placeholder image URLs.
