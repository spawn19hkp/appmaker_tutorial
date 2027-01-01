# PAGE_FORMAT_STYLE_GUIDE.md

## Purpose

This file is the required page format and styling guide for the Appmaker tutorial site.

Every coding agent must read this file before creating, editing, or reviewing any tutorial page. If a change modifies the page format, shared styling, lesson structure, section totals, i18n key patterns, QA expectations, analytics conventions, or metadata standards, update this file in the same change.

This guide is not optional. It is the page-level source of truth for how tutorial pages should look, behave, and remain consistent.

---

## Update rules for agents

Update this file whenever any of the following changes:

- A new tutorial section is added.
- A tutorial section is renamed.
- A lesson is added, removed, renamed, or reordered.
- A video ID, article link, form link, CTA, or lesson topic changes.
- The required structure of hub pages or lesson pages changes.
- Required CSS classes change.
- The theme, typography, spacing, layout, or responsive behavior changes.
- i18n key naming rules change.
- SEO, social preview, analytics, accessibility, or QA rules change.
- Visual smoke checks are expanded or revised.

When updating this file, also update the **Change log** at the bottom.

---

## Design principles

1. **Mobile-first.** Pages must be comfortable on mobile before desktop refinements are added.
2. **Fast learning.** Each page should quickly show what the lesson is, where the user is in the section, and what to do next.
3. **Visual consistency.** Every page should feel like part of the same Appmaker tutorial system.
4. **Low technical weight.** Use static HTML, shared CSS, and shared JavaScript. Avoid new dependencies.
5. **Accessible by default.** Keep keyboard navigation, readable contrast, semantic structure, and focus states intact.
6. **Multilingual.** Visible tutorial content should work in English, Sinhala, and Tamil through existing i18n behavior.
7. **Analytics-safe.** Keep GA4 tracking and CTA/navigation tracking intact.
8. **SEO-ready.** Each page needs accurate page-specific metadata.

---

## Current tutorial inventory

### Root hub

| File | Purpose |
|---|---|
| `index.html` | Main tutorial hub with section cards. |

### Legacy redirect pages

| Files | Purpose |
|---|---|
| `step-2.html` to `step-8.html` | Legacy redirect pages. Keep them as redirects unless explicitly asked to migrate. |

### Active lesson sections

| Section | Section slug | i18n section keys | Total lessons |
|---|---|---|---:|
| Basic Lessons – Create Your First App | `basic` | `section1.*` | 11 |
| Things to Do After Launch | `after-launch` | `section2.*` | 4 |
| Advanced Page Creation Options | `advanced` | `section3.*` | 8 |
| App Creation Using Versa AI | `versa-ai` | `section4.*` | 4 |
| Other Features | `other` | `section5.*` | 8 |
| Specialised Templates | `specialised-templates` | `section6.*` | 3 |
| E-commerce Template | `ecommerce-template` | `section7.*` | 9 |
| Web Edge | `web-edge` | `section8.*` | 13 |
| Appmaker Spark | `spark` | `section9.*` | 1 |
| Paid Telegram Channels | `telegram` | `section10.*` | 1 |

---

## Current lesson map

### Basic Lessons – Create Your First App

| No. | File | i18n prefix | Current topic |
|---:|---|---|---|
| 1 | `Tutorial_Videos/basic-1.html` | `basic1` | How to Register on Appmaker |
| 2 | `Tutorial_Videos/basic-2.html` | `basic2` | How to Create an App on Appmaker |
| 3 | `Tutorial_Videos/basic-3.html` | `basic3` | How to Add a New Category to Your App |
| 4 | `Tutorial_Videos/basic-4.html` | `basic4` | How to Create a New Page in Appmaker |
| 5 | `Tutorial_Videos/basic-5.html` | `basic5` | How to Manage Pages on Your Dashboard |
| 6 | `Tutorial_Videos/basic-6.html` | `basic6` | How to Use the Appmaker Text Editor |
| 7 | `Tutorial_Videos/basic-7.html` | `basic7` | How to Customize Your App's Look & Feel |
| 8 | `Tutorial_Videos/basic-8.html` | `basic8` | How to Change Your App Logo |
| 9 | `Tutorial_Videos/basic-9.html` | `basic9` | Before You Publish — Add Contact Info, Privacy Policy & About Us |
| 10 | `Tutorial_Videos/basic-10.html` | `basic10` | How to Publish Your App & Get Approval Fast |
| 11 | `Tutorial_Videos/basic-11.html` | `basic11` | Edit Your Appmaker Profile |

### Things to Do After Launch

| No. | File | i18n prefix | Current topic |
|---:|---|---|---|
| 1 | `Tutorial_Videos/after-launch-1.html` | `afterlaunch1` | How to Track Your App's Success — Analytics Explained |
| 2 | `Tutorial_Videos/after-launch-2.html` | `afterlaunch2` | How to Set Up a Custom Website URL & Share Your App |
| 3 | `Tutorial_Videos/after-launch-3.html` | `afterlaunch3` | How to Send Push Notifications & Engage App Users |
| 4 | `Tutorial_Videos/after-launch-4.html` | `afterlaunch4` | How to upload your app to the google playstore |

### Advanced Page Creation Options

| No. | File | i18n prefix | Current topic |
|---:|---|---|---|
| 1 | `Tutorial_Videos/advanced-1.html` | `advanced1` | How to Create a Web Page Using an HTML Editor |
| 2 | `Tutorial_Videos/advanced-2.html` | `advanced2` | How to Add PDF Files to Your App Pages |
| 3 | `Tutorial_Videos/advanced-3.html` | `advanced3` | How to Manage Page Comments & Messages |
| 4 | `Tutorial_Videos/advanced-4.html` | `advanced4` | How to Add & Manage Custom Forms on Your Pages |
| 5 | `Tutorial_Videos/advanced-5.html` | `advanced5` | How to Auto-Update Your Page with RSS Feeds |
| 6 | `Tutorial_Videos/advanced-6.html` | `advanced6` | How to Add a Voting (Poll) Feature to Your App |
| 7 | `Tutorial_Videos/advanced-7.html` | `advanced7` | How to Create Custom Quizzes & MCQs in Your Education App! |
| 8 | `Tutorial_Videos/advanced-8.html` | `advanced8` | Connect an External API with API Page |

### App Creation Using Versa AI

| No. | File | i18n prefix | Current topic |
|---:|---|---|---|
| 1 | `Tutorial_Videos/versa-ai-1.html` | `versaai1` | Build Your Own App in Minutes with Versa AI |
| 2 | `Tutorial_Videos/versa-ai-2.html` | `versaai2` | Find App Pages & Categories in Seconds with Versa AI |
| 3 | `Tutorial_Videos/versa-ai-3.html` | `versaai3` | How to Update Your App Fast Using Versa AI |
| 4 | `Tutorial_Videos/versa-ai-4.html` | `versaai4` | How to Edit an Existing Category Using Versa AI |

### Other Features

| No. | File | i18n prefix | Current topic |
|---:|---|---|---|
| 1 | `Tutorial_Videos/other-1.html` | `other1` | Struggling to Design Your App? Let Us Do It For You |
| 2 | `Tutorial_Videos/other-2.html` | `other2` | How to Report Bugs on Appmaker |
| 3 | `Tutorial_Videos/other-3.html` | `other3` | How to Share App Access with Your Team |
| 4 | `Tutorial_Videos/other-4.html` | `other4` | How to Create an App Using the Wizard Option |
| 5 | `Tutorial_Videos/other-5.html` | `other5` | How to Change the FAV Icon in Your PWA App |
| 6 | `Tutorial_Videos/other-6.html` | `other6` | Master Your Appmaker Dashboard — Profile, AI Credits & More |
| 7 | `Tutorial_Videos/other-7.html` | `other7` | The Appmaker Store |
| 8 | `Tutorial_Videos/other-8.html` | `other8` | How to Enable Card Payments on Your App! |

### Specialised Templates

| No. | File | i18n prefix | Current topic |
|---:|---|---|---|
| 1 | `Tutorial_Videos/specialised-templates-1.html` | `specialisedtemplates1` | Specialised Templates Lesson 1 |
| 2 | `Tutorial_Videos/specialised-templates-2.html` | `specialisedtemplates2` | Specialised Templates Lesson 2 |
| 3 | `Tutorial_Videos/specialised-templates-3.html` | `specialisedtemplates3` | Specialised Templates Lesson 3 |

### E-commerce Template

| No. | File | i18n prefix | Current topic |
|---:|---|---|---|
| 1 | `Tutorial_Videos/ecommerce-template-1.html` | `ecommercetemplate1` | E-commerce Template Lesson 1 |
| 2 | `Tutorial_Videos/ecommerce-template-2.html` | `ecommercetemplate2` | E-commerce Template Lesson 2 |
| 3 | `Tutorial_Videos/ecommerce-template-3.html` | `ecommercetemplate3` | E-commerce Template Lesson 3 |
| 4 | `Tutorial_Videos/ecommerce-template-4.html` | `ecommercetemplate4` | E-commerce Template Lesson 4 |
| 5 | `Tutorial_Videos/ecommerce-template-5.html` | `ecommercetemplate5` | E-commerce Template Lesson 5 |
| 6 | `Tutorial_Videos/ecommerce-template-6.html` | `ecommercetemplate6` | E-commerce Template Lesson 6 |
| 7 | `Tutorial_Videos/ecommerce-template-7.html` | `ecommercetemplate7` | E-commerce Template Lesson 7 |
| 8 | `Tutorial_Videos/ecommerce-template-8.html` | `ecommercetemplate8` | E-commerce Template Lesson 8 |
| 9 | `Tutorial_Videos/ecommerce-template-9.html` | `ecommercetemplate9` | E-commerce Template Lesson 9 |

### Web Edge

| No. | File | i18n prefix | Current topic |
|---:|---|---|---|
| 1 | `Tutorial_Videos/web-edge-1.html` | `webedge1` | Web Edge Lesson 1 |
| 2 | `Tutorial_Videos/web-edge-2.html` | `webedge2` | Web Edge Lesson 2 |
| 3 | `Tutorial_Videos/web-edge-3.html` | `webedge3` | Web Edge Lesson 3 |
| 4 | `Tutorial_Videos/web-edge-4.html` | `webedge4` | Web Edge Lesson 4 |
| 5 | `Tutorial_Videos/web-edge-5.html` | `webedge5` | Web Edge Lesson 5 |
| 6 | `Tutorial_Videos/web-edge-6.html` | `webedge6` | Web Edge Lesson 6 |
| 7 | `Tutorial_Videos/web-edge-7.html` | `webedge7` | Web Edge Lesson 7 |
| 8 | `Tutorial_Videos/web-edge-8.html` | `webedge8` | Web Edge Lesson 8 |
| 9 | `Tutorial_Videos/web-edge-9.html` | `webedge9` | Web Edge Lesson 9 |
| 10 | `Tutorial_Videos/web-edge-10.html` | `webedge10` | Web Edge Lesson 10 |
| 11 | `Tutorial_Videos/web-edge-11.html` | `webedge11` | Web Edge Lesson 11 |
| 12 | `Tutorial_Videos/web-edge-12.html` | `webedge12` | Web Edge Lesson 12 |
| 13 | `Tutorial_Videos/web-edge-13.html` | `webedge13` | Web Edge Lesson 13 |

---

### Single-lesson courses

| Course | File | i18n prefix | Topic |
|---|---|---|---|
| Appmaker Spark | `Tutorial_Videos/spark-1.html` | `spark1` | Create an app with Spark |
| Paid Telegram Channels | `Tutorial_Videos/telegram-1.html` | `telegram1` | Create a paid Telegram channel with Signup.lk |

## Academy page format

Use `index.html` and `Tutorial_Videos/basic-2.html` as the current hub and lesson templates. Both hubs share the same interface. Their relative paths differ by one directory. Keep the case of `Tutorial_Videos/` and every original filename. Every lesson URL must work on its own under `/tutorial/`, without a redirect, intermediate page, or prior browsing state.

### Shared shell

Keep the existing head metadata, tracking, advertising and verification tags on their respective pages. Load `theme.js` before styles and defer `catalogue.js` followed by `app.js`. Set `body[data-lessons]` to the relative lesson directory, empty inside that directory. Keep the skip link, sticky header, native language selector, theme button, Appmaker link, main landmark, footer and scroll-to-top control. Use the existing anchor IDs.

### Hub

Use `.hero`, `.search`, `.feature`, `.tasks` and `#courses`. Course cards are articles identified by `data-course`. The heading button opens the syllabus dialog. The independent start or resume anchor and every lesson link go directly to the original HTML file. Keep the two hub templates in sync. Provide an original SVG in `assets/illustrations/` for each course.

### Lessons

- Keep the breadcrumb, `#lesson-title`, lesson position, `.video .ratio`, `.actions`, `#complete`, syllabus and `.about` in mobile reading order.
- For YouTube, preserve the iframe, its exact `data-src` including `enablejsapi=1`, lazy loading, referrer policy and permissions. Retain external resources alongside the description.
- Previous and next use sibling filenames. Omit Previous for the first lesson. The last lesson links back to all tutorials.
- Use an ordered list of real lesson links with the current link marked `aria-current="page"`. Put the list in a native details element. On desktop the syllabus stays beside the player.
- Keep static English fallback text and add English, Sinhala and Tamil values for each key in the shared dictionary. Use `.title` and `.desc` for every lesson. Include `.footerTitle` and `.footerText` only when there is supplementary content. Use `data-label` for accessible names and `data-i18n` for translated text nodes.

### Progress and appearance

Use the catalogue array length for progress totals. Completion comes from the explicit button or a YouTube ended event. Visits only establish history. Check that undo, language changes, browser history and reloads preserve the correct state. Never infer completion from the current lesson number.

Keep styles in `assets/css/app.css`. Use semantic theme variables, visible focus, accessible contrast, reduced motion and layouts that wrap in all languages. Course grids have one, two and three columns from mobile to desktop. Preserve GA4 properties, interaction events and CTA location attributes.

## SEO checklist

For each page, verify:

- Meta description is specific to the lesson.
- Keywords include Appmaker and the relevant feature.
- `i18n-title-key` matches the lesson title key.
- `og:url` matches the canonical URL.
- `twitter:url` matches the canonical URL.
- `og:title` and `twitter:title` are readable and accurate.
- `og:description` and `twitter:description` match the page topic.
- `og:image` and `twitter:image` use the logo path currently used by the site.
- Canonical link uses the exact page URL.

---

## Content style guide

### Voice

Use a friendly, practical tutorial voice.

Good:

```text
Learn how to enable card payments, submit the request form, and set subscription amounts.
```

Avoid:

```text
Unlock the ultimate payment revolution and guarantee massive growth instantly.
```

### Appmaker publishing terminology

Be precise:

- **Appmaker approval / operator approval**: submitting and approving the app on Appmaker/operator flow.
- **Google Play Store publishing**: optional separate publishing through Google Play Console.
- Do not imply that every Appmaker app must be published on Google Play Store.

### Claims

Avoid unsupported claims about:

- Guaranteed approval.
- Guaranteed revenue.
- Guaranteed user growth.
- Exact approval time unless confirmed in current documentation.
- Payment availability unless the feature is actually enabled for the relevant app/operator/payment method.

---

## External links and articles

If a page includes external links:

```html
<a href="https://example.com" target="_blank" rel="noopener">Readable link text</a>
```

Rules:

- Use clear link text where possible.
- Keep raw URLs only where the page intentionally displays a form/article link.
- Do not add third-party links unless they directly support the lesson.
- Check whether external links need to be added to the lesson description or footer text.

---

## Video descriptions and language-specific blocks

Some pages may include extra language-specific video description blocks using custom `data-*` attributes. If used, keep the behavior simple and make sure it works with the existing language selector.

When adding such blocks:

- Use `data-video-desc="en"`, `data-video-desc="si"`, or `data-video-desc="ta"`.
- Default to English if no saved language exists.
- Ensure blocks toggle when the language selection changes.
- Do not duplicate large content blocks unless necessary.

---

## Visual QA rules

Follow the README browser checks. Verify all original URLs and titles, video mappings, all course links, keyboard search and dialog navigation, restored progress, mobile layouts, translations and themes. Keep the URL inventory independent of catalogue generation. A missing or misdirected lesson blocks release.

## Change log

### Academy lesson additions

Added Basic 11, Advanced 8 and separate Spark and Telegram courses. For the Facebook share link, use the direct external action in Basic 11 with manual completion. Skip the YouTube API on that page.

### Appmaker Academy

Updated the page templates, course browsing, multilingual search, completion model and URL regression checks.

### 2026-05-13

- Added **Section colour standards** with an 8-row mapping table for section name, badge class (`sec-1` through `sec-8`), and main colour direction.
- Added **Lesson description writing style** with required rules for concise single-sentence copy, translation consistency, and language quality targets.

### 2026-05-12

- Expanded active tutorial inventory documentation to include:
  - Specialised Templates (`specialised-templates`, 3 lessons)
  - E-commerce Template (`ecommerce-template`, 9 lessons)
  - Web Edge (`web-edge`, 13 lessons)
- Added full lesson maps for all three new sections in the inventory tables.

### 2026-05-11

- Initial page format and styling guide created for the Appmaker tutorial static site.
- Documented hub page structure, lesson page structure, i18n key rules, SEO rules, analytics rules, accessibility checklist, styling standards, progress formulas, and current lesson inventory.
- Added hub visual QA/style expectations for `index.html`: keep spacing between hero and section cards, and prevent repeating background artifacts.
- Clarified full-page background coverage rules: root-level background ownership, no white gaps on scroll, and prefer `min-height` over fixed `100vh` wrappers.


## Change log
- Appmaker Text Editor lesson inserted as **Basic Lesson 6**; previous Basic lessons 6–9 were shifted to 7–10.
