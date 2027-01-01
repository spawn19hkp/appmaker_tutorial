# Appmaker Academy

Appmaker Academy is a static, multilingual catalogue of 62 lessons across ten courses. Both `index.html` and `Tutorial_Videos/index.html` serve the catalogue. Each original lesson remains a standalone HTML document. No build step or additional hosting service is required.

## Deploy

Keep the deployment root at `/tutorial/`. Upload the production package as a unit so the shared scripts, styles, SVGs and HTML stay in sync. Check for stale cached copies of `assets/js/app.js` and `assets/css/app.css` on release.

- Keep filenames and capitalisation exactly as published. Never redirect lesson links through a hub or a course.
- Use relative paths to `assets/`, `img/` and `Tutorial_Videos/`. Lessons use `../assets/`, `../img/` and sibling filenames.
- Maintain the original filename and translation key pairs in `assets/js/catalogue.js`. The catalogue drives search, the optional syllabus dialog and progress totals.
- Keep previous visits in `am_visited_lessons`. Only a completion action or YouTube's ended event sets an entry in `am_completed_lessons`. The last lesson, theme and language are also stored locally.

## Production package contents

### Included in production artifact (must be deployable)
- `index.html`
- `step-2.html` … `step-8.html` (legacy redirect pages)
- `Tutorial_Videos/**/*.html`
- `assets/**`
- `img/**`

### Excluded from production artifact
- Markdown docs: `*.md`
- Test and visual QA files: `tests/**`
- CI/repository metadata: `.github/**`
- Review/report directories: `reports/**`, `review-reports/**`
- Local/editor artifacts: `.DS_Store`, `.vscode/**`, `.idea/**`, swap/temp files
- Non-runtime tooling files: `package.json`, `package-lock.json`, `node_modules/**`

### Canonical packaging command
Run this command before a production push:

```bash
mkdir -p dist && zip -r dist/appmaker-production.zip index.html step-2.html step-3.html step-4.html step-5.html step-6.html step-7.html step-8.html Tutorial_Videos assets img -x "*.md" "tests/*" "tests/**" ".github/*" ".github/**" "reports/*" "reports/**" "review-reports/*" "review-reports/**" ".DS_Store" ".vscode/*" ".vscode/**" ".idea/*" ".idea/**" "*~" "*.swp" "*.swo"
```

This creates `dist/appmaker-production.zip` containing only deployable static site files.

## Tutorial structure
The primary lesson content is organized under `Tutorial_Videos/` into ten active sections (**62 total lessons**):
- Basic: 11 lessons (`basic-1.html` to `basic-11.html`)
- After Launch: 4 lessons (`after-launch-1.html` to `after-launch-4.html`)
- Advanced: 8 lessons (`advanced-1.html` to `advanced-8.html`)
- Versa AI: 4 lessons (`versa-ai-1.html` to `versa-ai-4.html`)
- Other Features: 8 lessons (`other-1.html` to `other-8.html`)
- Specialised Templates: 3 lessons (`specialised-templates-1.html` to `specialised-templates-3.html`)
- E-commerce Template: 9 lessons (`ecommerce-template-1.html` to `ecommerce-template-9.html`)
- Web Edge: 13 lessons (`web-edge-1.html` to `web-edge-13.html`)
- Appmaker Spark: 1 lesson (`spark-1.html`)
- Paid Telegram Channels with Signup.lk: 1 lesson (`telegram-1.html`)

Top-level `step-2.html` through `step-8.html` are legacy redirect pages, not the primary lesson content.

## Academy video updates

| Lesson | Source |
|---|---|
| Registration, Basic 1 | [YouTube](https://youtu.be/IId-GC158DM) |
| Profile editing, Basic 11 | [Facebook](https://www.facebook.com/share/v/19joZUsWiy/) |
| API Page, Advanced 8 | [YouTube](https://youtu.be/TjI6ztenqlE) |
| Appmaker Spark | [YouTube](https://youtu.be/qa6rwguBSkQ) |
| Paid Telegram channel with Signup.lk | [YouTube](https://youtu.be/N8VUiY-1pLs) |

The profile lesson opens Facebook in a separate tab. Return to the lesson and mark it complete manually. Existing lesson numbers and URLs stay unchanged.

## Tutorial mapping updates (April 2026)

### Replaced YouTube embeds (Other Features 2–6)
The following lesson pages now use these YouTube video IDs/URLs:

- `other-2.html` → `https://www.youtube.com/embed/3Cfxd7PA7Jg?enablejsapi=1`
- `other-3.html` → `https://www.youtube.com/embed/U3A8nEtWLOA?enablejsapi=1`
- `other-4.html` → `https://www.youtube.com/embed/mlqRaI1au2c?enablejsapi=1`
- `other-5.html` → `https://www.youtube.com/embed/e_nPPj_6C9I?enablejsapi=1`
- `other-6.html` → `https://www.youtube.com/embed/CAQzusL8_rI?enablejsapi=1`

### New lesson: After Launch 4 (`after-launch-4`)
- **Topic:** How to upload your app to the google playstore
- **Video:** `https://www.youtube.com/embed/KzWFNvFCVb8?enablejsapi=1`
- **Articles:**
  - `https://simato-appmaker.medium.com/how-to-navigate-the-new-google-developer-console-layout-3977b047beb9`
  - `https://simato-appmaker.medium.com/changes-to-google-playstore-publishing-flow-38352b560fbd`

### New lesson: Other Features 7 (`other-7`)
- **Topic:** The Appmaker Store
- **Video:** `https://www.youtube.com/embed/h7LfXv0tEfg?enablejsapi=1`
- **Articles:** none currently linked on the lesson page


### New lesson: Other Features 8 (`other-8`)
- **Topic:** How to Enable Card Payments on Your App!
- **Video:** `https://www.youtube.com/embed/YXCEloHonO0?enablejsapi=1`
- **Link:** `https://forms.gle/NDnoVWWFhDGfyae67`

### New sections added (Specialised Templates, E-commerce Template, Web Edge)
These sections are now active and included in the tutorial hub structure.

#### Section summary: lesson count + purpose
- **Specialised Templates (3 lessons):** Covers specialized template setup flows for focused app scenarios.
- **E-commerce Template (9 lessons):** Covers store-ready setup, catalog flow, and e-commerce template implementation.
- **Web Edge (13 lessons):** Covers Web Edge page setup and configuration patterns across the full lesson path.

#### New section video mapping (EN titles + YouTube URLs)

**Specialised Templates**
- Specialised Template Lesson 1 — `https://www.youtube.com/embed/8eUfN802Zwo?enablejsapi=1`
- Specialised Template Lesson 2 — `https://www.youtube.com/embed/yCK-89ZMrfM?enablejsapi=1`
- Specialised Template Lesson 3 — `https://www.youtube.com/embed/1Hy0hjBIRWI?enablejsapi=1`

**E-commerce Template**
- E-commerce Template Lesson 1 — `https://www.youtube.com/embed/J4x81AbkQb4?enablejsapi=1`
- E-commerce Template Lesson 2 — `https://www.youtube.com/embed/gJztEWetJ_c?enablejsapi=1`
- E-commerce Template Lesson 3 — `https://www.youtube.com/embed/OQ1NSZypLxE?enablejsapi=1`
- E-commerce Template Lesson 4 — `https://www.youtube.com/embed/CsD_XpVwv8E?enablejsapi=1`
- E-commerce Template Lesson 5 — `https://www.youtube.com/embed/ajQDt7Bvo0Y?enablejsapi=1`
- E-commerce Template Lesson 6 — `https://www.youtube.com/embed/zoVJgMvUlxc?enablejsapi=1`
- E-commerce Template Lesson 7 — `https://www.youtube.com/embed/_ZSfeQpk9ds?enablejsapi=1`
- E-commerce Template Lesson 8 — `https://www.youtube.com/embed/YhOQ7EbwJ-E?enablejsapi=1`
- E-commerce Template Lesson 9 — `https://www.youtube.com/embed/UPmyhW9ETT8?enablejsapi=1`

**Web Edge**
- Web Edge Lesson 1 — `https://www.youtube.com/embed/DyrnN-S7aJ8?enablejsapi=1`
- Web Edge Lesson 2 — `https://www.youtube.com/embed/kCQxE-MFgbo?enablejsapi=1`
- Web Edge Lesson 3 — `https://www.youtube.com/embed/drriPdIrkuI?enablejsapi=1`
- Web Edge Lesson 4 — `https://www.youtube.com/embed/b0rEnO_I6ng?enablejsapi=1`
- Web Edge Lesson 5 — `https://www.youtube.com/embed/Kb1kZjqIoDw?enablejsapi=1`
- Web Edge Lesson 6 — `https://www.youtube.com/embed/3W7316qbuoU?enablejsapi=1`
- Web Edge Lesson 7 — `https://www.youtube.com/embed/_i3raE14XuQ?enablejsapi=1`
- Web Edge Lesson 8 — `https://www.youtube.com/embed/ZsFL52DXNsM?enablejsapi=1`
- Web Edge Lesson 9 — `https://www.youtube.com/embed/KPRrA6BQaR8?enablejsapi=1`
- Web Edge Lesson 10 — `https://www.youtube.com/embed/bd73cR9QCAA?enablejsapi=1`
- Web Edge Lesson 11 — `https://www.youtube.com/embed/YjBZOtJM8aU?enablejsapi=1`
- Web Edge Lesson 12 — `https://www.youtube.com/embed/2fOk8xeW9Tk?enablejsapi=1`
- Web Edge Lesson 13 — `https://www.youtube.com/embed/m8RK6HYwYwU?enablejsapi=1`

#### Localization sync requirement (EN / SI / TA)
Localized lesson titles are supported in English, Sinhala, and Tamil. Keep all title keys synchronized in `assets/js/app.js` whenever lesson titles are changed.

## Migration notes
- Legacy top-level tutorial pages `step-2.html` through `step-8.html` are redirect pages and should continue to 0-second refresh to `index.html`.
- Any old bookmarks or shared links to `step-2.html` ... `step-8.html` now resolve to the main hub, then users continue from `Tutorial_Videos/*.html` lesson pages.
- If maintainers add/remove lessons, update both section totals in this README and hub/lesson navigation counts to keep redirects and progression labels consistent.


## Multi-language (English / Sinhala / Tamil)
- Use the language switcher in the top bar.
- Translations live inside: `assets/js/app.js` (the `i18n` object).
  You can refine Sinhala/Tamil wording there without touching HTML.

## Analytics (GA4)
- Uses GA4 with Measurement ID `G-H6Y99HCGTQ` on every page.
- Theme and language are stored as GA4 user properties (`preferred_theme`, `preferred_language`).
- Interaction events sent to GA4:
  - `toggle_theme` (theme toggles)
  - `change_language` (language switch)
  - `join_appmaker_click` (CTA clicks)
  - `lesson_navigation` (prev/next/all lessons navigation)
  - `scroll_top` (scroll-to-top button)
- YouTube embeds include `enablejsapi=1` for player event tracking support.

### GA4 configuration notes
- In GA4 Admin → Data Streams → Web, make sure Enhanced Measurement is enabled to capture page views, scrolls, and outbound clicks.
- If you want to analyze theme/language values in reports, register them as custom user properties in GA4.
- Register `lesson_navigation`, `toggle_theme`, `change_language`, and `join_appmaker_click` as custom events if you want them surfaced in GA4 event reports.

## SEO + social meta
- Every lesson page includes title/description/keywords meta tags.
- Open Graph and Twitter card tags are included for consistent previews.
- `index.html` also includes the verification meta tag for site validation.

## Notes
- Videos are lazy-loaded (iframe `data-src`) for better performance on mobile.
- Theme toggle (dark/light) is saved to localStorage.
- Both themes use the same responsive layout. The initial theme follows the system until the visitor makes a selection.

## YouTube embed reliability
- v2 fix: iframes keep `data-src` and are promoted to `src` via `initLazyVideo` (IntersectionObserver + fallback), while still including `referrerpolicy="strict-origin-when-cross-origin"` to avoid YouTube Error 153 in some environments.


## Browser checks

With Playwright and Chromium available, run the following from the repository root. The temporary parent serves the repository under the production path.

```sh
parent=$(mktemp -d)
ln -s "$PWD" "$parent/tutorial"
python3 -m http.server 4173 --directory "$parent"
```

From another terminal in the repository, run both suites.

```sh
export VISUAL_BASE_URL=http://127.0.0.1:4173/tutorial
node tests/visual/compatibility.mjs
node tests/visual/check-pages.mjs
```

The first suite compares all published HTML paths, both directory URLs and original video mappings with the baseline in `tests/visual/urls.json`. It checks fresh direct visits, query strings, anchors, language persistence, course links, search, old visits, completion, undo and resume. Keep the baseline independent of the current catalogue. Add new public pages to the baseline when published.

The second suite captures desktop, tablet and mobile screenshots in `tests/visual/artifacts/` and checks layout and content. Both suites isolate third-party traffic. The completion test simulates YouTube player events. Check live playback, analytics, advertising and external destinations separately before releasing.

## QA / Validation checklist

Use this quick validation flow after any content, metadata, or lesson-order update.

### 1) Exact YouTube URL matching
- Validate each edited lesson page keeps the intended `data-src` as the **exact embed URL** (including `?enablejsapi=1`).
- Do not rewrite or normalize YouTube links (for example, into short links or ID-only values) unless the current renderer explicitly requires ID extraction.
- Confirm lazy-load attributes are preserved: `data-src`, `class="lazyload"`, and `loading="lazy"`.

### 2) Section and video count validation
- Confirm README section totals match `index.html` section cards and actual files in `Tutorial_Videos/`.
- Confirm lesson numbering is continuous per section (no missing or duplicate lesson numbers).
- Confirm each lesson page in a section is represented in that section's lesson list UI.

### 3) Language switch checks (EN / SI / TA)
- Open the hub and at least one lesson from each edited section.
- Switch language to English, Sinhala, and Tamil.
- Confirm hero title, description, lesson list text, and footer CTA text render in all three languages.

### 4) Mobile and desktop layout checks
- Validate at a mobile width (e.g., 390px) and a desktop width (e.g., 1366px).
- Confirm no overlapping controls, clipped text, or broken card grids.
- Confirm previous/next buttons, Join Appmaker CTA, and scroll-to-top button remain visible and usable.

### 5) Browser console error check
- Load hub + edited lesson pages and verify browser console has no JavaScript errors.
- Pay special attention to i18n missing-key errors, failed iframe loading, and broken relative asset paths.

### Quick validation for new sections
Use this concise list specifically for the newer sections (**Specialised Templates**, **E-commerce Template**, **Web Edge**):

- Verify each course title opens its syllabus and each start or resume link opens the expected lesson.
- Verify declared totals remain correct: `3` (Specialised Templates), `9` (E-commerce Template), `13` (Web Edge).
- Verify first, middle, and last lesson pages in each of the three sections:
  - correct YouTube `data-src`,
  - correct previous/next navigation,
  - correct progress label and bar value,
  - populated EN/SI/TA text blocks.


## Change log
- Inserted **How to Use the Appmaker Text Editor** as **Basic Lesson 6**, shifting previous Basic lessons 6–9 to 7–10.
