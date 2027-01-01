(() => {
  const memory = new Map();
  function read(key) {
    try { return localStorage.getItem(key) ?? memory.get(key); }
    catch { return memory.get(key); }
  }
  function save(key, value) {
    memory.set(key, value);
    try { localStorage.setItem(key, value); } catch { /* Private browsing */ }
  }
  const system = matchMedia('(prefers-color-scheme: dark)');
  const theme = () => read('am_tutorial_theme') || (system.matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = theme();

  const i18n = {
  "en": {
    "section9.title": "Appmaker Spark",
    "section9.desc": "Build your first app with Appmaker Spark.",
    "section10.title": "Paid Telegram Channels",
    "section10.desc": "Set up paid access to a Telegram channel with Signup.lk.",
    "basic11.title": "Edit Your Appmaker Profile",
    "basic11.desc": "Update your profile details in Appmaker and save your changes.",
    "facebook": "Watch on Facebook",
    "return": "After watching, return here to mark this lesson as complete.",
    "advanced8.title": "Connect an External API with API Page",
    "advanced8.desc": "Set up a GET or POST request, map inputs and display JSON data. Test your API Page before publishing.",
    "spark1.title": "Create an App with Appmaker Spark",
    "spark1.desc": "Follow the steps in Appmaker Spark to create a new app.",
    "telegram1.title": "Create a Paid Telegram Channel with Signup.lk",
    "telegram1.desc": "Use Signup.lk to let members pay to join your Telegram channel.",
    "support": "Support",
    "shortSearch": "Search tutorials",
    "navigation": "Lesson navigation",
    "ui.language": "Language",
    "ui.scrollTop": "Scroll to top",
    "section1.title": "Create Your First App",
    "section1.desc": "Go from registration to your first published app.",
    "section2.title": "Grow Your App",
    "section2.desc": "Track visits, share your app and send push notifications.",
    "section3.title": "Advanced Page Builder",
    "section3.desc": "Add forms, PDFs, polls and quizzes to your pages.",
    "section4.title": "Build with Versa AI",
    "section4.desc": "Create and update your app using simple prompts.",
    "section5.title": "Tools & Features",
    "section5.desc": "Manage team access, payments and app settings.",
    "section6.title": "Specialised Templates",
    "section6.desc": "Build a video, messaging or portfolio app.",
    "section7.title": "Build an Online Store",
    "section7.desc": "Set up products, discounts and payment options.",
    "section8.title": "Web Edge",
    "section8.desc": "Design, publish and manage pages with Web Edge.",
    "webedge1.title": "How to register on WebEdge",
    "webedge1.desc": "Learn how to register an account on webedge.biz.",
    "webedge1.footerTitle": "APPMAKER Tutorial — Web Edge",
    "webedge1.footerText": "Start your WebEdge journey by creating and registering your account.",
    "webedge2.title": "How to get started with WebEdge",
    "webedge2.desc": "Learn how to start creating web services on webedge.biz.",
    "webedge2.footerTitle": "APPMAKER Tutorial — Web Edge",
    "webedge2.footerText": "Set up your first WebEdge project and learn the core workflow.",
    "webedge3.title": "How to add a page on WebEdge",
    "webedge3.desc": "Learn how to create new pages on webedge.biz.",
    "webedge3.footerTitle": "APPMAKER Tutorial — Web Edge",
    "webedge3.footerText": "Create and organise new pages for your WebEdge site.",
    "webedge4.title": "How to add text, images and video to a page on WebEdge",
    "webedge4.desc": "Learn how to add text, image, and video elements to a WebEdge page.",
    "webedge4.footerTitle": "APPMAKER Tutorial — Web Edge",
    "webedge4.footerText": "Design richer pages with text, images, and video content.",
    "webedge5.title": "Get familiar with WebEdge editor",
    "webedge5.desc": "Get familiar with the WebEdge editor and its main tools.",
    "webedge5.footerTitle": "APPMAKER Tutorial — Web Edge",
    "webedge5.footerText": "Get comfortable with the editor tools you will use daily.",
    "webedge6.title": "How to add Google Docs on WebEdge",
    "webedge6.desc": "Learn how to embed Google Docs in WebEdge.",
    "webedge6.footerTitle": "APPMAKER Tutorial — Web Edge",
    "webedge6.footerText": "Embed Google Docs to share documents directly on your pages.",
    "webedge7.title": "How to configure your page on WebEdge",
    "webedge7.desc": "Learn how to configure pages in WebEdge.",
    "webedge7.footerTitle": "APPMAKER Tutorial — Web Edge",
    "webedge7.footerText": "Fine-tune page settings to match your content goals.",
    "webedge8.title": "How to publish an app on WebEdge",
    "webedge8.desc": "Learn how to publish your app on WebEdge.",
    "webedge8.footerTitle": "APPMAKER Tutorial — Web Edge",
    "webedge8.footerText": "Publish your WebEdge app and make it available to users.",
    "webedge9.title": "How to add links and buttons to a page on WebEdge",
    "webedge9.desc": "Learn how to add links and buttons to a WebEdge page.",
    "webedge9.footerTitle": "APPMAKER Tutorial — Web Edge",
    "webedge9.footerText": "Boost navigation by adding clear links and action buttons.",
    "webedge10.title": "How to send PUSH messages and add digital rewards",
    "webedge10.desc": "Learn how to send push messages and give digital rewards to users.",
    "webedge10.footerTitle": "APPMAKER Tutorial — Web Edge",
    "webedge10.footerText": "Increase engagement with push messages and digital rewards.",
    "webedge11.title": "How to add a FAV icon on WebEdge",
    "webedge11.desc": "Learn how to add a favicon to a WebEdge website.",
    "webedge11.footerTitle": "APPMAKER Tutorial — Web Edge",
    "webedge11.footerText": "Strengthen branding by adding a custom FAV icon.",
    "webedge12.title": "How to give third party access on WebEdge",
    "webedge12.desc": "Learn how to give third parties management access to your WebEdge websites.",
    "webedge12.footerTitle": "APPMAKER Tutorial — Web Edge",
    "webedge12.footerText": "Collaborate safely by granting third-party access permissions.",
    "webedge13.title": "How to access WebEdge reports",
    "webedge13.desc": "Learn how to access and use reports in WebEdge.",
    "webedge13.footerTitle": "APPMAKER Tutorial — Web Edge",
    "webedge13.footerText": "Use reports to measure performance and improve your WebEdge site.",
    "basic1.title": "How to Register on Appmaker",
    "basic1.desc": "Learn how to create your account, verify your mobile number, and set up a password to get started on Appmaker.",
    "basic1.footerTitle": "APPMAKER Tutorial — Registration",
    "basic1.footerText": "Basic Lesson 1 — Create your account and verify your mobile number to start building on Appmaker.",
    "basic2.title": "How to Create an App on Appmaker",
    "basic2.desc": "Pick a template, name your app, and create your very first application on the Appmaker platform.",
    "basic2.footerTitle": "APPMAKER Tutorial — Create an App",
    "basic2.footerText": "Basic Lesson 2 — Pick a template and create your first application on Appmaker.",
    "basic3.title": "How to Add a New Category to Your App",
    "basic3.desc": "Navigate the dashboard, add a new category, set up subscription options, and upload a banner image.",
    "basic3.footerTitle": "APPMAKER Tutorial — Add a Category",
    "basic3.footerText": "Basic Lesson 3 — Add categories to organize your app content.",
    "basic4.title": "How to Create a New Page in Appmaker",
    "basic4.desc": "Add a page title, schedule publish dates, set rankings, and add images, text and YouTube videos using the editor.",
    "basic4.footerTitle": "APPMAKER Tutorial — Create a Page",
    "basic4.footerText": "Basic Lesson 4 — Add pages with rich content to your app.",
    "basic5.title": "How to Manage Pages on Your Dashboard",
    "basic5.desc": "View, edit, duplicate, and delete pages from your app's dashboard with ease.",
    "basic5.footerTitle": "APPMAKER Tutorial — Manage Pages",
    "basic5.footerText": "Basic Lesson 5 — Keep your pages organised with the dashboard management tools.",
    "basic6.title": "How to Use the Appmaker Text Editor",
    "basic6.desc": "Use the Appmaker text editor to format page content with headings, colors, lists, links, images, and basic text styling.",
    "basic6.footerTitle": "APPMAKER Tutorial — Text Editor",
    "basic6.footerText": "Basic Lesson 6 — Format your page content clearly using the Appmaker text editor.",
    "basic7.title": "How to Customize Your App's Look & Feel",
    "basic7.desc": "Change background colors, navigation bar colors, and font styles to match your brand perfectly.",
    "basic7.footerTitle": "APPMAKER Tutorial — Look & Feel",
    "basic7.footerText": "Basic Lesson 7 — Give your app a unique look by customizing colors and fonts.",
    "basic8.title": "How to Change Your App Logo",
    "basic8.desc": "Update your app's logo quickly — learn the correct image size and how to upload it without needing a new approval.",
    "basic8.footerTitle": "APPMAKER Tutorial — Change Logo",
    "basic8.footerText": "Basic Lesson 8 — Update your logo at any time without resubmitting for approval.",
    "basic9.title": "Before You Publish — Add Contact Info, Privacy Policy & About Us",
    "basic9.desc": "Make sure your app is ready with contact details, terms & conditions, a privacy policy, and an About Us section before submitting.",
    "basic9.footerTitle": "APPMAKER Tutorial — Pre-publish Checklist",
    "basic9.footerText": "Basic Lesson 9 — Complete all required app details before submitting for approval.",
    "basic10.title": "How to Publish Your App & Get Approval Fast",
    "basic10.desc": "Submit your app for approval, add descriptions and logos, configure SMS keywords and operator billing, and check your approval status.",
    "basic10.footerTitle": "APPMAKER Tutorial — Publish Your App",
    "basic10.footerText": "Basic Lesson 10 — The final step: submit your app and get it live for users.",
    "afterlaunch1.title": "How to Track Your App's Success — Analytics Explained",
    "afterlaunch1.desc": "Understand your active subscribers, page views, dormant users, and unique visitor counts to improve your app.",
    "afterlaunch1.footerTitle": "APPMAKER Tutorial — Analytics",
    "afterlaunch1.footerText": "After Launch Lesson 1 — Use analytics to understand how users interact with your app.",
    "afterlaunch2.title": "How to Set Up a Custom Website URL & Share Your App",
    "afterlaunch2.desc": "Manage your app's web URL, list it on the Appmaker store, and set up your own custom domain for a professional look.",
    "afterlaunch2.footerTitle": "APPMAKER Tutorial — Custom URL",
    "afterlaunch2.footerText": "After Launch Lesson 2 — Give your app a professional identity with a custom website URL.",
    "afterlaunch3.title": "How to Send Push Notifications & Engage App Users",
    "afterlaunch3.desc": "Send instant or scheduled push notifications, target specific user groups, and add links to drive users back to your app.",
    "afterlaunch3.footerTitle": "APPMAKER Tutorial — Push Notifications",
    "afterlaunch3.footerText": "After Launch Lesson 3 — Re-engage your users and drive traffic with targeted push notifications.",
    "afterlaunch4.title": "How to upload your app to the Google Play Store",
    "afterlaunch4.desc": "Upload your app to the Google Play Store and follow the latest publishing flow in the Google Play Console.",
    "afterlaunch4.footerTitle": "APPMAKER Tutorial — Google Play Store Upload",
    "afterlaunch4.footerText": "After Launch Lesson 4 — Publish your app to Google Play Store with the updated console steps.",
    "advanced1.title": "How to Create a Web Page Using an HTML Editor",
    "advanced1.desc": "Use the HTML editor to add and format content directly with code, upload banner images, and publish your page.",
    "advanced1.footerTitle": "APPMAKER Tutorial — HTML Editor",
    "advanced1.footerText": "Advanced Lesson 1 — Create fully custom pages using the built-in HTML editor.",
    "advanced2.title": "How to Add PDF Files to Your App Pages",
    "advanced2.desc": "Upload PDFs to your app pages, set cover images, and control whether users can download the file or only read it.",
    "advanced2.footerTitle": "APPMAKER Tutorial — PDF Pages",
    "advanced2.footerText": "Advanced Lesson 2 — Enrich your app with downloadable or read-only PDF content.",
    "advanced3.title": "How to Manage Page Comments & Messages",
    "advanced3.desc": "Enable comments and messages on your pages, reply to users, send bulk messages, and schedule your responses.",
    "advanced3.footerTitle": "APPMAKER Tutorial — Comments & Messages",
    "advanced3.footerText": "Advanced Lesson 3 — Build community and boost user engagement through comments and messages.",
    "advanced4.title": "How to Add & Manage Custom Forms on Your Pages",
    "advanced4.desc": "Create surveys, feedback forms, and MCQ quizzes; set time limits, and download user responses.",
    "advanced4.footerTitle": "APPMAKER Tutorial — Custom Forms",
    "advanced4.footerText": "Advanced Lesson 4 — Collect valuable data from users through custom forms and quizzes.",
    "advanced5.title": "How to Auto-Update Your Page with RSS Feeds",
    "advanced5.desc": "Link an RSS feed to your app page so content updates automatically — set it up once and let it run.",
    "advanced5.footerTitle": "APPMAKER Tutorial — RSS Feeds",
    "advanced5.footerText": "Advanced Lesson 5 — Save time with RSS feeds that keep your app content fresh automatically.",
    "advanced6.title": "How to Add a Voting (Poll) Feature to Your App",
    "advanced6.desc": "Enable voting polls, set start and end dates, add questions with image answers, and check live results.",
    "advanced6.footerTitle": "APPMAKER Tutorial — Polls & Voting",
    "advanced6.footerText": "Advanced Lesson 6 — Engage your audience with interactive polls and collect real-time votes.",
    "advanced7.title": "How to Create Custom Quizzes & MCQs in Your Education App!",
    "advanced7.desc": "Learn how to create custom quizzes and MCQs in an Education App using the Education Template, including questions, answer points, timers, and score-based page navigation.",
    "advanced7.footerTitle": "APPMAKER Tutorial — Quizzes & MCQs",
    "advanced7.footerText": "Advanced Lesson 7 — Build quiz and MCQ flows with timers, points, and score-based navigation.",
    "versaai1.title": "Build Your Own App in Minutes with Versa AI",
    "versaai1.desc": "Use Versa AI to automatically generate your app's categories, content, and images — just describe your idea and let the AI do the work.",
    "versaai1.footerTitle": "APPMAKER Tutorial — Build with Versa AI",
    "versaai1.footerText": "Versa AI Lesson 1 — Describe your app idea and watch Versa AI build it for you automatically.",
    "versaai2.title": "Find App Pages & Categories in Seconds with Versa AI",
    "versaai2.desc": "Quickly list all your app's pages and categories using simple Versa AI prompts — no searching needed.",
    "versaai2.footerTitle": "APPMAKER Tutorial — Versa AI Search",
    "versaai2.footerText": "Versa AI Lesson 2 — Instantly find any page or category in your app using AI-powered prompts.",
    "versaai3.title": "How to Update Your App Fast Using Versa AI",
    "versaai3.desc": "Add new categories and pages to your existing app using text prompts — no coding required.",
    "versaai3.footerTitle": "APPMAKER Tutorial — Update with Versa AI",
    "versaai3.footerText": "Versa AI Lesson 3 — Keep your app fresh and growing by updating it instantly with Versa AI prompts.",
    "versaai4.title": "How to Edit an Existing Category Using Versa AI",
    "versaai4.desc": "Edit your existing categories instantly with simple text prompts — change names, payment options, and more with no code.",
    "versaai4.footerTitle": "APPMAKER Tutorial — Edit Category with Versa AI",
    "versaai4.footerText": "Versa AI Lesson 4 — Master Versa AI by editing categories with just a sentence.",
    "other1.title": "Struggling to Design Your App? Let Us Do It For You",
    "other1.desc": "Use the 'Design My App' feature to get the Appmaker expert team to design your app based on your exact requirements.",
    "other1.footerTitle": "APPMAKER Tutorial — Design My App",
    "other1.footerText": "Other Features 1 — Let the Appmaker team handle the design so you can focus on your content.",
    "other2.title": "How to Report Bugs on Appmaker",
    "other2.desc": "Use the 'Report Bug' feature to submit technical issues with screenshots directly to the Appmaker team for quick support.",
    "other2.footerTitle": "APPMAKER Tutorial — Report a Bug",
    "other2.footerText": "Other Features 2 — Get fast help from the Appmaker team by submitting detailed bug reports.",
    "other3.title": "How to Share App Access with Your Team",
    "other3.desc": "Safely share your app dashboard with team members, grant specific permissions, and manage or remove access at any time.",
    "other3.footerTitle": "APPMAKER Tutorial — Team Access",
    "other3.footerText": "Other Features 3 — Collaborate efficiently by sharing controlled access with your team.",
    "other4.title": "How to Create an App Using the Wizard Option",
    "other4.desc": "Use the Wizard to create an app step-by-step — select templates, upload a logo, add categories, and publish pages in one guided flow.",
    "other4.footerTitle": "APPMAKER Tutorial — Wizard Builder",
    "other4.footerText": "Other Features 4 — The Wizard option walks beginners through the entire app creation process.",
    "other5.title": "How to Change the FAV Icon in Your PWA App",
    "other5.desc": "Customize your PWA with your own favicon — learn how to generate a 32x32 icon and upload it through your app's design settings.",
    "other5.footerTitle": "APPMAKER Tutorial — FAV Icon",
    "other5.footerText": "Other Features 5 — Give your PWA a polished, branded look with a custom FAV icon.",
    "other6.title": "Master Your Appmaker Dashboard — Profile, AI Credits & More",
    "other6.desc": "Manage your Appmaker profile, check Versa AI credits, handle payments, review billing history, and track your achievements.",
    "other6.footerTitle": "APPMAKER Tutorial — Profile Dashboard",
    "other6.footerText": "Other Features 6 — Everything you need to know about mastering your Appmaker dashboard account settings.",
    "other7.title": "The Appmaker Store",
    "other7.desc": "Discover published Appmaker apps and access them through PWA or Android APK sideloading.",
    "other7.footerTitle": "APPMAKER Tutorial — The Appmaker Store",
    "other7.footerText": "Other Features 7 — Browse published Appmaker apps and access them instantly through PWA or Android APK sideloading.",
    "other8.title": "How to enable card payments on your app",
    "other8.desc": "Enable Genie card payments so users can subscribe with credit or debit cards.",
    "other8.footerTitle": "APPMAKER Tutorial — Enable Card Payments",
    "other8.footerText": "Other Features 8 — Enable Genie card payments, configure operators, set monthly subscriptions, and help users pay with ease.",
    "specialised1.title": "How to create a video App",
    "specialised1.desc": "Learn how to create a video-based app using the Glix template for YouTube, online class, or creator content.",
    "specialised1.footerTitle": "APPMAKER Tutorial — Specialised Template 1",
    "specialised1.footerText": "Specialised Templates Lesson 1 — Start with the first focused template flow.",
    "specialised2.title": "How to create a messaging app",
    "specialised2.desc": "Learn how to create a P2P Chat app step by step using the Appmaker platform.",
    "specialised2.footerTitle": "APPMAKER Tutorial — Specialised Template 2",
    "specialised2.footerText": "Specialised Templates Lesson 2 — Configure the next template with confidence.",
    "specialised3.title": "How to build a portfolio app",
    "specialised3.desc": "Learn how to build a Portfolio App in Appmaker to showcase your work, photos, and projects.",
    "specialised3.footerTitle": "APPMAKER Tutorial — Specialised Template 3",
    "specialised3.footerText": "Specialised Templates Lesson 3 — Complete the full specialised template section.",
    "ecommerce1.title": "How to create an e-commerce store",
    "ecommerce1.desc": "Learn how to create an online store in Appmaker, add products, and configure shipping rules.",
    "ecommerce1.footerTitle": "APPMAKER Tutorial — E-commerce Template 1",
    "ecommerce1.footerText": "Start building your Appmaker online store with the essential setup steps.",
    "ecommerce2.title": "How to add banners, logos, footer image and favicon",
    "ecommerce2.desc": "Learn how to add banners, logos, footer images, and a favicon to your Appmaker e-commerce app.",
    "ecommerce2.footerTitle": "APPMAKER Tutorial — E-commerce Template 2",
    "ecommerce2.footerText": "Add brand assets so your store looks professional and consistent.",
    "ecommerce3.title": "How to add bank transfers as a payment method",
    "ecommerce3.desc": "Learn how to add bank transfers as a payment method on your Appmaker e-commerce app.",
    "ecommerce3.footerTitle": "APPMAKER Tutorial — E-commerce Template 3",
    "ecommerce3.footerText": "Enable bank transfer payments for flexible checkout options.",
    "ecommerce4.title": "How to add discounts",
    "ecommerce4.desc": "Learn how to add promotional discounts to your Appmaker e-commerce app.",
    "ecommerce4.footerTitle": "APPMAKER Tutorial — E-commerce Template 4",
    "ecommerce4.footerText": "Create discount offers to improve conversions and repeat purchases.",
    "ecommerce5.title": "How to add a blog",
    "ecommerce5.desc": "Learn how to add a blog to your Appmaker e-commerce app.",
    "ecommerce5.footerTitle": "APPMAKER Tutorial — E-commerce Template 5",
    "ecommerce5.footerText": "Add a blog section to share updates, tips, and product stories.",
    "ecommerce6.title": "Get familiar with the iBuy store manager",
    "ecommerce6.desc": "Learn how to use the iBuy store manager to manage your store from mobile.",
    "ecommerce6.footerTitle": "APPMAKER Tutorial — E-commerce Template 6",
    "ecommerce6.footerText": "Manage store operations efficiently with the iBuy manager tools.",
    "ecommerce7.title": "How to use the e-commerce wizard",
    "ecommerce7.desc": "Learn how to create a store using the Appmaker E-commerce Wizard.",
    "ecommerce7.footerTitle": "APPMAKER Tutorial — E-commerce Template 7",
    "ecommerce7.footerText": "Use the wizard flow to speed up your store creation process.",
    "ecommerce8.title": "How to add digital products",
    "ecommerce8.desc": "Learn how to add digital products to an Appmaker e-commerce template.",
    "ecommerce8.footerTitle": "APPMAKER Tutorial — E-commerce Template 8",
    "ecommerce8.footerText": "Expand your catalog by selling downloadable digital products.",
    "ecommerce9.title": "How to add a convenience fee for cash on delivery",
    "ecommerce9.desc": "Learn how to add a convenience fee for cash on delivery orders.",
    "ecommerce9.footerTitle": "APPMAKER Tutorial — E-commerce Template 9",
    "ecommerce9.footerText": "Complete checkout setup by adding a convenience fee for COD orders.",
    "skip": "Skip to content",
    "tutorials": "Tutorials",
    "open": "Open Appmaker",
    "light": "Switch to light mode",
    "dark": "Switch to dark mode",
    "ask": "What would you like",
    "learn": "to learn today?",
    "intro": "Learn how to create, publish and grow your own app with Appmaker.",
    "search": "Search tutorials, topics or features",
    "clear": "Clear search",
    "empty": "No lessons found. Try a different keyword.",
    "popular": "Popular",
    "publish": "Publishing",
    "pdf": "Add a PDF",
    "push": "Push notifications",
    "form": "Create a form",
    "app": "Create an app",
    "ai": "Build with Versa AI",
    "store": "Set up a store",
    "track": "Track performance",
    "send": "Send notifications",
    "live": "Publish my app",
    "new": "New to Appmaker?",
    "first": "Create your first app from registration to publishing in 11 simple lessons.",
    "start": "Start learning",
    "resume": "Continue learning",
    "quick": "What do you want to do?",
    "courses": "Explore courses",
    "all": "All tutorials",
    "lessons": "Lessons",
    "lesson": "Lesson",
    "close": "Close",
    "prev": "Previous lesson",
    "next": "Next lesson",
    "mark": "Mark as complete",
    "undo": "Undo completion",
    "done": "Completed",
    "current": "Current lesson",
    "outline": "Course lessons",
    "crumb": "Navigation",
    "request": "Card payment request form",
    "console": "Explore the new Google Developer Console layout",
    "flow": "Google Play Store publishing changes"
  },
  "si": {
    "section9.title": "Appmaker Spark",
    "section9.desc": "Appmaker Spark සමඟ ඔබේ පළමු ඇප් එක සාදන්න.",
    "section10.title": "ගෙවීම් සහිත Telegram නාලිකා",
    "section10.desc": "Signup.lk මඟින් ඔබේ Telegram නාලිකාවට ගෙවා එක් වීමේ පහසුකම සකසන්න.",
    "basic11.title": "ඔබේ Appmaker පැතිකඩ සංස්කරණය කරන්න",
    "basic11.desc": "Appmaker හි ඔබේ පැතිකඩේ තොරතුරු වෙනස් කර සුරකින්න.",
    "facebook": "Facebook හි බලන්න",
    "return": "වීඩියෝව බැලූ පසු මෙතැනට නැවත පැමිණ පාඩම අවසන් කළ ලෙස සලකුණු කරන්න.",
    "advanced8.title": "API Page මඟින් බාහිර API එකක් සම්බන්ධ කරන්න",
    "advanced8.desc": "GET හෝ POST ඉල්ලීමක් සකසා, ආදාන සම්බන්ධ කර JSON දත්ත පෙන්වන්න. පළ කිරීමට පෙර API Page එක පරීක්ෂා කරන්න.",
    "spark1.title": "Appmaker Spark සමඟ ඇප් එකක් සාදන්න",
    "spark1.desc": "අලුත් ඇප් එකක් සාදන හැටි Appmaker Spark සමඟ පියවරෙන් පියවර ඉගෙන ගන්න.",
    "telegram1.title": "Signup.lk සමඟ ගෙවීම් සහිත Telegram නාලිකාවක් සාදන්න",
    "telegram1.desc": "ඔබේ Telegram නාලිකාවට ගෙවා එක් වීමට සාමාජිකයන්ට Signup.lk මඟින් පහසුකම් සලසන්න.",
    "support": "සහාය",
    "shortSearch": "පාඩම් සොයන්න",
    "navigation": "පාඩම් අතර යන්න",
    "ui.language": "භාෂාව",
    "ui.scrollTop": "ඉහළට යන්න",
    "section1.title": "ඔබේ පළමු ඇප් එක සාදන්න",
    "section1.desc": "ලියාපදිංචියේ සිට ඔබේ පළමු ඇප් එක පළ කිරීම දක්වා ඉගෙන ගන්න.",
    "section2.title": "ඔබේ ඇප් එක දියුණු කරන්න",
    "section2.desc": "පිවිසුම් බලන්න, ඇප් එක බෙදාගන්න සහ පුෂ් දැනුම්දීම් යවන්න.",
    "section3.title": "උසස් පිටු නිර්මාණය",
    "section3.desc": "පිටුවලට පෝරම, PDF, ඡන්ද විමසීම් සහ ප්‍රශ්නාවලි එක් කරන්න.",
    "section4.title": "Versa AI සමඟ සාදන්න",
    "section4.desc": "සරල උපදෙස් මගින් ඔබේ ඇප් එක සාදා යාවත්කාලීන කරන්න.",
    "section5.title": "මෙවලම් සහ විශේෂාංග",
    "section5.desc": "කණ්ඩායම් ප්‍රවේශය, ගෙවීම් සහ ඇප් සැකසුම් පාලනය කරන්න.",
    "section6.title": "විශේෂිත ටෙම්ප්ලේට්",
    "section6.desc": "වීඩියෝ, පණිවිඩ හෝ නිර්මාණ එකතු සඳහා ඇප් එකක් සාදන්න.",
    "section7.title": "අන්තර්ජාල වෙළඳසැලක් සාදන්න",
    "section7.desc": "භාණ්ඩ, වට්ටම් සහ ගෙවීම් ක්‍රම සකසන්න.",
    "section8.title": "Web Edge",
    "section8.desc": "Web Edge සමඟ පිටු සාදා පළ කර කළමනාකරණය කරන්න.",
    "webedge1.title": "WebEdge හි ලියාපදිංචි වන්නේ කොහොමද",
    "webedge1.desc": "webedge.biz හි account එකක් register කරන ආකාරය ඉගෙන ගන්න.",
    "webedge1.footerTitle": "APPMAKER පාඩම් — Web Edge",
    "webedge1.footerText": "Web Edge පාඩම 1 — ඔබගේ app web අත්දැකීම තවදුරටත් වැඩිදියුණු කරන්න.",
    "webedge2.title": "WebEdge සමඟ ආරම්භ වන්නේ කොහොමද",
    "webedge2.desc": "webedge.biz හි web services create කිරීම start කරන ආකාරය ඉගෙන ගන්න.",
    "webedge2.footerTitle": "APPMAKER පාඩම් — Web Edge",
    "webedge2.footerText": "Web Edge පාඩම 2 — ඔබගේ app web අත්දැකීම තවදුරටත් වැඩිදියුණු කරන්න.",
    "webedge3.title": "WebEdge හි page එකක් add කරන්නේ කොහොමද",
    "webedge3.desc": "webedge.biz හි අලුත් pages create කරන ආකාරය ඉගෙන ගන්න.",
    "webedge3.footerTitle": "APPMAKER පාඩම් — Web Edge",
    "webedge3.footerText": "Web Edge පාඩම 3 — ඔබගේ app web අත්දැකීම තවදුරටත් වැඩිදියුණු කරන්න.",
    "webedge4.title": "WebEdge page එකකට text, images, video add කරන්නේ කොහොමද",
    "webedge4.desc": "WebEdge page එකකට text, image, video elements add කරන ආකාරය ඉගෙන ගන්න.",
    "webedge4.footerTitle": "APPMAKER පාඩම් — Web Edge",
    "webedge4.footerText": "Web Edge පාඩම 4 — ඔබගේ app web අත්දැකීම තවදුරටත් වැඩිදියුණු කරන්න.",
    "webedge5.title": "WebEdge editor එක හුරු වෙමු",
    "webedge5.desc": "WebEdge editor එකේ main tools හඳුනාගෙන භාවිත කරන ආකාරය ඉගෙන ගන්න.",
    "webedge5.footerTitle": "APPMAKER පාඩම් — Web Edge",
    "webedge5.footerText": "Web Edge පාඩම 5 — ඔබගේ app web අත්දැකීම තවදුරටත් වැඩිදියුණු කරන්න.",
    "webedge6.title": "WebEdge හි Google Docs add කරන්නේ කොහොමද",
    "webedge6.desc": "WebEdge තුළ Google Docs embed කරන ආකාරය ඉගෙන ගන්න.",
    "webedge6.footerTitle": "APPMAKER පාඩම් — Web Edge",
    "webedge6.footerText": "Web Edge පාඩම 6 — ඔබගේ app web අත්දැකීම තවදුරටත් වැඩිදියුණු කරන්න.",
    "webedge7.title": "WebEdge හි page settings configure කරන්නේ කොහොමද",
    "webedge7.desc": "WebEdge හි pages configure කරන ආකාරය ඉගෙන ගන්න.",
    "webedge7.footerTitle": "APPMAKER පාඩම් — Web Edge",
    "webedge7.footerText": "Web Edge පාඩම 7 — ඔබගේ app web අත්දැකීම තවදුරටත් වැඩිදියුණු කරන්න.",
    "webedge8.title": "WebEdge හි app publish කරන්නේ කොහොමද",
    "webedge8.desc": "WebEdge හි ඔබේ app publish කරන ආකාරය ඉගෙන ගන්න.",
    "webedge8.footerTitle": "APPMAKER පාඩම් — Web Edge",
    "webedge8.footerText": "Web Edge පාඩම 8 — ඔබගේ app web අත්දැකීම තවදුරටත් වැඩිදියුණු කරන්න.",
    "webedge9.title": "WebEdge page එකකට links සහ buttons add කරන්නේ කොහොමද",
    "webedge9.desc": "WebEdge page එකකට links සහ buttons add කරන ආකාරය ඉගෙන ගන්න.",
    "webedge9.footerTitle": "APPMAKER පාඩම් — Web Edge",
    "webedge9.footerText": "Web Edge පාඩම 9 — ඔබගේ app web අත්දැකීම තවදුරටත් වැඩිදියුණු කරන්න.",
    "webedge10.title": "PUSH messages යවලා digital rewards add කරන්නේ කොහොමද",
    "webedge10.desc": "Users ලට push messages යවලා digital rewards ලබා දෙන ආකාරය ඉගෙන ගන්න.",
    "webedge10.footerTitle": "APPMAKER පාඩම් — Web Edge",
    "webedge10.footerText": "Web Edge පාඩම 10 — ඔබගේ app web අත්දැකීම තවදුරටත් වැඩිදියුණු කරන්න.",
    "webedge11.title": "WebEdge හි FAV icon එක add කරන්නේ කොහොමද",
    "webedge11.desc": "WebEdge website එකකට favicon add කරන ආකාරය ඉගෙන ගන්න.",
    "webedge11.footerTitle": "APPMAKER පාඩම් — Web Edge",
    "webedge11.footerText": "Web Edge පාඩම 11 — ඔබගේ app web අත්දැකීම තවදුරටත් වැඩිදියුණු කරන්න.",
    "webedge12.title": "WebEdge හි third-party access දෙන්නේ කොහොමද",
    "webedge12.desc": "ඔබේ WebEdge websites manage කරන්න third-party access ලබා දෙන ආකාරය ඉගෙන ගන්න.",
    "webedge12.footerTitle": "APPMAKER පාඩම් — Web Edge",
    "webedge12.footerText": "Web Edge පාඩම 12 — ඔබගේ app web අත්දැකීම තවදුරටත් වැඩිදියුණු කරන්න.",
    "webedge13.title": "WebEdge reports බලන්නේ කොහොමද",
    "webedge13.desc": "WebEdge reports access කරලා භාවිත කරන ආකාරය ඉගෙන ගන්න.",
    "webedge13.footerTitle": "APPMAKER පාඩම් — Web Edge",
    "webedge13.footerText": "Web Edge පාඩම 13 — ඔබගේ app web අත්දැකීම තවදුරටත් වැඩිදියුණු කරන්න.",
    "basic1.title": "Appmaker හි ලියාපදිංචි වන ආකාරය",
    "basic1.desc": "ඔබේ ගිණුම සාදා ගැනීමට, ජංගම අංකය තහවුරු කිරීමට සහ Appmaker ආරම්භ කිරීමට මුරපදයක් සැකසීමට ඉගෙන ගන්න.",
    "basic1.footerTitle": "APPMAKER පාඩම — ලියාපදිංචි වීම",
    "basic1.footerText": "මූලික පාඩම 1 — Appmaker හි ගොඩනැගීම ආරම්භ කිරීමට ඔබේ ගිණුම සාදා ජංගම අංකය තහවුරු කරන්න.",
    "basic2.title": "Appmaker හි ඇප් එකක් සාදන ආකාරය",
    "basic2.desc": "සැකිල්ලක් තෝරා, ඔබේ ඇප් නම් කර, Appmaker හි ඔබේ පළමු යෙදුම සාදන්න.",
    "basic2.footerTitle": "APPMAKER පාඩම — ඇප් සාදන්න",
    "basic2.footerText": "මූලික පාඩම 2 — Appmaker හි ඔබේ පළමු ඇප් සාදන සැකිල්ලක් තෝරන්න.",
    "basic3.title": "ඔබේ ඇප් එකට නව කාණ්ඩයක් එකතු කරන ආකාරය",
    "basic3.desc": "ඩෑෂ්බෝඩ් හරහා ගමන් කර, නව කාණ්ඩයක් එකතු කර, දායකත්ව විකල්ප සකස් කර, බැනර් රූපයක් උඩුගත කරන්න.",
    "basic3.footerTitle": "APPMAKER පාඩම — කාණ්ඩය එකතු කිරීම",
    "basic3.footerText": "මූලික පාඩම 3 — ඔබේ ඇප් අන්තර්ගතය සංවිධානය කිරීමට කාණ්ඩ එකතු කරන්න.",
    "basic4.title": "Appmaker හි නව පිටුවක් සාදන ආකාරය",
    "basic4.desc": "පිටු මාතෘකාව එකතු කර, ප්‍රකාශන දිනයන් කාලසටහන් ගෙඩා, ශ්‍රේණිගත කිරීම් සකසා, රූප, පෙළ සහ YouTube වීඩියෝ එකතු කරන්න.",
    "basic4.footerTitle": "APPMAKER පාඩම — පිටුවක් සාදන්න",
    "basic4.footerText": "මූලික පාඩම 4 — ඔබේ ඇප් එකට රිච් කන්ටෙන්ට් සහිත පිටු එකතු කරන්න.",
    "basic5.title": "ඩෑෂ්බෝඩ් හරහා පිටු කළමනාකරණය කරන ආකාරය",
    "basic5.desc": "ඔබේ ඇප් ඩෑෂ්බෝඩ් එකෙන් පිටු බලා, සංස්කරණය කර, අනුරූ කර, ඉවත් කරන ආකාරය ඉගෙන ගන්න.",
    "basic5.footerTitle": "APPMAKER පාඩම — පිටු කළමනාකරණය",
    "basic5.footerText": "මූලික පාඩම 5 — ඩෑෂ්බෝඩ් කළමනාකරණ මෙවලම් සමඟ ඔබේ පිටු සංවිධානය කරන්න.",
    "basic6.title": "Appmaker Text Editor භාවිතා කරන ආකාරය",
    "basic6.desc": "ශීර්ෂ, වර්ණ, ලැයිස්තු, සබැඳි, රූප සහ මූලික අකුරු රටා භාවිතා කර Appmaker text editor එකෙන් පිටු අන්තර්ගතය හැඩගස්වන්න.",
    "basic6.footerTitle": "APPMAKER පාඩම — Text Editor",
    "basic6.footerText": "මූලික පාඩම 6 — Appmaker text editor භාවිතයෙන් ඔබේ පිටු අන්තර්ගතය පැහැදිලිව හැඩගස්වන්න.",
    "basic7.title": "ඔබේ ඇප් එකේ පෙනුම සහ හැඟීම අභිරුචිකරණය කරන ආකාරය",
    "basic7.desc": "ඔබේ වෙළඳ නාමයට ගැළපෙන පසුබිම් වර්ණ, මෙනු වර්ණ සහ අකුරු රටා තෝරන්න.",
    "basic7.footerTitle": "ඇප් එකේ පෙනුම",
    "basic7.footerText": "වර්ණ සහ අකුරු වෙනස් කර ඇප් එකට අනන්‍ය පෙනුමක් දෙන්න.",
    "basic8.title": "ඔබේ ඇප් එකේ ලෝගෝව වෙනස් කරන ආකාරය",
    "basic8.desc": "ඔබේ ඇප් ලෝගෝව ඉක්මනින් යාවත්කාලීන කරන්න — නිවැරදි රූප ප්‍රමාණය සහ නව අනුමැතියකින් තොරව එය උඩුගත කරන ආකාරය ඉගෙන ගන්න.",
    "basic8.footerTitle": "APPMAKER පාඩම — ලෝගෝ වෙනස් කිරීම",
    "basic8.footerText": "මූලික පාඩම 8 — අලුත් approval එකක් නැතුව App logo එක update කරන විදිය ඉගෙනගන්න.",
    "basic9.title": "ප්‍රකාශ කිරීමට පෙර — සම්බන්ධතා තොරතුරු, රහස්‍යතා ප්‍රතිපත්තිය සහ \"අප ගැන\" එකතු කරන්න",
    "basic9.desc": "ඉදිරිපත් කිරීමට පෙර සම්බන්ධතා විස්තර, නියම සහ කොන්දේසි, රහස්‍යතා ප්‍රතිපත්තිය සහ \"අප ගැන\" කොටසකින් ඔබේ ඇප් සූදානම් බව සහතික කරන්න.",
    "basic9.footerTitle": "APPMAKER පාඩම — ප්‍රකාශනයට පෙර පිරික්සුම",
    "basic9.footerText": "මූලික පාඩම 9 — අනුමැතිය ඉදිරිපත් කිරීමට පෙර සියලු ඇප් විස්තර සම්පූර්ණ කරන්න.",
    "afterlaunch1.title": "ඔබේ ඇප් සාර්ථකත්වය නිරීක්ෂණය කරන ආකාරය — Analytics පැහැදිලි කිරීම",
    "afterlaunch1.desc": "ඔබේ ඇප් වැඩිදියුණු කිරීමට ක්‍රියාකාරී දායකයන්, පිටු දර්ශන, අක්‍රිය පරිශීලකයන් සහ අද්විතීය නරඹන්නන් ගැන දැනුවත් වන්න.",
    "afterlaunch1.footerTitle": "APPMAKER පාඩම — Analytics",
    "afterlaunch1.footerText": "ප්‍රකාශනයෙන් පසු පාඩම 1 — ඔබේ ඇප් සමඟ පරිශීලකයන් ක්‍රියා කරන ආකාරය Analytics සමඟ තේරුම් ගන්න.",
    "afterlaunch2.title": "ඔබේ ඇප් සඳහා අභිරුචි Website URL සකස් කරන ආකාරය",
    "afterlaunch2.desc": "ඔබේ ඇප් URL කළමනාකරණය කර, Appmaker ගබඩාවේ ලැයිස්තු ගත කර, වෘත්තීය පෙනුමක් සඳහා ඔබේ අභිරුචි ඩොමේන් සකස් කරන්න.",
    "afterlaunch2.footerTitle": "APPMAKER පාඩම — අභිරුචි URL",
    "afterlaunch2.footerText": "ප්‍රකාශනයෙන් පසු පාඩම 2 — අභිරුචි Website URL සමඟ ඔබේ ඇප් එකට වෘත්තීය අනන්‍යතාවක් ලබා දෙන්න.",
    "afterlaunch3.title": "Push Notifications යවා ඇප් පරිශීලකයන් ආකර්ෂණය කරන ආකාරය",
    "afterlaunch3.desc": "ක්ෂණික හෝ කාලසටහන් ගත Push Notifications යවා, විශේෂිත පරිශීලක කණ්ඩායම් ඉලක්ක කර, ඔබේ ඇප් වෙත නැවත යොමු කිරීමට සබැඳි එකතු කරන්න.",
    "afterlaunch3.footerTitle": "APPMAKER පාඩම — Push Notifications",
    "afterlaunch3.footerText": "ප්‍රකාශනයෙන් පසු පාඩම 3 — ඉලක්කගත Push Notifications සමඟ ඔබේ පරිශීලකයන් නැවත ආකර්ෂණය කරන්න.",
    "afterlaunch4.title": "ඔබගේ යෙදුම Google Play Store වෙත උඩුගත කරන ආකාරය",
    "afterlaunch4.desc": "Google Play Console නව ප්‍රකාශන ප්‍රවාහය අනුගමනය කර ඔබේ ඇප් එක Playstore වෙත upload කරන්න.",
    "afterlaunch4.footerTitle": "APPMAKER පාඩම — Google Playstore Upload",
    "afterlaunch4.footerText": "ප්‍රකාශනයෙන් පසු පාඩම 4 — නව console පියවර සමඟ ඔබේ ඇප් එක Google Playstore වෙත ප්‍රකාශ කරන්න.",
    "advanced1.title": "HTML සංස්කාරකයක් භාවිතයෙන් වෙබ් පිටුවක් සාදන ආකාරය",
    "advanced1.desc": "HTML සංස්කාරකය භාවිතා කර කේතය සමඟ අන්තර්ගතය එකතු කර, බැනර් රූප උඩුගත කර, ඔබේ පිටුව ප්‍රකාශ කරන්න.",
    "advanced1.footerTitle": "APPMAKER පාඩම — HTML සංස්කාරකය",
    "advanced1.footerText": "උසස් පාඩම 1 — ඇතුළත HTML සංස්කාරකය භාවිතා කර සම්පූර්ණ අභිරුචි පිටු සාදන්න.",
    "advanced2.title": "ඔබේ ඇප් පිටු වලට PDF ගොනු එකතු කරන ආකාරය",
    "advanced2.desc": "ඔබේ ඇප් පිටු වෙත PDFs උඩුගත කර, කවර රූප සකස් කර, පරිශීලකයන්ට ගොනුව බාගත හෝ කියවීමට ලබා දිය හැකිද යන්න පාලනය කරන්න.",
    "advanced2.footerTitle": "APPMAKER පාඩම — PDF පිටු",
    "advanced2.footerText": "උසස් පාඩම 2 — බාගත කළ හැකි හෝ කියවීමට ලෙස PDF අන්තර්ගතයෙන් ඔබේ ඇප් පොහොසත් කරන්න.",
    "advanced3.title": "පිටු අදහස් සහ පණිවිඩ කළමනාකරණය කරන ආකාරය",
    "advanced3.desc": "ඔබේ පිටු වල අදහස් සහ පණිවිඩ සක්‍රිය කර, පරිශීලකයන්ට පිළිතුරු දී, ගොන්න පණිවිඩ යවා, ඔබේ ප්‍රතිචාර කාලසටහන් ගත කරන්න.",
    "advanced3.footerTitle": "APPMAKER පාඩම — අදහස් සහ පණිවිඩ",
    "advanced3.footerText": "උසස් පාඩම 3 — අදහස් සහ පණිවිඩ හරහා ප්‍රජාව ගොඩ නගා පරිශීලක ආකර්ෂණය වැඩිදියුණු කරන්න.",
    "advanced4.title": "ඔබේ පිටු වල අභිරුචි ෆෝම් එකතු කර කළමනාකරණය කරන ආකාරය",
    "advanced4.desc": "සමීක්ෂා, ප්‍රතිපෝෂණ ෆෝම් සහ MCQ ප්‍රශ්නාවලිය සාදා, කාල සීමා සකස් කර, පරිශීලක ප්‍රතිචාර බාගත කරන්න.",
    "advanced4.footerTitle": "APPMAKER පාඩම — අභිරුචි ෆෝම්",
    "advanced4.footerText": "උසස් පාඩම 4 — අභිරුචි ෆෝම් සහ ප්‍රශ්නාවලිය හරහා පරිශීලකයන්ගෙන් වටිනා දත්ත සේකරණය කරන්න.",
    "advanced5.title": "RSS Feeds භාවිතයෙන් ඔබේ පිටුව ස්වයංක්‍රීයව යාවත්කාලීන කරන ආකාරය",
    "advanced5.desc": "ඔබේ ඇප් පිටුවට RSS feed සම්බන්ධ කර, අන්තර්ගතය ස්වයංක්‍රීයව යාවත්කාලීන වන ලෙස කළමනාකරණය කරන්න — එක් වරක් සකසා, ඉදිරියට ධාවනය කරන්න.",
    "advanced5.footerTitle": "APPMAKER පාඩම — RSS Feeds",
    "advanced5.footerText": "උසස් පාඩම 5 — ඔබේ ඇප් අන්තර්ගතය ස්වයංක්‍රීයව නැවුම්ව තබා ගන්නා RSS feeds සමඟ කාලය ඉතිරි කරන්න.",
    "advanced6.title": "ඔබේ ඇප් එකට ඡන්ද (Poll) විශේෂාංගය එකතු කරන ආකාරය",
    "advanced6.desc": "ඡන්ද ශිල්පිය සක්‍රිය කර, ආරම්භ සහ අවසන් දිනයන් සකස් කර, රූප සහිත ප්‍රශ්න එකතු කර, සජීව ප්‍රතිඵල පරීක්ෂා කරන්න.",
    "advanced6.footerTitle": "APPMAKER පාඩම — ඡන්ද (Poll)",
    "advanced6.footerText": "උසස් පාඩම 6 — අන්තර්ක්‍රියාකාරී Polls සමඟ ඔබේ ප්‍රේක්ෂකයන් ආකර්ෂණය කර ඡන්ද රේඛී කාල ප්‍රතිඵල ලබා ගන්න.",
    "advanced7.title": "ඔබේ Education App එක සඳහා අභිරුචි Quizzes සහ MCQs සාදන ආකාරය!",
    "advanced7.desc": "Education Template භාවිතයෙන් ප්‍රශ්න, ලකුණු, ටයිමර් සහ ලකුණු අනුව පිටු සංචාලනය සමඟ අභිරුචි quizzes සහ MCQs සාදන ආකාරය ඉගෙන ගන්න.",
    "advanced7.footerTitle": "APPMAKER පාඩම — Quizzes සහ MCQs",
    "advanced7.footerText": "උසස් පාඩම 7 — ටයිමර්, ලකුණු සහ score-based navigation සමඟ quiz සහ MCQ ප්‍රවාහ ගොඩනගන්න.",
    "versaai1.title": "Versa AI සමඟ මිනිත්තු කිහිපයකින් ඔබේ ඇප් ගොඩ නගන්න",
    "versaai1.desc": "ඔබේ ඇප් කාණ්ඩ, අන්තර්ගතය සහ රූප ස්වයංක්‍රීයව සාදා ගැනීමට Versa AI භාවිතා කරන්න — ඔබේ අදහස විස්තර කර AI ට වැඩ කිරීමට ඉඩ දෙන්න.",
    "versaai1.footerTitle": "APPMAKER පාඩම — Versa AI සමඟ ගොඩ නගන්න",
    "versaai1.footerText": "Versa AI පාඩම 1 — ඔබේ ඇප් අදහස විස්තර කර Versa AI ස්වයංක්‍රීයව ගොඩ නගනු බලන්න.",
    "versaai2.title": "Versa AI සමඟ තත්පර කිහිපයකින් ඇප් පිටු සහ කාණ්ඩ සොයා ගන්න",
    "versaai2.desc": "සරල Versa AI ප්‍රොම්ප්ට් භාවිතා කර ඔබේ ඇප් සියලු පිටු සහ කාණ්ඩ ඉක්මනින් ලැයිස්තු ගත කරන්න.",
    "versaai2.footerTitle": "APPMAKER පාඩම — Versa AI සෙවීම",
    "versaai2.footerText": "Versa AI පාඩම 2 — AI-ශක්‍ය ප්‍රොම්ප්ට් භාවිතා කර ඔබේ ඇප් ඕනෑම පිටුවක් හෝ කාණ්ඩයක් ක්ෂණිකව සොයා ගන්න.",
    "versaai3.title": "Versa AI භාවිතයෙන් ඔබේ ඇප් ඉක්මනින් යාවත්කාලීන කරන ආකාරය",
    "versaai3.desc": "කේත ලිවීමකින් තොරව පෙළ ප්‍රොම්ප්ට් භාවිතා කර ඔබේ ඇප් එකට නව කාණ්ඩ සහ පිටු එකතු කරන්න.",
    "versaai3.footerTitle": "APPMAKER පාඩම — Versa AI සමඟ යාවත්කාලීන",
    "versaai3.footerText": "Versa AI පාඩම 3 — Versa AI ප්‍රොම්ප්ට් සමඟ ඔබේ ඇප් ක්ෂණිකව යාවත්කාලීන කිරීමෙන් නැවුම්ව හා ක්‍රවර්ධනය කරන්න.",
    "versaai4.title": "Versa AI භාවිතයෙන් පවත්නා කාණ්ඩයක් සංස්කරණය කරන ආකාරය",
    "versaai4.desc": "සරල පෙළ ප්‍රොම්ප්ට් සමඟ ඔබේ ඇප් කාණ්ඩ ක්ෂණිකව සංස්කරණය කරන්න — කේතයකින් තොරව නම්, ගෙවීම් විකල්ප සහ තවත් දේ වෙනස් කරන්න.",
    "versaai4.footerTitle": "APPMAKER පාඩම — Versa AI සමඟ කාණ්ඩ සංස්කරණය",
    "versaai4.footerText": "Versa AI පාඩම 4 — එක් වාක්‍යයකින් කාණ්ඩ සංස්කරණය කිරීමෙන් Versa AI ප්‍රගුණ කරන්න.",
    "other1.title": "ඔබේ ඇප් නිර්මාණය කිරීමේ ගැටලු ද? අපිට කරන්න ඉඩ දෙන්න",
    "other1.desc": "ඔබේ නිශ්චිත අවශ්‍යතා මත ඔබේ ඇප් නිර්මාණය කිරීමට Appmaker විශේෂඥ කණ්ඩායමට ලබා දිය හැකි 'Design My App' විශේෂාංගය භාවිතා කරන්න.",
    "other1.footerTitle": "APPMAKER පාඩම — Design My App",
    "other1.footerText": "අනෙකුත් විශේෂාංග 1 — ඔබේ අන්තර්ගතය කෙරෙහි අවධානය යොමු කිරීමට Appmaker කණ්ඩායමට නිර්මාණය සිදු කිරීමට ඉඩ දෙන්න.",
    "other2.title": "Appmaker හි දෝෂ වාර්තා කරන ආකාරය",
    "other2.desc": "ඉක්මන් සහාය සඳහා 'Report Bug' විශේෂාංගය භාවිතා කර Screenshots සමඟ තාක්ෂණික ගැටලු Appmaker කණ්ඩායමට ඉදිරිපත් කරන්න.",
    "other2.footerTitle": "APPMAKER පාඩම — දෝෂ වාර්තා කිරීම",
    "other2.footerText": "අනෙකුත් විශේෂාංග 2 — විස්තරාත්මක දෝෂ වාර්තා ඉදිරිපත් කිරීමෙන් Appmaker කණ්ඩායමෙන් ඉක්මන් සහාය ලබා ගන්න.",
    "other3.title": "ඔබේ කණ්ඩායම සමඟ ඇප් ප්‍රවේශය බෙදාගන්නේ කෙසේද",
    "other3.desc": "ඔබේ ඇප් ඩෑෂ්බෝඩ් කණ්ඩායම් සාමාජිකයන් සමඟ ආරක්ෂිතව බෙදාගෙන, නිශ්චිත අවසර ලබා දී, ඕනෑ ඕනෑ ඕනෑ ඕනෑ ඕනෑ ඕනෑ",
    "other3.footerTitle": "APPMAKER පාඩම — කණ්ඩායම් ප්‍රවේශය",
    "other3.footerText": "අනෙකුත් විශේෂාංග 3 — ඔබේ කණ්ඩායම සමඟ පාලිත ප්‍රවේශය බෙදාගැනීමෙන් කාර්යක්ෂමව සහයෝගීතාව දක්වන්න.",
    "other4.title": "Wizard විකල්පය භාවිතයෙන් ඇප් නිර්මාණය කරන ආකාරය",
    "other4.desc": "ක්‍රමානුකූලව ඇප් නිර්මාණය කිරීමට Wizard භාවිතා කරන්න — සැකිලි තෝරා, ලෝගෝ උඩුගත කර, කාණ්ඩ එකතු කර, කළමනාකාරි ක්‍රමවේදයකින් පිටු ප්‍රකාශ කරන්න.",
    "other4.footerTitle": "APPMAKER පාඩම — Wizard ගොඩ නැගිල්ල",
    "other4.footerText": "අනෙකුත් විශේෂාංග 4 — Wizard විකල්පය ආරම්භකයන් සම්පූර්ණ ඇප් නිර්මාණ ක්‍රියාවලිය හරහා ගෙන යයි.",
    "other5.title": "ඔබේ PWA ඇප් හි FAV Icon වෙනස් කරන ආකාරය",
    "other5.desc": "ඔබේ PWA ස්වකීය favicon සමඟ අභිරුචිකරණය කරන්න — 32x32 Icon සාදා ඔබේ ඇප් නිර්මාණ සැකසුම් හරහා එය උඩුගත කරන ආකාරය ඉගෙන ගන්න.",
    "other5.footerTitle": "APPMAKER පාඩම — FAV Icon",
    "other5.footerText": "අනෙකුත් විශේෂාංග 5 — අභිරුචි FAV icon සමඟ ඔබේ PWA නිමවූ, බ්‍රෑන්ඩ් කළ පෙනුමක් ලබා දෙන්න.",
    "other6.title": "ඔබේ App Maker ඩෑෂ්බෝඩ් ප්‍රගුණ කරන්න — Profile, AI Credits සහ තවත්",
    "other6.desc": "ඔබේ Profile කළමනාකරණය කර, Versa AI Credits පරීක්ෂා කර, ගෙවීම් හසුරවා, බිල්පත් ඉතිහාසය සමාලෝචනය කර, ඔබේ ජයග්‍රහණ නිරීක්ෂණය කරන්න.",
    "other6.footerTitle": "APPMAKER පාඩම — Profile ඩෑෂ්බෝඩ්",
    "other6.footerText": "අනෙකුත් විශේෂාංග 6 — ඔබේ Appmaker ගිණුම කළමනාකරණය කිරීම ගැන දැන ගත යුතු සෑම දෙයක්ම.",
    "other7.title": "Appmaker Store එක",
    "other7.desc": "Appmaker Store එකෙන් publish කරපු Appmaker apps browse කරලා PWA හෝ APK හරහා access කරන්න පුළුවන්.",
    "other7.footerTitle": "APPMAKER පාඩම — The Appmaker Store",
    "other7.footerText": "අනෙකුත් විශේෂාංග 7 — publish කරපු Appmaker apps browse කරලා PWA හෝ APK sideloading හරහා access කරන්න.",
    "other8.title": "ඔබේ App එකේ Card Payments සක්‍රීය කරන්නේ කොහොමද!",
    "other8.desc": "Genie gateway එක connect කරලා users ලට card payments මඟින් subscribe වෙන්න enable කරන විදිහ ඉගෙන ගන්න.",
    "other8.footerTitle": "APPMAKER පාඩම — Card Payments සක්‍රීය කිරීම",
    "other8.footerText": "අනෙකුත් විශේෂාංග 8 — Genie enable කරලා, subscription amount set කරලා, users ලට card payments ලේසි කරන්න.",
    "specialised1.title": "Restaurant App template එකෙන් app එකක් හදන්නේ කොහොමද",
    "specialised1.desc": "Appmaker තුළ Restaurant App template එක භාවිතා කර app setup එක පටන් ගන්නා ආකාරය ඉගෙන ගන්න.",
    "specialised1.footerTitle": "APPMAKER පාඩම — විශේෂිත ටෙම්ප්ලේට් 1",
    "specialised1.footerText": "විශේෂිත ටෙම්ප්ලේට් පාඩම 1 — පළමු කේන්ද්‍රීය ටෙම්ප්ලේට් ප්‍රවාහයෙන් ආරම්භ කරන්න.",
    "specialised2.title": "Travel App template එකෙන් app එකක් හදන්නේ කොහොමද",
    "specialised2.desc": "Travel App template එක select කරලා content සහ sections set කරන ආකාරය ඉගෙන ගන්න.",
    "specialised2.footerTitle": "APPMAKER පාඩම — විශේෂිත ටෙම්ප්ලේට් 2",
    "specialised2.footerText": "විශේෂිත ටෙම්ප්ලේට් පාඩම 2 — ඊළඟ ටෙම්ප්ලේට් විශ්වාසයෙන් සකස් කරන්න.",
    "specialised3.title": "Property App template එකෙන් app එකක් හදන්නේ කොහොමද",
    "specialised3.desc": "Property App template එකෙන් app එකක් create කරලා publish-ready settings complete කරන ආකාරය ඉගෙන ගන්න.",
    "specialised3.footerTitle": "APPMAKER පාඩම — විශේෂිත ටෙම්ප්ලේට් 3",
    "specialised3.footerText": "විශේෂිත ටෙම්ප්ලේට් පාඩම 3 — මෙම කොටස සම්පූර්ණ කරන්න.",
    "ecommerce1.title": "E-commerce app එකක් හදන්න පළමු පියවර",
    "ecommerce1.desc": "Appmaker තුළ e-commerce template setup එකේ පළමු පියවර ඉගෙන ගන්න.",
    "ecommerce1.footerTitle": "APPMAKER පාඩම — ඊ-වාණිජ ටෙම්ප්ලේට් 1",
    "ecommerce1.footerText": "ඊ-වාණිජ ටෙම්ප්ලේට් පාඩම 1 — Start building your store workflow in Appmaker.",
    "ecommerce2.title": "Store structure එක setup කරන්නේ කොහොමද",
    "ecommerce2.desc": "ඔබේ e-commerce template structure සහ options configure කිරීම ඉදිරියට ගෙන යන්න.",
    "ecommerce2.footerTitle": "APPMAKER පාඩම — ඊ-වාණිජ ටෙම්ප්ලේට් 2",
    "ecommerce2.footerText": "ඊ-වාණිජ ටෙම්ප්ලේට් පාඩම 2 — Continue with the next store setup step.",
    "ecommerce3.title": "Products සහ store details refine කරන්නේ කොහොමද",
    "ecommerce3.desc": "ඔබේ app සඳහා වැදගත් e-commerce template details add කරලා refine කරන ආකාරය ඉගෙන ගන්න.",
    "ecommerce3.footerTitle": "APPMAKER පාඩම — ඊ-වාණිජ ටෙම්ප්ලේට් 3",
    "ecommerce3.footerText": "ඊ-වාණිජ ටෙම්ප්ලේට් පාඩම 3 — Refine your template configuration with confidence.",
    "ecommerce4.title": "Store features expand කරන්නේ කොහොමද",
    "ecommerce4.desc": "Appmaker තුළ lesson 4 හරහා ඔබේ store features තවදුරටත් expand කරන ආකාරය ඉගෙන ගන්න.",
    "ecommerce4.footerTitle": "APPMAKER පාඩම — ඊ-වාණිජ ටෙම්ප්ලේට් 4",
    "ecommerce4.footerText": "ඊ-වාණිජ ටෙම්ප්ලේට් පාඩම 4 — Build out more e-commerce functionality.",
    "ecommerce5.title": "E-commerce setup flow එක continue කරන්නේ කොහොමද",
    "ecommerce5.desc": "lesson 5 updates සමඟ e-commerce template flow එක continue කරන ආකාරය ඉගෙන ගන්න.",
    "ecommerce5.footerTitle": "APPMAKER පාඩම — ඊ-වාණිජ ටෙම්ප්ලේට් 5",
    "ecommerce5.footerText": "ඊ-වාණිජ ටෙම්ප්ලේට් පාඩම 5 — Keep progressing through your store setup.",
    "ecommerce6.title": "Store settings advance කරන්නේ කොහොමද",
    "ecommerce6.desc": "Appmaker e-commerce template configure කිරීමේ හයවැනි පියවර ඉගෙන ගන්න.",
    "ecommerce6.footerTitle": "APPMAKER පාඩම — ඊ-වාණිජ ටෙම්ප්ලේට් 6",
    "ecommerce6.footerText": "ඊ-වාණිජ ටෙම්ප්ලේට් පාඩම 6 — Configure additional store details.",
    "ecommerce7.title": "Store experience optimize කරන්නේ කොහොමද",
    "ecommerce7.desc": "lesson 7 වෙත ගොස් ඔබේ e-commerce template setup එක optimize කරන ආකාරය ඉගෙන ගන්න.",
    "ecommerce7.footerTitle": "APPMAKER පාඩම — ඊ-වාණිජ ටෙම්ප්ලේට් 7",
    "ecommerce7.footerText": "ඊ-වාණිජ ටෙම්ප්ලේට් පාඩම 7 — Optimize your store experience step by step.",
    "ecommerce8.title": "Final setup පෙර settings finalize කරන්නේ කොහොමද",
    "ecommerce8.desc": "lesson 8 හරහා බහුතර template settings finalize කරන ආකාරය ඉගෙන ගන්න.",
    "ecommerce8.footerTitle": "APPMAKER පාඩම — ඊ-වාණිජ ටෙම්ප්ලේට් 8",
    "ecommerce8.footerText": "ඊ-වාණිජ ටෙම්ප්ලේට් පාඩම 8 — Finalize core setup before the last lesson.",
    "ecommerce9.title": "සම්පූර්ණ E-commerce setup එක complete කරන්නේ කොහොමද",
    "ecommerce9.desc": "අවසාන e-commerce template lesson එක complete කරලා ඔබේ full setup එක review කරන ආකාරය ඉගෙන ගන්න.",
    "ecommerce9.footerTitle": "APPMAKER පාඩම — ඊ-වාණිජ ටෙම්ප්ලේට් 9",
    "ecommerce9.footerText": "ඊ-වාණිජ ටෙම්ප්ලේට් පාඩම 9 — Complete the full e-commerce template journey.",
    "skip": "අන්තර්ගතයට යන්න",
    "tutorials": "පාඩම්",
    "open": "Appmaker විවෘත කරන්න",
    "light": "ලා පැහැති තේමාවට මාරු වන්න",
    "dark": "අඳුරු තේමාවට මාරු වන්න",
    "ask": "අද ඔබ ඉගෙන ගන්න",
    "learn": "කැමති මොනවාද?",
    "intro": "Appmaker සමඟ ඔබේම ඇප් එක සාදා, ප්‍රකාශයට පත් කර, දියුණු කරන හැටි ඉගෙන ගන්න.",
    "search": "පාඩම්, මාතෘකා හෝ විශේෂාංග සොයන්න",
    "clear": "සෙවුම මකන්න",
    "empty": "පාඩම් හමු වුණේ නැහැ. වෙනත් වචනයක් යොදා බලන්න.",
    "popular": "ජනප්‍රිය සෙවුම්",
    "publish": "ප්‍රකාශයට පත් කිරීම",
    "pdf": "PDF එකක් එක් කරන්න",
    "push": "පුෂ් දැනුම්දීම්",
    "form": "පෝරමයක් සාදන්න",
    "app": "ඇප් එකක් සාදන්න",
    "ai": "Versa AI සමඟ සාදන්න",
    "store": "වෙළඳසැලක් අරඹන්න",
    "track": "කාර්යසාධනය බලන්න",
    "send": "දැනුම්දීම් යවන්න",
    "live": "ඇප් එක පළ කරන්න",
    "new": "Appmaker භාවිතයට අලුත්ද?",
    "first": "ලියාපදිංචියේ සිට පළ කිරීම දක්වා සරල පාඩම් 11කින් ඔබේ පළමු ඇප් එක සාදන්න.",
    "start": "ඉගෙන ගන්න පටන් ගන්න",
    "resume": "දිගටම ඉගෙන ගන්න",
    "quick": "ඔබට කරන්න අවශ්‍ය මොකක්ද?",
    "courses": "පාඨමාලා බලන්න",
    "all": "සියලුම පාඩම්",
    "lessons": "පාඩම්",
    "lesson": "පාඩම",
    "close": "වසන්න",
    "prev": "කලින් පාඩම",
    "next": "ඊළඟ පාඩම",
    "mark": "අවසන් කළ ලෙස සලකුණු කරන්න",
    "undo": "අවසන් කළ ලකුණ ඉවත් කරන්න",
    "done": "සම්පූර්ණයි",
    "current": "දැනට බලන පාඩම",
    "outline": "පාඨමාලාවේ පාඩම්",
    "crumb": "සංචලනය",
    "request": "කාඩ්පත් ගෙවීම් ඉල්ලුම් පෝරමය",
    "console": "නව Google Developer Console සැකැස්ම බලන්න",
    "flow": "Google Play Store හි පළ කිරීමේ වෙනස්කම්",
    "basic10.desc": "ඔබේ ඇප් අනුමැතිය සඳහා ඉදිරිපත් කර, විස්තර සහ ලෝගෝ එකතු කර, SMS මූල පද සහ ක්‍රියාකරු බිල්පත් සකස් කර, ඔබේ අනුමැතිය තත්ත්වය පරීක්ෂා කරන්න.",
    "basic10.footerText": "මූලික පාඩම 10 — අවසාන පියවර: ඔබේ ඇප් ඉදිරිපත් කර පරිශීලකයන් සඳහා සජීව කරන්න.",
    "basic10.footerTitle": "APPMAKER පාඩම — ඇප් ප්‍රකාශනය",
    "basic10.title": "ඇප් එක පළ කර ඉක්මනින් අනුමැතිය ලබා ගන්නා හැටි"
  },
  "ta": {
    "section9.title": "Appmaker Spark",
    "section9.desc": "Appmaker Spark மூலம் உங்கள் முதல் ஆப்பை உருவாக்குங்கள்.",
    "section10.title": "கட்டண Telegram சேனல்கள்",
    "section10.desc": "Signup.lk மூலம் Telegram சேனலுக்குக் கட்டண அணுகலை அமைக்கவும்.",
    "basic11.title": "உங்கள் Appmaker சுயவிவரத்தைத் திருத்துங்கள்",
    "basic11.desc": "Appmaker இல் உங்கள் சுயவிவரத் தகவல்களைத் திருத்திச் சேமியுங்கள்.",
    "facebook": "Facebook இல் பார்க்கவும்",
    "return": "வீடியோவைப் பார்த்த பிறகு இங்கே திரும்பி இந்தப் பாடத்தை முடித்ததாகக் குறிக்கவும்.",
    "advanced8.title": "API Page மூலம் வெளிப்புற API ஒன்றை இணைக்கவும்",
    "advanced8.desc": "GET அல்லது POST கோரிக்கையை அமைத்து, உள்ளீடுகளை இணைத்து JSON தரவைக் காட்டுங்கள். வெளியிடும் முன் API Page ஐச் சோதியுங்கள்.",
    "spark1.title": "Appmaker Spark மூலம் ஆப்பை உருவாக்குங்கள்",
    "spark1.desc": "Appmaker Spark இல் புதிய ஆப்பை உருவாக்கும் படிகளைப் பின்பற்றுங்கள்.",
    "telegram1.title": "Signup.lk மூலம் கட்டண Telegram சேனலை உருவாக்குங்கள்",
    "telegram1.desc": "உங்கள் Telegram சேனலில் உறுப்பினர்கள் கட்டணம் செலுத்திச் சேர Signup.lk ஐப் பயன்படுத்துங்கள்.",
    "support": "உதவி",
    "shortSearch": "பாடங்களைத் தேடுங்கள்",
    "navigation": "பாட வழிசெலுத்தல்",
    "ui.language": "மொழி",
    "ui.scrollTop": "மேலே செல்ல",
    "section1.title": "உங்கள் முதல் ஆப்பை உருவாக்குங்கள்",
    "section1.desc": "பதிவு முதல் உங்கள் முதல் ஆப்பை வெளியிடுவது வரை கற்றுக்கொள்ளுங்கள்.",
    "section2.title": "உங்கள் ஆப்பை வளர்த்திடுங்கள்",
    "section2.desc": "வருகைகளைக் கண்காணித்து ஆப்பைப் பகிர்ந்து புஷ் அறிவிப்புகளை அனுப்புங்கள்.",
    "section3.title": "மேம்பட்ட பக்க உருவாக்கம்",
    "section3.desc": "பக்கங்களில் படிவங்கள், PDF, வாக்கெடுப்புகள் மற்றும் வினாடி வினாக்களைச் சேருங்கள்.",
    "section4.title": "Versa AI மூலம் உருவாக்குங்கள்",
    "section4.desc": "எளிய வழிமுறைகள் மூலம் ஆப்பை உருவாக்கிப் புதுப்பியுங்கள்.",
    "section5.title": "கருவிகளும் அம்சங்களும்",
    "section5.desc": "குழு அணுகல், கட்டணங்கள் மற்றும் ஆப் அமைப்புகளை நிர்வகியுங்கள்.",
    "section6.title": "சிறப்பு டெம்ப்ளேட்டுகள்",
    "section6.desc": "வீடியோ, செய்திப் பரிமாற்றம் அல்லது படைப்புத் தொகுப்புக்கான ஆப்பை உருவாக்குங்கள்.",
    "section7.title": "இணையக் கடையை உருவாக்குங்கள்",
    "section7.desc": "பொருட்கள், தள்ளுபடிகள் மற்றும் கட்டண முறைகளை அமைக்கவும்.",
    "section8.title": "Web Edge",
    "section8.desc": "Web Edge மூலம் பக்கங்களை வடிவமைத்து வெளியிட்டு நிர்வகியுங்கள்.",
    "webedge1.title": "WebEdge-ல் register செய்வது எப்படி",
    "webedge1.desc": "webedge.biz-ல் account register செய்வது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "webedge1.footerTitle": "APPMAKER பாடம் — Web Edge",
    "webedge1.footerText": "Web Edge பாடம் 1 — உங்கள் app web அனுபவத்தை மேலும் மேம்படுத்துங்கள்.",
    "webedge2.title": "WebEdge-ல் தொடங்குவது எப்படி",
    "webedge2.desc": "webedge.biz-ல் web services உருவாக்கத் தொடங்குவது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "webedge2.footerTitle": "APPMAKER பாடம் — Web Edge",
    "webedge2.footerText": "Web Edge பாடம் 2 — உங்கள் app web அனுபவத்தை மேலும் மேம்படுத்துங்கள்.",
    "webedge3.title": "WebEdge-ல் page சேர்ப்பது எப்படி",
    "webedge3.desc": "webedge.biz-ல் புதிய pages create செய்வது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "webedge3.footerTitle": "APPMAKER பாடம் — Web Edge",
    "webedge3.footerText": "Web Edge பாடம் 3 — உங்கள் app web அனுபவத்தை மேலும் மேம்படுத்துங்கள்.",
    "webedge4.title": "WebEdge page-க்கு text, images மற்றும் video சேர்ப்பது எப்படி",
    "webedge4.desc": "WebEdge page-க்கு text, image மற்றும் video elements சேர்ப்பது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "webedge4.footerTitle": "APPMAKER பாடம் — Web Edge",
    "webedge4.footerText": "Web Edge பாடம் 4 — உங்கள் app web அனுபவத்தை மேலும் மேம்படுத்துங்கள்.",
    "webedge5.title": "WebEdge editor-ஐ அறிந்து கொள்ளுங்கள்",
    "webedge5.desc": "WebEdge editor-ன் main tools மற்றும் பயன்பாட்டை அறிந்து கொள்ளுங்கள்.",
    "webedge5.footerTitle": "APPMAKER பாடம் — Web Edge",
    "webedge5.footerText": "Web Edge பாடம் 5 — உங்கள் app web அனுபவத்தை மேலும் மேம்படுத்துங்கள்.",
    "webedge6.title": "WebEdge-ல் Google Docs சேர்ப்பது எப்படி",
    "webedge6.desc": "WebEdge-ல் Google Docs embed செய்வது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "webedge6.footerTitle": "APPMAKER பாடம் — Web Edge",
    "webedge6.footerText": "Web Edge பாடம் 6 — உங்கள் app web அனுபவத்தை மேலும் மேம்படுத்துங்கள்.",
    "webedge7.title": "WebEdge page configure செய்வது எப்படி",
    "webedge7.desc": "WebEdge-ல் pages configure செய்வது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "webedge7.footerTitle": "APPMAKER பாடம் — Web Edge",
    "webedge7.footerText": "Web Edge பாடம் 7 — உங்கள் app web அனுபவத்தை மேலும் மேம்படுத்துங்கள்.",
    "webedge8.title": "WebEdge-ல் app publish செய்வது எப்படி",
    "webedge8.desc": "WebEdge-ல் உங்கள் app publish செய்வது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "webedge8.footerTitle": "APPMAKER பாடம் — Web Edge",
    "webedge8.footerText": "Web Edge பாடம் 8 — உங்கள் app web அனுபவத்தை மேலும் மேம்படுத்துங்கள்.",
    "webedge9.title": "WebEdge page-க்கு links மற்றும் buttons சேர்ப்பது எப்படி",
    "webedge9.desc": "WebEdge page-க்கு links மற்றும் buttons சேர்ப்பது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "webedge9.footerTitle": "APPMAKER பாடம் — Web Edge",
    "webedge9.footerText": "Web Edge பாடம் 9 — உங்கள் app web அனுபவத்தை மேலும் மேம்படுத்துங்கள்.",
    "webedge10.title": "PUSH messages அனுப்பி digital rewards சேர்ப்பது எப்படி",
    "webedge10.desc": "Users-க்கு push messages அனுப்பவும் digital rewards வழங்கவும் எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "webedge10.footerTitle": "APPMAKER பாடம் — Web Edge",
    "webedge10.footerText": "Web Edge பாடம் 10 — உங்கள் app web அனுபவத்தை மேலும் மேம்படுத்துங்கள்.",
    "webedge11.title": "WebEdge-ல் FAV icon சேர்ப்பது எப்படி",
    "webedge11.desc": "WebEdge website-க்கு favicon சேர்ப்பது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "webedge11.footerTitle": "APPMAKER பாடம் — Web Edge",
    "webedge11.footerText": "Web Edge பாடம் 11 — உங்கள் app web அனுபவத்தை மேலும் மேம்படுத்துங்கள்.",
    "webedge12.title": "WebEdge-ல் third party access கொடுப்பது எப்படி",
    "webedge12.desc": "Third parties-க்கு WebEdge websites manage செய்ய access கொடுப்பது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "webedge12.footerTitle": "APPMAKER பாடம் — Web Edge",
    "webedge12.footerText": "Web Edge பாடம் 12 — உங்கள் app web அனுபவத்தை மேலும் மேம்படுத்துங்கள்.",
    "webedge13.title": "WebEdge reports access செய்வது எப்படி",
    "webedge13.desc": "WebEdge-ல் reports access செய்து பயன்படுத்துவது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "webedge13.footerTitle": "APPMAKER பாடம் — Web Edge",
    "webedge13.footerText": "Web Edge பாடம் 13 — உங்கள் app web அனுபவத்தை மேலும் மேம்படுத்துங்கள்.",
    "basic1.title": "Appmaker இல் பதிவு செய்வது எப்படி",
    "basic1.desc": "உங்கள் கணக்கை உருவாக்கி, மொபைல் எண்ணை சரிபார்த்து, Appmaker இல் தொடங்க கடவுச்சொல் அமைக்கக் கற்றுக்கொள்ளுங்கள்.",
    "basic1.footerTitle": "APPMAKER பயிற்சி — பதிவு செய்தல்",
    "basic1.footerText": "அடிப்படை பாடம் 1 — Appmaker இல் கட்டமைக்கத் தொடங்க உங்கள் கணக்கை உருவாக்கி மொபைல் எண்ணை சரிபாருங்கள்.",
    "basic2.title": "Appmaker இல் ஆப் ஒன்றை உருவாக்குவது எப்படி",
    "basic2.desc": "ஒரு டெம்ப்ளேட்டை தேர்ந்தெடுத்து, உங்கள் ஆப்பிற்கு பெயரிட்டு, Appmaker இல் முதல் பயன்பாட்டை உருவாக்குங்கள்.",
    "basic2.footerTitle": "APPMAKER பயிற்சி — ஆப் உருவாக்கம்",
    "basic2.footerText": "அடிப்படை பாடம் 2 — Appmaker இல் முதல் ஆப் உருவாக்க டெம்ப்ளேட் தேர்ந்தெடுக்கவும்.",
    "basic3.title": "உங்கள் ஆப்பில் புதிய வகையை சேர்ப்பது எப்படி",
    "basic3.desc": "டாஷ்போர்டில் செல்லி, புதிய வகையை சேர்த்து, சந்தா விருப்பங்களை அமைத்து, பேனர் படம் பதிவேற்றுங்கள்.",
    "basic3.footerTitle": "APPMAKER பயிற்சி — வகை சேர்க்கவும்",
    "basic3.footerText": "அடிப்படை பாடம் 3 — உங்கள் ஆப் உள்ளடக்கத்தை ஒழுங்கமைக்க வகைகள் சேர்க்கவும்.",
    "basic4.title": "Appmaker இல் புதிய பக்கம் உருவாக்குவது எப்படி",
    "basic4.desc": "பக்க தலைப்பு சேர்த்து, வெளியிடும் தேதிகளை திட்டமிட்டு, தரவரிசை அமைத்து, படங்கள், உரை மற்றும் YouTube வீடியோக்கள் சேர்க்கவும்.",
    "basic4.footerTitle": "APPMAKER பயிற்சி — பக்கம் உருவாக்கம்",
    "basic4.footerText": "அடிப்படை பாடம் 4 — உங்கள் ஆப்பில் செழுமையான உள்ளடக்கத்துடன் பக்கங்கள் சேர்க்கவும்.",
    "basic5.title": "உங்கள் டாஷ்போர்டில் பக்கங்களை நிர்வகிப்பது எப்படி",
    "basic5.desc": "உங்கள் ஆப் டாஷ்போர்டிலிருந்து பக்கங்களை பார்க்கவும், திருத்தவும், நகலெடுக்கவும், நீக்கவும் கற்றுக்கொள்ளுங்கள்.",
    "basic5.footerTitle": "APPMAKER பயிற்சி — பக்கங்களை நிர்வகி",
    "basic5.footerText": "அடிப்படை பாடம் 5 — டாஷ்போர்ட் நிர்வாக கருவிகளுடன் உங்கள் பக்கங்களை ஒழுங்கமைக்கவும்.",
    "basic6.title": "Appmaker Text Editor-ஐ பயன்படுத்துவது எப்படி",
    "basic6.desc": "தலைப்புகள், நிறங்கள், பட்டியல்கள், இணைப்புகள், படங்கள் மற்றும் அடிப்படை எழுத்து வடிவமைப்பைப் பயன்படுத்தி Appmaker text editor மூலம் பக்க உள்ளடக்கத்தை வடிவமைக்கவும்.",
    "basic6.footerTitle": "APPMAKER பயிற்சி — Text Editor",
    "basic6.footerText": "அடிப்படை பாடம் 6 — Appmaker text editor மூலம் உங்கள் பக்க உள்ளடக்கத்தை தெளிவாக வடிவமைக்கவும்.",
    "basic7.title": "உங்கள் ஆப்பின் தோற்றத்தை தனிப்பயனாக்குவது எப்படி",
    "basic7.desc": "உங்கள் பிராண்டுக்கு ஏற்ற பின்னணி நிறங்கள், வழிசெலுத்தல் பட்டி நிறங்கள் மற்றும் எழுத்துருக்களைத் தேர்ந்தெடுங்கள்.",
    "basic7.footerTitle": "ஆப்பின் தோற்றம்",
    "basic7.footerText": "நிறங்களையும் எழுத்துருக்களையும் மாற்றி உங்கள் ஆப்பிற்குத் தனித்துவமான தோற்றத்தைக் கொடுங்கள்.",
    "basic8.title": "உங்கள் ஆப் லோகோவை மாற்றுவது எப்படி",
    "basic8.desc": "உங்கள் ஆப் லோகோவை விரைவாக புதுப்பிக்கவும் — சரியான படத்தின் அளவு மற்றும் புதிய அனுமோதன தேவையின்றி பதிவேற்றுவது எப்படி என்று கற்றுக்கொள்ளுங்கள்.",
    "basic8.footerTitle": "APPMAKER பயிற்சி — லோகோ மாற்றம்",
    "basic8.footerText": "அடிப்படை பாடம் 8 — மீண்டும் அனுமோதன சமர்ப்பிக்காமல் எந்த நேரத்திலும் லோகோவை புதுப்பிக்கவும்.",
    "basic9.title": "வெளியிடுவதற்கு முன் — தொடர்பு தகவல், தனியுரிமைக் கொள்கை மற்றும் எங்களை பற்றி சேர்க்கவும்",
    "basic9.desc": "சமர்ப்பிக்கும் முன் தொடர்பு விவரங்கள், விதிமுறைகள், தனியுரிமைக் கொள்கை மற்றும் எங்களை பற்றி பகுதியுடன் உங்கள் ஆப் தயாராக இருப்பதை உறுதி செய்யுங்கள்.",
    "basic9.footerTitle": "APPMAKER பயிற்சி — வெளியீட்டிற்கு முன் சரிபார்ப்பு",
    "basic9.footerText": "அடிப்படை பாடம் 9 — அனுமோதனத்திற்கு சமர்ப்பிக்கும் முன் அனைத்து ஆப் விவரங்களையும் பூர்த்தி செய்யுங்கள்.",
    "afterlaunch1.title": "உங்கள் ஆப்பின் வெற்றியை கண்காணிப்பது எப்படி — Analytics விளக்கம்",
    "afterlaunch1.desc": "உங்கள் ஆப்பை மேம்படுத்த செயலில் உள்ள சந்தாதாரர்கள், பக்க காட்சிகள், செயலற்ற பயனர்கள் மற்றும் தனிப்பட்ட பார்வையாளர் எண்ணிக்கையை புரிந்துகொள்ளுங்கள்.",
    "afterlaunch1.footerTitle": "APPMAKER பயிற்சி — Analytics",
    "afterlaunch1.footerText": "வெளியீட்டிற்கு பிறகு பாடம் 1 — Analytics மூலம் பயனர்கள் உங்கள் ஆப்புடன் எவ்வாறு தொடர்பு கொள்கிறார்கள் என்பதை புரிந்துகொள்ளுங்கள்.",
    "afterlaunch2.title": "உங்கள் ஆப்பிற்கு தனிப்பயன் Website URL அமைப்பது எப்படி",
    "afterlaunch2.desc": "உங்கள் ஆப் URL நிர்வகித்து, Appmaker ஸ்டோரில் பட்டியலிட்டு, தொழில்முறை தோற்றத்திற்காக உங்கள் சொந்த டொமைன் அமைக்கவும்.",
    "afterlaunch2.footerTitle": "APPMAKER பயிற்சி — தனிப்பயன் URL",
    "afterlaunch2.footerText": "வெளியீட்டிற்கு பிறகு பாடம் 2 — தனிப்பயன் Website URL மூலம் உங்கள் ஆப்பிற்கு தொழில்முறை அடையாளம் கொடுங்கள்.",
    "afterlaunch3.title": "Push Notifications அனுப்பி ஆப் பயனர்களை ஈர்ப்பது எப்படி",
    "afterlaunch3.desc": "உடனடி அல்லது திட்டமிட்ட Push Notifications அனுப்பி, குறிப்பிட்ட பயனர் குழுக்களை இலக்கு வைத்து, ஆப்பிற்கு திரும்ப அழைக்கும் இணைப்புகள் சேர்க்கவும்.",
    "afterlaunch3.footerTitle": "APPMAKER பயிற்சி — Push Notifications",
    "afterlaunch3.footerText": "வெளியீட்டிற்கு பிறகு பாடம் 3 — இலக்கு Push Notifications மூலம் உங்கள் பயனர்களை மீண்டும் ஈர்க்கவும்.",
    "afterlaunch4.title": "உங்கள் ஆப்பை Google Play Store-இல் பதிவேற்றுவது எப்படி",
    "afterlaunch4.desc": "Google Play Console இன் புதிய வெளியீட்டு செயல்முறையை பின்பற்றி உங்கள் ஆப்பை Playstore இல் பதிவேற்றவும்.",
    "afterlaunch4.footerTitle": "APPMAKER பயிற்சி — Google Playstore Upload",
    "afterlaunch4.footerText": "வெளியீட்டிற்கு பிறகு பாடம் 4 — புதுப்பிக்கப்பட்ட console படிகளுடன் உங்கள் ஆப்பை Google Playstore இல் வெளியிடுங்கள்.",
    "advanced1.title": "HTML ஆசிரியர் மூலம் வலை பக்கம் உருவாக்குவது எப்படி",
    "advanced1.desc": "HTML ஆசிரியரைப் பயன்படுத்தி குறியீட்டுடன் உள்ளடக்கம் சேர்த்து வடிவமைத்து, பேனர் படங்கள் பதிவேற்றி, பக்கத்தை வெளியிடுங்கள்.",
    "advanced1.footerTitle": "APPMAKER பயிற்சி — HTML ஆசிரியர்",
    "advanced1.footerText": "மேம்பட்ட பாடம் 1 — உள்ளமைக்கப்பட்ட HTML ஆசிரியர் மூலம் முழுமையான தனிப்பயன் பக்கங்களை உருவாக்குங்கள்.",
    "advanced2.title": "உங்கள் ஆப் பக்கங்களில் PDF கோப்புகளை சேர்ப்பது எப்படி",
    "advanced2.desc": "உங்கள் ஆப் பக்கங்களில் PDFகளை பதிவேற்றி, கவர் படங்கள் அமைத்து, பயனர்கள் கோப்பை பதிவிறக்கலாமா அல்லது படிக்கலாமா என்று கட்டுப்படுத்துங்கள்.",
    "advanced2.footerTitle": "APPMAKER பயிற்சி — PDF பக்கங்கள்",
    "advanced2.footerText": "மேம்பட்ட பாடம் 2 — பதிவிறக்கக்கூடிய அல்லது படிக்க மட்டுமான PDF உள்ளடக்கத்துடன் உங்கள் ஆப்பை மேம்படுத்துங்கள்.",
    "advanced3.title": "பக்க கருத்துகள் மற்றும் செய்திகளை நிர்வகிப்பது எப்படி",
    "advanced3.desc": "உங்கள் பக்கங்களில் கருத்துகள் மற்றும் செய்திகளை இயக்கி, பயனர்களுக்கு பதிலளித்து, மொத்த செய்திகள் அனுப்பி, பதில்களை திட்டமிடுங்கள்.",
    "advanced3.footerTitle": "APPMAKER பயிற்சி — கருத்துகள் & செய்திகள்",
    "advanced3.footerText": "மேம்பட்ட பாடம் 3 — கருத்துகள் மற்றும் செய்திகள் மூலம் சமூகம் கட்டி பயனர் ஈடுபாட்டை அதிகரிக்கவும்.",
    "advanced4.title": "உங்கள் பக்கங்களில் தனிப்பயன் படிவங்களை சேர்த்து நிர்வகிப்பது எப்படி",
    "advanced4.desc": "கணக்கெடுப்புகள், கருத்து படிவங்கள் மற்றும் MCQ வினாடிவினா உருவாக்கி, நேர வரம்புகள் அமைத்து, பயனர் பதில்களை பதிவிறக்குங்கள்.",
    "advanced4.footerTitle": "APPMAKER பயிற்சி — தனிப்பயன் படிவங்கள்",
    "advanced4.footerText": "மேம்பட்ட பாடம் 4 — தனிப்பயன் படிவங்கள் மற்றும் வினாடிவினா மூலம் பயனர்களிடமிருந்து மதிப்புமிக்க தரவு சேகரிக்கவும்.",
    "advanced5.title": "RSS Feeds மூலம் உங்கள் பக்கத்தை தானாக புதுப்பிப்பது எப்படி",
    "advanced5.desc": "உங்கள் ஆப் பக்கத்தில் RSS feed இணைத்து, உள்ளடக்கம் தானாக புதுப்பிக்கப்படுமாறு அமைக்கவும் — ஒரு முறை அமைத்து இயங்கட்டும்.",
    "advanced5.footerTitle": "APPMAKER பயிற்சி — RSS Feeds",
    "advanced5.footerText": "மேம்பட்ட பாடம் 5 — உங்கள் ஆப் உள்ளடக்கத்தை தானாக புதுமையாக வைக்கும் RSS feeds மூலம் நேரம் மிச்சப்படுத்துங்கள்.",
    "advanced6.title": "உங்கள் ஆப்பில் வாக்கெடுப்பு (Poll) அம்சம் சேர்ப்பது எப்படி",
    "advanced6.desc": "வாக்கெடுப்புகளை இயக்கி, தொடக்க மற்றும் முடிவு தேதிகள் அமைத்து, படங்களுடன் கேள்விகள் சேர்த்து, நேரடி முடிவுகளை சரிபாருங்கள்.",
    "advanced6.footerTitle": "APPMAKER பயிற்சி — வாக்கெடுப்புகள்",
    "advanced6.footerText": "மேம்பட்ட பாடம் 6 — ஊடாடும் வாக்கெடுப்புகள் மூலம் உங்கள் பார்வையாளர்களை ஈர்த்து நேரடி வாக்குகளை சேகரிக்கவும்.",
    "advanced7.title": "உங்கள் Education App-ல் Custom Quizzes & MCQs உருவாக்குவது எப்படி!",
    "advanced7.desc": "Education Template பயன்படுத்தி கேள்விகள், மதிப்பெண் புள்ளிகள், டைமர்கள், மற்றும் score அடிப்படையிலான page navigation உடன் custom quizzes மற்றும் MCQs உருவாக்க கற்றுக்கொள்ளுங்கள்.",
    "advanced7.footerTitle": "APPMAKER பயிற்சி — Quizzes & MCQs",
    "advanced7.footerText": "மேம்பட்ட பாடம் 7 — டைமர், புள்ளிகள், மற்றும் score அடிப்படையிலான navigation உடன் quiz மற்றும் MCQ ஓட்டங்களை உருவாக்குங்கள்.",
    "versaai1.title": "Versa AI மூலம் நிமிடங்களில் உங்கள் ஆப்பை கட்டமைக்கவும்",
    "versaai1.desc": "உங்கள் ஆப்பின் வகைகள், உள்ளடக்கம் மற்றும் படங்களை தானாக உருவாக்க Versa AI பயன்படுத்துங்கள் — உங்கள் யோசனையை விவரித்து AI வேலை செய்யட்டும்.",
    "versaai1.footerTitle": "APPMAKER பயிற்சி — Versa AI மூலம் கட்டமைக்கவும்",
    "versaai1.footerText": "Versa AI பாடம் 1 — உங்கள் ஆப் யோசனையை விவரித்து Versa AI தானாக கட்டமைப்பதை பாருங்கள்.",
    "versaai2.title": "Versa AI மூலம் வினாடிகளில் ஆப் பக்கங்கள் மற்றும் வகைகளை கண்டறியவும்",
    "versaai2.desc": "எளிய Versa AI ப்ராம்ப்ட்கள் மூலம் உங்கள் ஆப்பின் அனைத்து பக்கங்கள் மற்றும் வகைகளை விரைவாக பட்டியலிடுங்கள்.",
    "versaai2.footerTitle": "APPMAKER பயிற்சி — Versa AI தேடல்",
    "versaai2.footerText": "Versa AI பாடம் 2 — AI-இயக்கப்பட்ட ப்ராம்ப்ட்கள் மூலம் உங்கள் ஆப்பில் எந்த பக்கம் அல்லது வகையையும் உடனடியாக கண்டறியுங்கள்.",
    "versaai3.title": "Versa AI பயன்படுத்தி உங்கள் ஆப்பை விரைவாக புதுப்பிப்பது எப்படி",
    "versaai3.desc": "குறியீடு தேவையின்றி உரை ப்ராம்ப்ட்கள் மூலம் உங்கள் ஏற்கனவே உள்ள ஆப்பில் புதிய வகைகள் மற்றும் பக்கங்களை சேர்க்கவும்.",
    "versaai3.footerTitle": "APPMAKER பயிற்சி — Versa AI மூலம் புதுப்பிப்பு",
    "versaai3.footerText": "Versa AI பாடம் 3 — Versa AI ப்ராம்ப்ட்களுடன் உங்கள் ஆப்பை உடனடியாக புதுப்பித்து புதுமையாகவும் வளர்ந்து கொண்டிருக்கவும்.",
    "versaai4.title": "Versa AI மூலம் ஏற்கனவே உள்ள வகையை திருத்துவது எப்படி",
    "versaai4.desc": "எளிய உரை ப்ராம்ப்ட்களுடன் உங்கள் ஆப்பின் வகைகளை உடனடியாக திருத்துங்கள் — குறியீடின்றி பெயர்கள், கட்டண விருப்பங்கள் மற்றும் பலவற்றை மாற்றுங்கள்.",
    "versaai4.footerTitle": "APPMAKER பயிற்சி — Versa AI மூலம் வகை திருத்தம்",
    "versaai4.footerText": "Versa AI பாடம் 4 — ஒரு வாக்கியத்தில் வகைகளை திருத்துவதன் மூலம் Versa AI ஐ தேர்ச்சி பெறுங்கள்.",
    "other1.title": "உங்கள் ஆப்பை வடிவமைக்க சிரமப்படுகிறீர்களா? நாங்கள் செய்கிறோம்",
    "other1.desc": "உங்கள் சரியான தேவைகளின் படி உங்கள் ஆப்பை வடிவமைக்க Appmaker நிபுணர் குழுவை பெற 'Design My App' அம்சத்தை பயன்படுத்துங்கள்.",
    "other1.footerTitle": "APPMAKER பயிற்சி — Design My App",
    "other1.footerText": "மற்ற அம்சங்கள் 1 — உங்கள் உள்ளடக்கத்தில் கவனம் செலுத்த Appmaker குழு வடிவமைப்பை கவனிக்கட்டும்.",
    "other2.title": "Appmaker இல் பிழைகளை அறிக்கையிடுவது எப்படி",
    "other2.desc": "விரைவான ஆதரவிற்காக 'Report Bug' அம்சம் பயன்படுத்தி screenshots உடன் தொழில்நுட்ப சிக்கல்களை Appmaker குழுவிடம் நேரடியாக சமர்ப்பிக்கவும்.",
    "other2.footerTitle": "APPMAKER பயிற்சி — பிழை அறிக்கை",
    "other2.footerText": "மற்ற அம்சங்கள் 2 — விரிவான பிழை அறிக்கைகளை சமர்ப்பித்து Appmaker குழுவிடம் விரைவான உதவி பெறுங்கள்.",
    "other3.title": "உங்கள் குழுவுடன் ஆப் அணுகலை பகிர்வது எப்படி",
    "other3.desc": "உங்கள் ஆப் டாஷ்போர்டை குழு உறுப்பினர்களுடன் பாதுகாப்பாக பகிர்ந்து, குறிப்பிட்ட அனுமதிகள் வழங்கி, எந்த நேரத்திலும் அணுகலை நிர்வகிக்கவும் அல்லது அகற்றவும்.",
    "other3.footerTitle": "APPMAKER பயிற்சி — குழு அணுகல்",
    "other3.footerText": "மற்ற அம்சங்கள் 3 — உங்கள் குழுவுடன் கட்டுப்படுத்தப்பட்ட அணுகலை பகிர்வதன் மூலம் திறமையாக ஒத்துழையுங்கள்.",
    "other4.title": "Wizard விருப்பம் மூலம் ஆப் உருவாக்குவது எப்படி",
    "other4.desc": "படிப்படியாக ஆப் உருவாக்க Wizard பயன்படுத்துங்கள் — டெம்ப்ளேட்டுகள் தேர்ந்தெடுத்து, லோகோ பதிவேற்றி, வகைகள் சேர்த்து, வழிகாட்டப்பட்ட ஓட்டத்தில் பக்கங்கள் வெளியிடுங்கள்.",
    "other4.footerTitle": "APPMAKER பயிற்சி — Wizard Builder",
    "other4.footerText": "மற்ற அம்சங்கள் 4 — Wizard விருப்பம் தொடக்கநிலையினரை முழு ஆப் உருவாக்க செயல்முறையிலும் வழிகாட்டுகிறது.",
    "other5.title": "உங்கள் PWA ஆப்பில் FAV Icon மாற்றுவது எப்படி",
    "other5.desc": "உங்கள் சொந்த favicon உடன் PWA ஐ தனிப்பயனாக்குங்கள் — 32x32 Icon உருவாக்கி உங்கள் ஆப் வடிவமைப்பு அமைப்புகள் மூலம் பதிவேற்றுவது எப்படி என்று கற்றுக்கொள்ளுங்கள்.",
    "other5.footerTitle": "APPMAKER பயிற்சி — FAV Icon",
    "other5.footerText": "மற்ற அம்சங்கள் 5 — தனிப்பயன் FAV icon மூலம் உங்கள் PWA க்கு செம்மையான, பிராண்டட் தோற்றம் கொடுங்கள்.",
    "other6.title": "உங்கள் App Maker Dashboard மாஸ்டர் செய்யுங்கள் — Profile, AI Credits மற்றும் மேலும்",
    "other6.desc": "உங்கள் Profile நிர்வகித்து, Versa AI Credits சரிபார்த்து, கொடுப்பனவுகளை கையாண்டு, பில்லிங் வரலாறு மதிப்பாய்வு செய்து, சாதனைகளை கண்காணிக்கவும்.",
    "other6.footerTitle": "APPMAKER பயிற்சி — Profile Dashboard",
    "other6.footerText": "மற்ற அம்சங்கள் 6 — உங்கள் Appmaker கணக்கை நிர்வகிப்பது பற்றி தெரிந்துகொள்ள வேண்டிய அனைத்தும்.",
    "other7.title": "Appmaker Store",
    "other7.desc": "Published Appmaker apps கண்டுபிடித்து, PWA அல்லது Android APK sideloading மூலம் access செய்வது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "other7.footerTitle": "APPMAKER பயிற்சி — The Appmaker Store",
    "other7.footerText": "மற்ற அம்சங்கள் 7 — publish செய்யப்பட்ட Appmaker apps-ஐ browse செய்து PWA அல்லது APK sideloading மூலம் அணுகுங்கள்.",
    "other8.title": "App-க்கு card payments enable செய்வது எப்படி",
    "other8.desc": "Users credit/debit cards மூலம் subscribe செய்ய Genie card payments enable செய்வது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "other8.footerTitle": "APPMAKER பயிற்சி — Card Payments Enable",
    "other8.footerText": "மற்ற அம்சங்கள் 8 — Genie அமைத்து, subscription தொகையை நிர்ணயித்து, users-க்கு card மூலம் கட்டணத்தை எளிதாக்குங்கள்.",
    "specialised1.title": "Video App உருவாக்குவது எப்படி",
    "specialised1.desc": "YouTube, online class அல்லது creator video content காக Glix template மூலம் video App உருவாக்குவது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "specialised1.footerTitle": "APPMAKER வழிகாட்டி — சிறப்பு டெம்ப்ளேட் 1",
    "specialised1.footerText": "சிறப்பு டெம்ப்ளேட் பாடம் 1 — முதல் கவனம் செலுத்திய டெம்ப்ளேட்டுடன் தொடங்குங்கள்.",
    "specialised2.title": "Messaging app உருவாக்குவது எப்படி",
    "specialised2.desc": "Appmaker platform பயன்படுத்தி P2P Chat app ஒன்றை step-by-step உருவாக்குவது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "specialised2.footerTitle": "APPMAKER வழிகாட்டி — சிறப்பு டெம்ப்ளேட் 2",
    "specialised2.footerText": "சிறப்பு டெம்ப்ளேட் பாடம் 2 — அடுத்த டெம்ப்ளேட்டை நம்பிக்கையுடன் அமைக்கவும்.",
    "specialised3.title": "Portfolio app உருவாக்குவது எப்படி",
    "specialised3.desc": "உங்கள் work, photos மற்றும் projects காட்ட Appmaker-ல் Portfolio App உருவாக்குவது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "specialised3.footerTitle": "APPMAKER வழிகாட்டி — சிறப்பு டெம்ப்ளேட் 3",
    "specialised3.footerText": "சிறப்பு டெம்ப்ளேட் பாடம் 3 — இந்த பிரிவை முழுமையாக்குங்கள்.",
    "ecommerce1.title": "E-commerce store உருவாக்குவது எப்படி",
    "ecommerce1.desc": "Appmaker-ல் online store உருவாக்கி, products சேர்த்து, shipping rules அமைப்பது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "ecommerce1.footerTitle": "APPMAKER வழிகாட்டி — E-commerce டெம்ப்ளேட் 1",
    "ecommerce1.footerText": "E-commerce டெம்ப்ளேட் பாடம் 1 — Start building your store workflow in Appmaker.",
    "ecommerce2.title": "Banners, logos, footer image மற்றும் favicon சேர்ப்பது எப்படி",
    "ecommerce2.desc": "Appmaker e-commerce app-க்கு banners, logos, footer images மற்றும் favicon சேர்ப்பது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "ecommerce2.footerTitle": "APPMAKER வழிகாட்டி — E-commerce டெம்ப்ளேட் 2",
    "ecommerce2.footerText": "E-commerce டெம்ப்ளேட் பாடம் 2 — Continue with the next store setup step.",
    "ecommerce3.title": "Bank transfers-ஐ payment method ஆக சேர்ப்பது எப்படி",
    "ecommerce3.desc": "Appmaker e-commerce app-ல் bank transfers-ஐ payment method ஆக சேர்ப்பது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "ecommerce3.footerTitle": "APPMAKER வழிகாட்டி — E-commerce டெம்ப்ளேட் 3",
    "ecommerce3.footerText": "E-commerce டெம்ப்ளேட் பாடம் 3 — Refine your template configuration with confidence.",
    "ecommerce4.title": "Discounts சேர்ப்பது எப்படி",
    "ecommerce4.desc": "Appmaker e-commerce app-க்கு promotional discounts சேர்ப்பது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "ecommerce4.footerTitle": "APPMAKER வழிகாட்டி — E-commerce டெம்ப்ளேட் 4",
    "ecommerce4.footerText": "E-commerce டெம்ப்ளேட் பாடம் 4 — Build out more e-commerce functionality.",
    "ecommerce5.title": "Blog சேர்ப்பது எப்படி",
    "ecommerce5.desc": "Appmaker e-commerce app-க்கு blog சேர்ப்பது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "ecommerce5.footerTitle": "APPMAKER வழிகாட்டி — E-commerce டெம்ப்ளேட் 5",
    "ecommerce5.footerText": "E-commerce டெம்ப்ளேட் பாடம் 5 — Keep progressing through your store setup.",
    "ecommerce6.title": "iBuy store manager-ஐ அறிந்து கொள்ளுங்கள்",
    "ecommerce6.desc": "Mobile மூலம் store manage செய்ய iBuy store manager பயன்படுத்துவது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "ecommerce6.footerTitle": "APPMAKER வழிகாட்டி — E-commerce டெம்ப்ளேட் 6",
    "ecommerce6.footerText": "E-commerce டெம்ப்ளேட் பாடம் 6 — Configure additional store details.",
    "ecommerce7.title": "E-commerce wizard பயன்படுத்துவது எப்படி",
    "ecommerce7.desc": "Appmaker E-commerce Wizard பயன்படுத்தி store உருவாக்குவது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "ecommerce7.footerTitle": "APPMAKER வழிகாட்டி — E-commerce டெம்ப்ளேட் 7",
    "ecommerce7.footerText": "E-commerce டெம்ப்ளேட் பாடம் 7 — Optimize your store experience step by step.",
    "ecommerce8.title": "Digital products சேர்ப்பது எப்படி",
    "ecommerce8.desc": "Appmaker e-commerce template-க்கு digital products சேர்ப்பது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "ecommerce8.footerTitle": "APPMAKER வழிகாட்டி — E-commerce டெம்ப்ளேட் 8",
    "ecommerce8.footerText": "E-commerce டெம்ப்ளேட் பாடம் 8 — Finalize core setup before the last lesson.",
    "ecommerce9.title": "Cash on delivery-க்கு convenience fee சேர்ப்பது எப்படி",
    "ecommerce9.desc": "Cash on delivery orders-க்கு convenience fee சேர்ப்பது எப்படி என்பதை கற்றுக்கொள்ளலாம்.",
    "ecommerce9.footerTitle": "APPMAKER வழிகாட்டி — E-commerce டெம்ப்ளேட் 9",
    "ecommerce9.footerText": "E-commerce டெம்ப்ளேட் பாடம் 9 — Complete the full e-commerce template journey.",
    "skip": "உள்ளடக்கத்திற்குச் செல்லவும்",
    "tutorials": "பயிற்சிகள்",
    "open": "Appmaker திறக்கவும்",
    "light": "வெளிர் தோற்றத்திற்கு மாறவும்",
    "dark": "இருண்ட தோற்றத்திற்கு மாறவும்",
    "ask": "இன்று நீங்கள் என்ன",
    "learn": "கற்றுக்கொள்ள விரும்புகிறீர்கள்?",
    "intro": "Appmaker மூலம் உங்கள் சொந்த ஆப்பை உருவாக்கவும் வெளியிடவும் வளர்க்கவும் கற்றுக்கொள்ளுங்கள்.",
    "search": "பாடங்கள், தலைப்புகள் அல்லது அம்சங்களைத் தேடுங்கள்",
    "clear": "தேடலை அழிக்கவும்",
    "empty": "பாடங்கள் கிடைக்கவில்லை. வேறொரு சொல்லை முயற்சிக்கவும்.",
    "popular": "பிரபலமானவை",
    "publish": "வெளியிடுதல்",
    "pdf": "PDF சேர்க்கவும்",
    "push": "புஷ் அறிவிப்புகள்",
    "form": "படிவம் உருவாக்கவும்",
    "app": "ஆப் உருவாக்கவும்",
    "ai": "Versa AI மூலம் உருவாக்கவும்",
    "store": "கடை அமைக்கவும்",
    "track": "செயல்திறனைப் பார்க்கவும்",
    "send": "அறிவிப்புகள் அனுப்பவும்",
    "live": "ஆப்பை வெளியிடவும்",
    "new": "Appmaker உங்களுக்குப் புதிதா?",
    "first": "பதிவு முதல் வெளியீடு வரை 11 எளிய பாடங்களில் உங்கள் முதல் ஆப்பை உருவாக்குங்கள்.",
    "start": "கற்கத் தொடங்குங்கள்",
    "resume": "தொடர்ந்து கற்கவும்",
    "quick": "நீங்கள் என்ன செய்ய விரும்புகிறீர்கள்?",
    "courses": "பாடநெறிகளைப் பாருங்கள்",
    "all": "அனைத்துப் பயிற்சிகளும்",
    "lessons": "பாடங்கள்",
    "lesson": "பாடம்",
    "close": "மூடவும்",
    "prev": "முந்தைய பாடம்",
    "next": "அடுத்த பாடம்",
    "mark": "முடித்ததாகக் குறிக்கவும்",
    "undo": "முடித்த குறியை நீக்கவும்",
    "done": "முடிக்கப்பட்டது",
    "current": "தற்போதைய பாடம்",
    "outline": "பாடநெறியின் பாடங்கள்",
    "crumb": "வழிசெலுத்தல்",
    "request": "அட்டை கட்டண விண்ணப்பப் படிவம்",
    "console": "புதிய Google Developer Console அமைப்பைப் பாருங்கள்",
    "flow": "Google Play Store வெளியீட்டு மாற்றங்கள்",
    "basic10.desc": "உங்கள் ஆப்பை அனுமோதனத்திற்கு சமர்ப்பித்து, விவரங்களும் லோகோவும் சேர்த்து, SMS முக்கிய வார்த்தைகள் மற்றும் ஆபரேட்டர் பில்லிங் அமைத்து, உங்கள் அனுமோதன நிலையை சரிபாருங்கள்.",
    "basic10.footerText": "அடிப்படை பாடம் 10 — இறுதி படி: உங்கள் ஆப்பை சமர்ப்பித்து பயனர்களுக்கு நேரடியாக்குங்கள்.",
    "basic10.footerTitle": "APPMAKER பயிற்சி — ஆப் வெளியீடு",
    "basic10.title": "உங்கள் ஆப்பை வெளியிட்டு விரைவாக ஒப்புதல் பெறுவது எப்படி"
  }
};

  const icons = {
    globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
    book: 'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',
    moon: 'M21 14A9.5 9.5 0 0 1 10 3a9.5 9.5 0 1 0 11 11Z',
    sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
    down: 'M6 9l6 6 6-6', left: 'M15 6l-6 6 6 6', right: 'M9 6l6 6-6 6',
    up: 'M12 21V3m-7 7 7-7 7 7', arrow: 'M3 12h18m-7-7 7 7-7 7',
    external: 'M5 19 19 5M6 5h13v13', close: 'm6 6 12 12M6 18 18 6',
    search: 'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 6 6',
    phone: 'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M10 5h4m-3 14h2',
    spark: 'M10 3Q9 12 2 13q7 1 8 9 1-8 8-9-7-1-8-10M19 2v6m-3-3h6m-3 12v4m-2-2h4',
    file: 'M5 2h9l5 5v15H5zM14 2v6h5M9 13h6m-6 4h4',
    form: 'M9 5H5v17h14V5h-4M9 2h6v5H9zM9 12h6m-6 5h6',
    bell: 'M10 4a6 6 0 0 0-4 6q0 5-3 7h18q-3-2-3-7a6 6 0 0 0-6-6V2m-2 18q2 3 4 0',
    bag: 'M5 7h14l2 15H3zM9 10V5a3 3 0 0 1 6 0v5',
    chart: 'M3 3v18h18M8 16v-4m5 4V6m5 10V9',
    rocket: 'M6 12Q11 2 22 2q0 11-10 16zM8 9H4l-2 5 5-1m8 3v4l-5 2 1-5m-5 0-4 5 5-2m11-12a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
    check: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7 12l3 3 7-7',
    play: 'M6 3v18l14-9z'
  };
  const $ = selector => document.querySelector(selector);
  const each = (selector, fn) => document.querySelectorAll(selector).forEach(fn);
  each('[data-icon]', el => {
    el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' + icons[el.dataset.icon] + '"/></svg>';
  });

  const courses = Object.values(academyCourses);
  const lessons = courses.flatMap(course => course.lessons);
  const courseFor = lesson => courses.find(c => c.lessons.includes(lesson));
  const lesson = lessons.find(l => l.file === location.pathname.split('/').pop());
  const prefix = document.body.dataset.lessons;
  const dialog = $('dialog');
  const input = $('input[type=search]');
  const langSelect = $('.language select');
  const toggle = $('[data-theme-toggle]');
  const complete = $('#complete');
  let lang = read('am_tutorial_lang');
  if (!Object.hasOwn(i18n, lang)) lang = 'en';
  const t = key => i18n[lang][key];
  const title = item => t(item.key + '.title');
  const desc = item => t(item.key + '.desc');
  const id = item => item.file.slice(0, -5);
  function loadMap(key) {
    try {
      const obj = JSON.parse(read(key));
      if (obj && typeof obj === 'object' && !Array.isArray(obj)) return obj;
    } catch {}
    return {};
  }

  // The old map recorded page views only. Never infer completion from it.
  const visitedKey = 'am_visited_lessons';
  const completedKey = 'am_completed_lessons';
  const lastKey = 'am_last_lesson';
  function remember() {
    if (!lesson) return;
    const visits = loadMap(visitedKey);
    delete visits[id(lesson)];
    visits[id(lesson)] = true;
    save(visitedKey, JSON.stringify(visits));
    save(lastKey, id(lesson));
  }
  let completed, recentLessons, last;
  const done = item => Boolean(completed[id(item)]);
  function resume(course) {
    const recent = recentLessons.find(item => course.lessons.includes(item));
    if (!recent) return course.lessons[0];
    const index = course.lessons.indexOf(recent);
    return course.lessons.slice(index).find(l => !done(l)) || course.lessons.find(l => !done(l)) || recent;
  }

  function meter(el, course) {
    const count = course.lessons.filter(done).length;
    const bar = document.createElement('progress');
    bar.max = course.lessons.length;
    bar.value = count;
    bar.setAttribute('aria-label', t('done'));
    el.replaceChildren(t('done') + ' ' + count + '/' + bar.max, bar);
  }

  function indicate(a, item, number, current) {
    const mark = a.firstElementChild;
    mark.textContent = done(item) ? '✓' : number;
    a.setAttribute('aria-label', [number, title(item), current && t('current'), done(item) && t('done')].filter(Boolean).join(' · '));
    a.classList.toggle('finished', done(item));
    if (current) a.setAttribute('aria-current', 'page');
  }

  function courseAction(a, course) {
    a.href = prefix + resume(course).file;
    const started = recentLessons.some(l => course.lessons.includes(l));
    a.firstElementChild.textContent = t(started ? 'resume' : 'start');
    return started;
  }

  function showCourse(course) {
    $('#course-title').textContent = title(course);
    dialog.querySelector('p').textContent = desc(course);
    courseAction(dialog.querySelector('a.btn'), course);
    const current = recentLessons.find(l => course.lessons.includes(l));
    dialog.querySelector('ol').replaceChildren(...course.lessons.map((item, i) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = prefix + item.file;
      a.className = 'lesson-item';
      const num = document.createElement('span');
      num.className = 'num';
      a.append(num, title(item));
      indicate(a, item, i + 1, item === current);
      li.append(a);
      return li;
    }));
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  function refresh() {
    completed = loadMap(completedKey);
    const visits = loadMap(visitedKey);
    recentLessons = Object.keys(visits).reverse().filter(key => visits[key])
      .map(key => lessons.find(l => id(l) === key)).filter(Boolean);
    last = lessons.find(l => id(l) === read(lastKey)) || recentLessons[0];
    if (lesson) {
      const course = courseFor(lesson);
      each('.meter', el => meter(el, course));
      each('.lesson-item', (a, i) => indicate(a, course.lessons[i], i+1, course.lessons[i] === lesson));
      complete.setAttribute('aria-pressed', done(lesson));
      complete.lastElementChild.textContent = t(done(lesson) ? 'done' : 'mark');
      complete.title = t(done(lesson) ? 'undo' : 'mark');
      complete.setAttribute('aria-label', done(lesson) ? t('done') + ' · ' + t('undo') : t('mark'));
    } else {
      each('.section-card', card => {
        const course = academyCourses[card.dataset.course];
        const started = courseAction(card.querySelector('a'), course);
        const el = card.querySelector('.meter');
        el.hidden = !started;
        if (started) meter(el, course);
      });
      const course = last ? courseFor(last) : academyCourses.basic;
      courseAction($('.feature a'), course);
      $('.feature h2').textContent = last ? title(course) : t('new');
      $('.feature p').textContent = last ? title(resume(course)) : t('first');
      $('.feature .meter').hidden = !last;
      if (last) meter($('.feature .meter'), course);
    }
  }

  function setComplete(value) {
    const changes = loadMap(completedKey);
    if (value) changes[id(lesson)] = true;
    else delete changes[id(lesson)];
    save(completedKey, JSON.stringify(changes));
    refresh();
  }

  function track(event, params) { window.gtag?.('event', event, params); }
  window.__amSafeTrack = track;
  function applyTheme() {
    const dark = theme() === 'dark';
    document.documentElement.dataset.theme = theme();
    toggle.setAttribute('aria-pressed', dark);
    toggle.title = t(dark ? 'light' : 'dark');
    toggle.setAttribute('aria-label', toggle.title);
    window.gtag?.('set', 'user_properties', {preferred_theme: theme()});
  }

  function translate() {
    document.documentElement.lang = lang;
    langSelect.value = lang;
    each('[data-i18n]', el => el.textContent = t(el.dataset.i18n));
    each('[data-label]', el => el.setAttribute('aria-label', t(el.dataset.label)));
    if (lesson) {
      const frame = $('.video iframe');
      if (frame) frame.title = title(lesson);
    }
    else {
      input.placeholder = t('shortSearch');
      search();
      if (document.activeElement !== input) $('#results').hidden = true;
    }
    document.title = (lesson ? title(lesson) : t('tutorials')) + ' | Appmaker Academy';
    each('meta[property="og:title"],meta[name="twitter:title"]', el => el.content = document.title);
    each('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]',
      el => el.content = lesson ? desc(lesson) : t('intro'));
    window.gtag?.('set', 'user_properties', {preferred_language: lang});
    applyTheme();
    refresh();
  }

  const keywords = {
    basic10: 'publish publishing approval release live',
    afterlaunch3: 'push notifications alerts messages',
    advanced2: 'pdf document upload',
    advanced8: 'endpoint methods input variables output payload dropdown external APIs',
    basic11: 'edit account settings profile facebook',
    telegram1: 'subscription membership signup.lk paid channel',
    advanced4: 'forms surveys',
    afterlaunch1: 'performance analytics statistics reports',
    ecommerce1: 'shop ecommerce online store',
    other8: 'payment gateway genie cards',
    versaai1: 'artificial intelligence chatbot'
  };
  const normal = str => str.normalize('NFC').toLowerCase().replace(/[-–—]/g, ' ');
  const index = lesson ? [] : lessons.map(item => {
    const course = courseFor(item);
    const text = Object.values(i18n).map(d =>
      [d[item.key+'.title'], d[course.key+'.title'], d[item.key+'.desc']].join(' ')).join(' ');
    return {item, course, text: normal(text + ' ' + (keywords[item.key] || ''))};
  });

  function search() {
    const query = normal(input.value.trim());
    const results = $('#results');
    const words = query.split(/\s+/);
    const shortcut = [...document.querySelectorAll('.popular button')].find(btn => normal(btn.textContent) === query);
    const matches = query ? index.filter(row => row.item.key === shortcut?.dataset.match || words.every(w => row.text.includes(w))) : [];
    results.replaceChildren(...matches.map(({item, course}) => {
      const a = document.createElement('a');
      a.href = prefix + item.file;
      const parent = document.createElement('small');
      parent.textContent = title(course);
      const heading = document.createElement('b');
      heading.textContent = title(item);
      a.append(parent, heading, desc(item));
      return a;
    }));
    if (!matches.length) results.textContent = t('empty');
    results.hidden = !query;
    $('.search button').hidden = !input.value;
    $('.search [role=status]').textContent = !query ? '' : matches.length ? t('lessons') + ' ' + matches.length : t('empty');
    results.scrollTop = 0;
  }

  function initHub() {
    each('.section-card', card => card.querySelector('button').onclick = () => showCourse(academyCourses[card.dataset.course]));
    each('.popular button', btn => btn.onclick = () => {
      input.value = btn.textContent;
      input.focus();
      search();
    });
    const results = $('#results');
    input.oninput = input.onfocus = search;
    $('.search button').onclick = () => {
      input.value = '';
      input.focus();
      search();
    };
    const box = $('.search');
    const dismiss = e => { if (!box.contains(e.target)) results.hidden = true; };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    box.onkeydown = e => {
      if (e.key === 'Escape') {
        input.focus();
        results.hidden = true;
      }
      if (e.target === input && e.key === 'Enter' && !results.hidden) results.firstElementChild?.click();
      if (!['ArrowUp','ArrowDown'].includes(e.key)) return;
      e.preventDefault();
      if (results.hidden) search();
      const links = [...results.children];
      const pos = links.indexOf(e.target);
      if (e.key === 'ArrowDown') (links[pos+1] || input).focus();
      else (pos === 0 ? input : links[pos-1] || links.at(-1))?.focus();
    };
  }
  function initLazyVideo(){
    const ratios = document.querySelectorAll(".video .ratio");
    if (!ratios.length) return;

    const hidePlaceholder = placeholder => {
      if (!placeholder) return;
      placeholder.classList.add("hidden");
      placeholder.style.display = "none";
    };

    const loadIframe = (iframe, placeholder) => {
      if (!iframe) return;
      iframe.addEventListener("load", () => {
        iframe.classList.add("lazyloaded");
        hidePlaceholder(placeholder);
      }, { once: true });

      const dataSrc = iframe.getAttribute("data-src");
      if (dataSrc && iframe.getAttribute("src") !== dataSrc) {
        iframe.setAttribute("src", dataSrc);
      }
    };

    if (!("IntersectionObserver" in window)) {
      ratios.forEach(ratio => {
        const iframe = ratio.querySelector("iframe");
        const placeholder = ratio.querySelector(".placeholder");
        loadIframe(iframe, placeholder);
        hidePlaceholder(placeholder);
      });
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const ratio = entry.target;
        const iframe = ratio.querySelector("iframe");
        const placeholder = ratio.querySelector(".placeholder");
        loadIframe(iframe, placeholder);
        observer.unobserve(ratio);
      });
    }, { rootMargin: "120px 0px" });

    ratios.forEach(ratio => observer.observe(ratio));
  }

  function initLesson() {
    const sidebar = $('details');
    const desktop = matchMedia('(min-width: 960px)');
    sidebar.open = desktop.matches;
    desktop.onchange = () => sidebar.open = desktop.matches;
    complete.onclick = () => setComplete(!done(lesson));
    each('.actions a', a => a.onclick = () => track('lesson_navigation', {
      direction: a.textContent.trim(), destination: a.getAttribute('href'), current_lesson: document.title
    }));
    // Attach to the original iframe only after lazy loading. Playback still works
    // when the API script is unavailable, and manual completion remains available.
    const frame = $('.video iframe');
    if (!frame) return; // Facebook opens in a separate tab.
    frame.addEventListener('load', () => {
      if (!frame.src) return;
      window.onYouTubeIframeAPIReady = () => {
        new YT.Player(frame, {events: {
          onStateChange(event) {
            if (event.data === YT.PlayerState.ENDED) setComplete(true);
          }
        }});
      };
      if (window.YT?.Player) window.onYouTubeIframeAPIReady();
      else {
        const api = document.createElement('script');
        api.src = 'https://www.youtube.com/iframe_api';
        document.head.append(api);
      }
    });
    initLazyVideo();
  }

  $('#year').textContent = new Date().getFullYear();
  toggle.onclick = () => {
    save('am_tutorial_theme', theme() === 'dark' ? 'light' : 'dark');
    applyTheme();
    track('toggle_theme', {theme: theme()});
  };
  system.onchange = applyTheme;
  langSelect.onchange = () => {
    lang = langSelect.value;
    save('am_tutorial_lang', lang);
    translate();
    track('change_language', {language: lang});
  };
  each('[data-cta]', a => a.onclick = () => track('join_appmaker_click', {location: a.dataset.ctaLoc}));
  const up = $('[data-totop]');
  up.onclick = () => {
    window.scrollTo({top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    track('scroll_top', {});
  };
  addEventListener('scroll', () => up.classList.toggle('show', scrollY > 500), {passive:true});
  if (lesson) initLesson();
  else initHub();
  remember();
  translate();
  addEventListener('pageshow', event => {
    if (!event.persisted) return;
    remember();
    lang = read('am_tutorial_lang') || 'en';
    translate();
  });
  addEventListener('storage', refresh);
})();
