# Perle Noire Improvements Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement 6 critical improvements across Perle Noire: Lightbox accessibility, accessible mobile navigation menu, route-level SEO prerendering and dynamic social metadata, Playwright smoke tests, bundle code-splitting, and robust structured data for the sitemap.

**Architecture:** Refactor data flow so `src/data/collections.data.js` serves as the single structured source of truth for both runtime and Vite build plugins. Modernize modal and drawer focus traps with standard `inert` and cyclic tab trapping. Enhance Vite's build lifecycle to emit prerendered HTML files per route with tailored Open Graph and canonical tags, split vendor chunks, and add Playwright end-to-end smoke tests to safeguard against regressions.

**Tech Stack:** React 19, Vite 8, Framer Motion, React Router 7, Playwright Test, Node.js (ES modules).

**Spec:** `docs/superpowers/specs/2026-11-04-improvements-design.md`

## Global Constraints

- Preserve all existing UI design, styling, and animations.
- Maintain React 19 compatibility (e.g. native `inert` attribute support).
- Node.js scripts and Vite configuration must be valid ESM (`type: "module"`).
- Run commands on Windows via `cmd.exe /c` when invoking npm scripts if PowerShell script execution is restricted.

---

### Task 1: Sitemap Robustness & Structured Collections Data

**Files:**
- Create: `src/data/collections.data.js`
- Modify: `src/data/collections.js`
- Modify: `vite.config.js`

**Interfaces:**
- Produces: `src/data/collections.data.js` exporting `collectionsData` (array of raw collection objects with `slug`, `title`, `subtitle`, `description`, `tag`, `year`, `coverFile`, `images`, `details`, `credits`).
- Consumes in `src/data/collections.js`: imports `collectionsData` from `./collections.data.js`.
- Consumes in `vite.config.js`: imports `collectionsData` directly in Node ESM to generate `sitemap.xml` and validate slugs without regex.

- [ ] **Step 1: Create `src/data/collections.data.js`**

Extract the raw editorial collections array from `src/data/collections.js` into a dedicated file with no dependencies on `images.manifest.json` or `imageUrls.js`.

- [ ] **Step 2: Update `src/data/collections.js` to import `collectionsData`**

Replace the hardcoded `collections` array in `src/data/collections.js` with `import collectionsData from './collections.data.js'`.

- [ ] **Step 3: Update `vite.config.js` to import `collections.data.js` and validate slugs**

Remove the regex `matchAll(/^\s*slug:\s*'([^']+)'/gm)` in `vite.config.js`. Import `collectionsData` from `./src/data/collections.data.js`. Add validation that ensures every slug is a non-empty alphanumeric kebab-case string (`^[a-z0-9-]+$`) and unique; throw an error if invalid.

- [ ] **Step 4: Verify build generates sitemap correctly**

Run: `cmd.exe /c npm run build`  
Expected: Build passes, `dist/sitemap.xml` contains all collection URLs (`/coleccion/umbral-de-lucidez`, `/coleccion/amuleto`).

- [ ] **Step 5: Commit changes**

```bash
git add src/data/collections.data.js src/data/collections.js vite.config.js
git commit -m "refactor(seo): use structured collections data for sitemap and build validation"
```

---

### Task 2: Lightbox Accessibility & Focus Trap

**Files:**
- Modify: `src/components/Lightbox.jsx`
- Modify: `src/pages/CollectionDetail.jsx`

**Interfaces:**
- `Lightbox.jsx`: props `images`, `index`, `onClose`, `onStep`.
- Manages focus trap across `.lightbox__close`, `.lightbox__nav--prev`, `.lightbox__nav--next`.
- `CollectionDetail.jsx`: wraps main content in a container with `inert={lightboxIndex !== null ? true : undefined}`.

- [ ] **Step 1: Fix `dialogRef` container and focus trap in `Lightbox.jsx`**

Move `ref={dialogRef}` from `<m.figure>` to `<m.div className="lightbox" role="dialog" aria-modal="true" ref={dialogRef}>`.  
Update keydown handler to query focusable buttons inside `dialogRef.current` (`button:not([disabled])`).  
Implement circular tab handling:
- If `Shift + Tab` on the first button, focus the last button.
- If `Tab` (without Shift) on the last button, focus the first button.

- [ ] **Step 2: Add `inert` background handling in `CollectionDetail.jsx`**

In `CollectionDetail.jsx`, wrap the `<Navbar />`, `<main>`, and `<Footer />` elements inside a wrapper `div` that receives `inert={lightboxIndex !== null ? true : undefined}` while the lightbox is open. Keep `<Lightbox />` outside this inert container.

- [ ] **Step 3: Verify build and keyboard interaction**

Run: `cmd.exe /c npm run build`  
Expected: Successful build without syntax or lint errors.

- [ ] **Step 4: Commit changes**

```bash
git add src/components/Lightbox.jsx src/pages/CollectionDetail.jsx
git commit -m "fix(a11y): fix lightbox focus trap and mark background content as inert"
```

---

### Task 3: Accessible Mobile Navigation Menu

**Files:**
- Modify: `src/components/Navbar.jsx`
- Modify: `src/components/Navbar.css`

**Interfaces:**
- `Navbar.jsx`: exports default `Navbar` component.
- Handles focus trap and focus restoration when `menuOpen` is toggled.
- Applies `inert` or focus trapping to prevent keyboard tabbing outside the mobile drawer.

- [ ] **Step 1: Update `Navbar.jsx` with focus management and trap**

1. Create a `mobileMenuRef` for `#navbar-mobile-menu`.
2. When `menuOpen` transitions to `true`:
   - Store the previously active element (`toggleRef.current`).
   - Move focus to the first focusable link inside `#navbar-mobile-menu` (`mobileMenuRef.current?.querySelector('a')`).
   - Lock body scroll: `document.body.style.overflow = 'hidden'`.
3. While `menuOpen` is `true`:
   - Add a keydown listener for `Tab`: cycle between `toggleRef.current` and all links inside `mobileMenuRef.current`.
   - On `Escape`: close menu and return focus to `toggleRef.current`.
4. When `menuOpen` transitions to `false`:
   - Restore body scroll: `document.body.style.overflow = ''`.
   - Restore focus to `toggleRef.current`.
5. Set `aria-hidden={!menuOpen}` on the mobile menu container.

- [ ] **Step 2: Ensure CSS supports focus visibility in mobile menu**

Check `src/components/Navbar.css` to confirm focused links have appropriate focus indicators.

- [ ] **Step 3: Verify build**

Run: `cmd.exe /c npm run build`  
Expected: Build passes.

- [ ] **Step 4: Commit changes**

```bash
git add src/components/Navbar.jsx src/components/Navbar.css
git commit -m "fix(a11y): trap focus and manage focus lifecycle in mobile navigation menu"
```

---

### Task 4: Dynamic SEO & Build-Time Route HTML Prerendering

**Files:**
- Modify: `src/lib/meta.js`
- Modify: `src/pages/CollectionDetail.jsx`
- Modify: `src/pages/HomePage.jsx`
- Modify: `vite.config.js`

**Interfaces:**
- `usePageMeta(options)` in `src/lib/meta.js`: accepts `{ title, description, canonical, image, url }`. Updates `<title>`, `meta[name="description"]`, `link[rel="canonical"]`, `meta[property="og:*"]`, and `meta[name="twitter:*"]`.
- `seoPlugin()` in `vite.config.js`: in `generateBundle()`, reads `dist/index.html` template and emits `coleccion/${slug}/index.html` with injected meta tags for every collection in `collectionsData`.

- [ ] **Step 1: Update `src/lib/meta.js` to manage all SEO meta tags**

Refactor `usePageMeta` to support:
- `title`: page title string.
- `description`: meta description.
- `canonical`: canonical URL.
- `image`: og/twitter image URL.
- `url`: og:url.
Helper `updateMeta(selector, attribute, value)` to update or create DOM tags safely.

- [ ] **Step 2: Update `CollectionDetail.jsx` and `HomePage.jsx` to pass full meta options**

In `CollectionDetail.jsx`: pass collection title, description, canonical `/coleccion/${slug}`, and cover image URL.  
In `HomePage.jsx`: call `usePageMeta()` to reset all meta tags to root defaults.

- [ ] **Step 3: Implement route HTML generation in `vite.config.js`**

In `vite.config.js`, enhance `seoPlugin`:
- Read the emitted `index.html` source.
- For each collection in `collectionsData`:
  - Calculate its canonical URL (`${site}/coleccion/${collection.slug}`).
  - Resolve its cover image URL if available or fallback to `${site}/og/perle-noire.jpg`.
  - Replace title, description, canonical link, og:title, og:description, og:url, og:image, twitter:title, twitter:description, twitter:image with collection-specific values.
  - Emit file `coleccion/${collection.slug}/index.html`.

- [ ] **Step 4: Verify build outputs prerendered HTML files**

Run: `cmd.exe /c npm run build`  
Expected: `dist/coleccion/umbral-de-lucidez/index.html` and `dist/coleccion/amuleto/index.html` exist and contain the customized meta tags.

- [ ] **Step 5: Commit changes**

```bash
git add src/lib/meta.js src/pages/CollectionDetail.jsx src/pages/HomePage.jsx vite.config.js
git commit -m "feat(seo): prerender collection route HTML files and dynamically update social meta tags"
```

---

### Task 5: Performance Optimization & Code Splitting

**Files:**
- Modify: `src/App.jsx`
- Modify: `src/components/CustomCursor.jsx`
- Modify: `vite.config.js`

**Interfaces:**
- `App.jsx`: dynamically loads `Entrance` and `AmuletoIntro` using `React.lazy()`.
- `CustomCursor.jsx`: avoids unnecessary work / listener attachments on coarse pointer devices.
- `vite.config.js`: defines `manualChunks` to split vendor dependencies into separate cached bundles (`vendor-react`, `vendor-motion`).

- [ ] **Step 1: Lazy load `Entrance` and `AmuletoIntro` in `App.jsx`**

Replace static imports:
```javascript
const Entrance = lazy(() => import('./components/Entrance'));
const AmuletoIntro = lazy(() => import('./components/AmuletoIntro'));
```
Wrap the `<AnimatePresence>` rendering in a `<Suspense fallback={null}>` block so the initial bundle does not include the heavy spider-web SVG paths or the Pan Chang intro animation.

- [ ] **Step 2: Optimize `CustomCursor.jsx`**

Ensure that if `!isEnabled` (on touch devices or reduced motion), the component returns `null` immediately without initializing motion values or setting up listeners.

- [ ] **Step 3: Configure `manualChunks` in `vite.config.js`**

Add `build.rollupOptions.output.manualChunks`:
```javascript
build: {
  rollupOptions: {
    output: {
      manualChunks(id) {
        if (id.includes('node_modules/framer-motion')) return 'vendor-motion';
        if (id.includes('node_modules/react') || id.includes('node_modules/react-dom') || id.includes('node_modules/react-router-dom')) {
          return 'vendor-react';
        }
      },
    },
  },
}
```

- [ ] **Step 4: Verify bundle reduction with build**

Run: `cmd.exe /c npm run build`  
Expected: Main entry JS bundle is significantly reduced from 357 kB. `vendor-motion` and `vendor-react` are separate cached chunks.

- [ ] **Step 5: Commit changes**

```bash
git add src/App.jsx src/components/CustomCursor.jsx vite.config.js
git commit -m "perf: code-split intros, optimize cursor loading and configure vendor chunks"
```

---

### Task 6: Playwright Test Infrastructure & Smoke Tests

**Files:**
- Create: `playwright.config.js`
- Create: `tests/e2e/smoke.spec.js`
- Modify: `package.json`

**Interfaces:**
- `playwright.config.js`: configures Playwright with local web server (`npm run preview` on port 4173).
- `tests/e2e/smoke.spec.js`: tests covering routes, hash navigation, mobile menu, lightbox focus trap, and reduced motion.
- `package.json`: adds `@playwright/test` dev dependency and `"test:e2e": "playwright test"` script.

- [ ] **Step 1: Install `@playwright/test`**

Run: `cmd.exe /c npm install -D @playwright/test` and install chromium browser if needed (`npx playwright install chromium`).

- [ ] **Step 2: Create `playwright.config.js`**

Configure test directory, webServer command (`npm run build && npm run preview`), baseURL (`http://localhost:4173`), and desktop/mobile viewport configurations.

- [ ] **Step 3: Create `tests/e2e/smoke.spec.js`**

Implement automated test cases:
1. `routes and 404`: validates `/`, `/coleccion/umbral-de-lucidez`, `/coleccion/amuleto`, and unknown route displaying 404.
2. `hash navigation`: clicks navbar links (`#colecciones`, `#sobre-mi`, `#contacto`) and checks URL/scroll.
3. `mobile navigation menu`: emulates mobile viewport, opens menu, checks focus on first link, checks Tab trapping, presses Escape, checks focus restored to hamburger button.
4. `lightbox modal accessibility`: opens lightbox on collection page, checks focus moves to close button, checks Tab traps between close/prev/next, presses Escape, checks focus restored to image thumbnail.
5. `reduced motion`: emulates `prefers-reduced-motion: reduce`, visits home and collection page, verifies intros do not stall or block UI.

- [ ] **Step 4: Add `"test:e2e"` script to `package.json` and run tests**

Add `"test:e2e": "playwright test"` in `package.json`.  
Run: `cmd.exe /c npm run test:e2e`  
Expected: All smoke test suites pass.

- [ ] **Step 5: Commit changes**

```bash
git add playwright.config.js tests/e2e/smoke.spec.js package.json package-lock.json
git commit -m "test: add Playwright smoke tests for routes, mobile menu, lightbox, and reduced motion"
```
