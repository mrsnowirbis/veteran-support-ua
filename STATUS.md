# DONE

- 2026-12-24: English CMS editing prepared on codex/cms-english-collections from main ec8e542. Five EN collections alongside the unchanged five Ukrainian collections, with Ukrainian UI, required original relation, stable hidden slug, draft default, shared original media and inherited publication/update dates. Existing English date fields remain optional for backward compatibility. No new site dependency, auth, CSP, DNS, CI policy or public content change. Local Decap 3.16.3 / loopback proxy: all 10 collections visible, all five EN edit forms open; local creation of event and recovery drafts, actual different filename/slug relation, editing a draft retaining the slug and link, validation of draft exclusion and synthetic published UK/EN pair (mutual routes and date) PASS. Fixtures moved outside tracked sources. Final build 61 pages, 40 tests, lint and TypeScript PASS; 163/165 dist files byte-identical to approved production, only admin.js and config.yml differ. docs/CMS.md includes Ukrainian editor instructions. Real Editor fork/PR review and production CMS check remain to be performed after approval. No test material or secrets published; no merge performed.
- 2026-12-24: December production reconciliation. Bilingual UK/EN site (30 English pages, 16 translated articles), legal pages and reviewed layout refinements already deployed. Primary xn--80aaco6a0as7a0f1cbd.org, secondary xn--80aaco6a0as7a0f1cbd.xn--j1amh redirects permanently preserving path/query, admin redirects temporarily to original Pages origin. Primary canonical is now default SITE_URL; noindex preserved. Local review build 61 pages; lint, TypeScript and 36 tests passed; all 165 generated files byte-identical to the deployed domain build. Source review branch based on faf19ef. No changes to CMS authorization or branch protection; English CMS editing, live OAuth and publishing require follow-up testing after merge. Privacy texts, contacts and charter still await organization approval/materials. Internal working notes and drafts remain in private local backup.

- 2026-10-15: PREPARED FOR REVIEW header Statut alignment on
  codex/header-statut-under-logo, from main b7082e7 (About restoration PR #47
  squash-merged and verified in production). Only Header.astro scoped CSS
  positions the existing HTML «Статут» link immediately below the original
  logo, centered on the image rather than the organization-name block.
  Reuses the existing 76/64/56px responsive image sizes without overriding
  image styles. Keeps a 44px link target, adds 2px text inset and reserves
  space for the mobile menu below the full organization name.
  Existing /statut href, full name, Logo markup, navigation/help links,
  mobile menu script and Footer are unchanged. No new image/dependency.
  PASS: build (31 routes), TypeScript, lint with strict Astro accessibility,
  all 14 existing tests and diff whitespace check. npm audit: the same nine
  existing findings (seven high, two moderate); dependency files unchanged.
  Browser: home and /pro-nas/ at 320/390/768/1024/1440/1920 (12 views).
  Image/link center difference 0px; no overlap, clipping or overflow.
  Original logo styles/dimensions, full-name dimensions/wrapping, navigation
  targets and Footer geometry/styles match baseline at every width.
  Eight keyboard menu open/Escape/focus-return checks PASS. Statut has
  visible 3px focus, passes hit testing and opens the existing /statut page.
  No console/CSP errors. Logo SHA256 matches both main and the original in
  Pictures: 0c25e5b067cf2a44fb4d3598ce186d768d60858fb1a84eb1452d8cfdd4d5911a.
  Build comparison: Header markup/links unchanged after Astro scope
  normalization; all 31 page bodies outside Header unchanged apart from
  the shared CSS filename. All images/scripts/admin/security resources and
  other styles byte-identical. Only src/components/Header.astro and STATUS.md
  change in Git. CMS, OAuth, CSP, Cloudflare and page content untouched.
  Evidence: work/header-statut/ (ignored). Separate review PR only;
  no merge or production publication authorized.

- 2026-10-13: PREPARED FOR REVIEW homepage «Останні події» on
  codex/home-latest-events, from current main 3b9331ab (PR #44 published;
  PR #42 unified events listing/navigation already present).
  Replaced future-only selection and empty placeholder with up to three
  visitor-visible events, sorted by event date descending at Astro build time.
  Reuses loadContent/visibleContent, contentPath, dateLabel and ContentCard;
  tiny pure latestEvents helper copies the array before sorting/limiting.
  No clock-based future/past split. Zero entries hides the entire section;
  one/two entries render only those cards. «Усі події →» points to /podii/.
  Existing local covers, exact titles/descriptions/dates and full-article links
  are reused; ordinary card fallback remains available when no cover exists.
  Existing responsive card-grid/compact cover styles retained; only this
  section clamps descriptions to four visible lines without changing content.
  Current order: День разом… (2026-10-03), Ноетичний вибір… (2026-07-17),
  Голос ветеранів… (2026-06-26). Fourth event remains in /podii/.
  PASS: build (31 pages), lint, TypeScript, all 14 tests (12 existing + 2 new
  selection tests covering date order, future/past, 0/1/2/3+, no invented
  entries/duplicates and input immutability). No demo/content files added.
  Local 1600/1024/390/320: correct selection, existing covers load, all three
  article links and /podii/ return HTTP 200, responsive three/one-column layout,
  keyboard/visible focus, console/CSP and overflow checks PASS.
  Event text/link contrast: 15 elements checked, minimum 7.42:1.
  Homepage outside this section, Header/Footer and frame DOM/styles unchanged;
  all other built HTML/static assets are byte-identical. Only homepage HTML
  and its scoped CSS bundle differ. No CMS/schema/OAuth/security/dependency changes.
  Screenshots/baseline comparison/results: outputs/home-latest-events/ (ignored).
  Separate review PR only; no merge or production publication authorized.

- 2026-10-13: PREPARED FOR REVIEW article «Перша допомога під час бою» on
  codex/persha-dopomoha-pid-chas-boiu, from current main e9a4d924 (PR #43 published).
  Route: /vidnovlennia/persha-dopomoha-pid-chas-boiu/; existing category
  «Психологічні рекомендації». The supplied TXT is preserved in full:
  title/subtitle moved to title/description, bare source URL made clickable.
  All five steps, eye/hearing/response contact, medical cautions, prohibition
  on forced traumatic retelling, source and editorial note are retained.
  Existing recovery video field embeds AmAeAYCxSMk via YouTubeVideo;
  owner explicitly approved its standard YouTube thumbnail. No new image files.
  Existing CSP already permits this player; no component/schema/CMS/security changes.
  PASS: Astro build (31 pages), lint, TypeScript, all 12 existing tests.
  Local 1600/390/320: full text and order, category/card/thumbnail/link,
  responsive iframe, keyboard focus/skip link, console/CSP and overflow checks PASS.
  Text/link contrast: 75 elements checked, minimum 7.42:1; standard design retained.
  YouTube oEmbed HTTP 200 confirms the supplied video/channel; actual embedded
  playback verified on desktop with progressing playback time and no media error.
  Build comparison: new article, recovery listing and sitemap only; homepage,
  other pages, admin and existing static assets remain byte-identical.
  Screenshots/source comparison/verification: outputs/first-aid-article/ (ignored).
  Only the new Markdown and STATUS.md are in scope. Review PR only;
  no merge or production publication authorized.

- 2026-10-12: PREPARED FOR REVIEW approved watercolor-frame variant B on
  codex/watercolor-frame-variant-b, from current main 21646402 (published PR #42).
  Reused the saved/owner-approved visibility prototype, without redesign.
  Only src/styles/watercolor-frame.css: washes .50 -> .62, lower corners
  .70 -> .86, header washes on 769-1439 .25 -> .31. Split that final selector
  group so the frame container retains .25; no compounded extra amplification.
  Existing WebP files (68,148 / 63,854 bytes) unchanged and byte-identical
  to production. Masks, colors, dimensions/position, fading, pointer-events,
  z-index and mobile behavior preserved. Both widths stay 8px on 1280/1024.
  Unapproved Navigation/Footer spacing variants are excluded; all typography,
  intervals, layout, content, navigation and hero illustrations unchanged.
  PASS: build (30 pages), lint, TypeScript, all 12 tests and diff check.
  Compared fresh production before with the integrated local build after:
  home/personal-data/vidnovlennia x 1600/1280/1024/390/320 (30 views).
  Exact DOM, text/interactive geometry, font/color/spacing/footer properties,
  hero sources/styles and all decor properties except approved opacity match.
  No overflow or JavaScript/CSP errors; keyboard/focus/Escape and hit-test PASS.
  Decorative layers do not intercept controls. Mobile frame stays hidden,
  with zero image requests. Admin unchanged after CRLF/LF normalization.
  Before/after images, measurements and report: outputs/watercolor-frame-variant-b/
  (ignored). Only this CSS and STATUS.md are in the review PR; no merge or
  production publication performed. Await approval.

- 2026-10-12: PREPARED FOR REVIEW education cover and events/navigation fixes
  on codex/education-cover-events-navigation, from current main f7b5aa8e
  (PR #41 already published). The education listing did not pass an image
  to ContentCard. This article's cover is in Markdown, not frontmatter:
  education has no image field. Reuse the first validated local Markdown
  image via the existing HTML parser; no CMS/schema or article changes.
  Existing /uploads/education/osvita-round-table.webp is reused unchanged
  (59,860 bytes), without new or duplicated resources or cover styles.
  /podii/ now has one Події section; the empty Майбутні події block is
  removed. Both former groups feed the same list so publications are not
  lost. All four public events retain their order, text, dates, photos,
  descriptions and links. Header adds Події -> /podii/ between Історії and
  Кінотерапія; trailing-slash normalization preserves active-link semantics.
  Existing responsive styles, menu behavior and page design are unchanged.
  PASS: build (30 pages), lint, TypeScript, all 12 existing tests, diff check.
  Local Edge/Chromium: /osvita/, /podii/, /istorii/, /vidnovlennia/ and
  /kinoterapiia/ at 1600/390/320 (15 views); covers load, no horizontal
  overflow, console/CSP or site resource errors. Mobile menu opens/closes,
  Escape returns focus, and Події is reachable/activatable by keyboard
  with visible focus and no overlapping links. Text contrast checked.
  All 13 local page/anchor targets PASS. Build comparison confirms only
  /osvita/ and /podii/ change outside Header; other content/Footer/admin
  and static resources remain identical. No published article, CMS/OAuth,
  CSP/Cloudflare, dependency, collection or hero artwork changes.
  Before/after screenshots and verification: outputs/education-events-navigation/
  (ignored). Review PR only; no merge or production publication performed.

- 2026-10-12: PREPARED FOR REVIEW three thematic articles on
  codex/round-table-thematic-articles, based on current main 99fafba1.
  PR #40 is confirmed merged/published; no duplicate event or existing
  Petruk/Ryzhko stories. Supplied transcript is the primary source; draft
  texts and editorial review prepared before repository content files.
  New routes: /istorii/devid-i-husman-kolumbiitsi-na-zakhysti-ukrainy/,
  /vidnovlennia/noetychnyi-vybir-sens-pid-chas-viiny/,
  /osvita/osvita-pislia-poranennia-mozhlyvosti-veteraniv/.
  Source ranges: 23:05–33:15; 35:02–41:25; 41:25–45:25 + 48:10–55:15.
  Gusman's three wars include Ukraine. No invented quotations, biography,
  earlier conflicts, injury circumstances or rehabilitation outcomes.
  Frankl/noetic terms normalized and basic concepts cross-checked with
  the Viktor Frankl Institute; no treatment guarantee. Education framed
  explicitly as July 2026 discussion, not current enrollment/program offer.
  Ambiguous ASR details omitted or attributed cautiously; applications
  are not presented as completed education. Ruslan's existing story linked.
  All three link to full/timestamped video and main event; event gains an
  append-only Читайте також section, retaining its player and old links.
  Three genuine 1280x720 video covers, rights for this recording previously
  confirmed by owner: 25:45 (49,442-byte WebP), 37:12 (59,474), 42:38 (59,860).
  PNG originals 991,054 / 1,103,708 / 1,079,635 bytes; EXIF/XMP/ICC/GPS removed.
  Education cover uses native Markdown, without adding a collection field.
  Minimal education-card metadata adjustment: non-demo editorial entries
  with no provider/application URL/deadline display publication date;
  original program/demo deadline labels and all styles remain unchanged.
  PASS: build 30 pages, lint, TypeScript, all existing 12 tests, diff check.
  Edge/Chromium 1600/390/320 on all three articles: images, keyboard skip/
  focus, reciprocal event links, Ruslan link, four video timestamp targets,
  primary-source link; no console/CSP errors or horizontal overflow.
  Existing stories are byte-identical; event text is preserved before
  appended links. Existing-page differences are only automatic home and
  three section listings plus the linked event; other HTML/admin unchanged.
  No CMS/schema, OAuth, CSP/Cloudflare, dependencies, navigation, hero
  artwork or design changes. Editorial report/assets/screenshots and
  verification: outputs/round-table-thematic/ (ignored). One review PR only;
  no merge or production publication authorized.

- 2026-10-12: PUBLISHED, PR #40, round-table event article on
  codex/noetychnyi-vybir-round-table, from freshly fetched main de87cdfd.
  Route: /podii/rosiisko-ukrainska-viina-noetychnyi-vybir/; event date
  2026-07-17. Supplied TXT is the sole editorial source: exact title,
  author paragraphs (except the owner's official-name correction below),
  emphasis, section order, participant names, source
  and all seven timestamp targets preserved. Title/date/opening paragraph
  moved verbatim into existing frontmatter/rendered metadata; editorial
  video placeholder replaced by the existing trusted YouTubeVideo at its
  original position, and both read-also notes became real story links.
  Existing Petruk and Ryzhko/Railian stories receive append-only links
  to the event and their 15:20/48:10 speeches; no duplicate stories.
  Owner explicitly approved a route-only CSP exception for
  https://www.youtube-nocookie.com and confirmed cover republication rights.
  Genuine video frame captured at 41:38 from kkHb6059XpE, without player UI
  or synthetic edits: 1280x720 PNG 1,047,976 bytes -> WebP 54,068 bytes,
  no EXIF/XMP/ICC/GPS. Caption describes only the visible table and flag.
  Existing publication template adds optional trusted content slot/player
  opt-in; default rendering and Markdown sanitization stay unchanged.
  No collection schema, CMS, OAuth, navigation, design, dependency or
  other security directive changes. HTTP CSP opt-in applies only to the
  new event route; other events, home and admin keep their original policy.
  Official organization name corrected at the owner's request to
  «Всеукраїнська асоціація психологів травмафокусованої практики».
  Video placement now locates the semantic #video-recording link through
  the existing sanitize-html parser dependency, independent of its label,
  attribute order, heading text or inline formatting. Removing the link
  falls back to the matching YouTube link, then the article end; no build
  exception. Mixed author paragraphs/images are preserved. SafeContent
  sanitization, the trusted player, fixed video ID and CSP remain unchanged.
  Added tests/event-video.test.mjs: edited labels/formatting/paragraphs,
  absent/repeated markers, and two actual isolated Astro builds after
  Decap-style edits or removal of placement/full-video links.
  PASS: build (27 pages), lint, TypeScript, all 12 tests, diff check;
  Edge/Chromium 1600/390/320, responsive 16:9 iframe, actual playback with
  correct video ID, all seven YouTube timestamps seeking to exact positions,
  local links/reciprocal story navigation, keyboard skip/focus, contrast
  7.42:1 ordinary text, no horizontal overflow or console/CSP errors.
  Source-to-Markdown comparison confirms only technical editorial changes
  plus the approved organization-name correction; HTML compared with the
  previous PR preview differs only by that name, keeping the same design
  and player position. Run tests: node --test tests/*.test.mjs
  workers/decap-oauth/worker.test.mjs. Existing story text is byte-preserved.
  Built HTML
  differs only for the two linked stories, automatic events index and new
  event article; all other existing public pages and admin are byte-identical.
  Evidence/screenshots: outputs/noetychnyi-vybir/README.md (ignored).
  Owner-approved squash merge: 99fafba12bebd2aec2362db35436d573d9fcc6c1.
  Production deployment cd85dcc5-7938-4e36-969c-a9ac6604133c SUCCESS;
  published article/player/timestamps/reciprocal links passed production checks.

- 2026-10-11: owner-approved shared watercolor frame on
  codex/watercolor-frame-experiment, created from freshly fetched main
  e38bc532 (all thirteen published page illustrations present).
  Approved design commit 8bddc3e is unchanged. Owner authorized protected
  publication; mandatory PR CI, merge, deployment and production checks
  must complete before this release can be reported as published.
  Shared DefaultLayout imports watercolor-frame.css and adds two empty,
  aria-hidden, pointer-inert edge rails. Header/Footer markup, all page
  files, text, reading widths, hero artwork, links, forms and security
  remain unchanged. Body follows the complete document height while
  retaining the short-page footer position. Natural blue/gold washes
  repeat along long-page margins; trees/flowers appear only at the bottom.
  Header background pseudo-elements sit below navigation and the skip
  link. No fixed background attachment, animations or site JavaScript.
  Clean decorative crops from supplied 1536x1024 mockup (2,081,513 bytes):
  left x=0..227 and right x=1386..1535 only. No text, controls, logo or page
  artwork included. Pale separator pixels removed; milk paper becomes
  transparent; inner edges and corner tops dissolve softly. Existing
  Sharp creates two shared WebP atlases: watercolor-frame-washes.webp,
  304x360, 68,148 bytes; watercolor-frame-corners.webp, 304x309,
  63,854 bytes. Total 132,002 bytes; EXIF/XMP/ICC/GPS absent. Original
  mockup is not shipped. Only two image requests on desktop; none at
  768px and below. At 1600px washes occupy 64px and corner art 136px;
  laptop margins are just 8px and subdued. Frame is deliberately narrower
  than the reference to preserve existing navigation/content widths.
  PASS: build, lint, TypeScript, all 9 existing unit tests, diff whitespace.
  Edge/Chromium before/after checks on home, personal-data, recovery and
  the 8,981px creative-workshop article at 1600/390/320 plus
  1024/1366/1440/1920: exact text, typography, hero resources, Header/Footer
  structure, links, block geometry and document heights; real keyboard
  skip/focus/navigation; no overlap, overflow, console/CSP/HTTP errors.
  Contrast minimum 5.95:1 for ordinary text and 3.29:1 for large text.
  Short 404 footer checks PASS at 1600/390/320. Mobile personal-data
  screenshots are byte-identical before/after. All 26 public HTML files
  differ only by the shared stylesheet reference and decorative rails;
  all 73 other build resources are byte-identical, including CMS files,
  headers, scripts and existing images. /admin/ boots the existing CMS,
  with no frame, shared public styles or decorative requests. Dependencies,
  OAuth and configuration untouched. Local comparison images, long-page
  start/end, mobile screenshots and full verification notes:
  outputs/watercolor-frame/README.md (ignored).

- 2026-10-11: owner-approved personal-data watercolor design on
  codex/personal-data-watercolor-experiment, created from freshly fetched
  main 861bee1. All twelve preceding artistic pages are published and
  unchanged; privacy post-release documentation remains on its own branch.
  Actual route /personal-data/; source src/pages/personal-data.astro.
  Existing title, introduction, metadata, eyebrow, Home link, legal-draft
  warning and all three sections retained verbatim. No legal claims, forms,
  analytics, cookies, data handlers, services or dependencies added.
  Supplied «Романтический закат над рекой и письма» illustration is used
  without generation or repainting. The published privacy page is the sole
  code example: HTML copy left/artwork right on desktop, copy above art on
  mobile, local CSS masks dissolving watercolor edges into milk paper.
  Desktop height follows existing copy without an artificial min-height;
  three title lines at 1600 produce a roughly 530px hero. Fonts, colors,
  navigation, reading-column dimensions, body spacing and section order
  retained. Mobile art is 234/192px at 390/320. Chest, lock, key, sealed
  letters and lantern remain visible; fine ornamentation shrinks on mobile.
  Existing Sharp quality 82/effort 6 converts supplied 1983x793 PNG
  (2,793,118 bytes) to personal-data-safe-letters.webp (1600x640,
  228,738 bytes) and personal-data-safe-letters-mobile.webp (780x468,
  133,990 bytes). Mobile crop x=660, y=0, 1323x793 retains the complete
  source height and all principal objects. Original PNG not copied into the
  site. EXIF/XMP/ICC, including EXIF GPS, absent. Exactly one suitable WebP
  loads. Empty alt, aria-hidden and pointer-events none preserve ARIA and
  keyboard targets. No extra components or JavaScript.
  PASS: build, lint, TypeScript and all nine existing unit tests. Before/after
  Edge/Chromium QA at 1600/390/320 verifies exact legal copy, draft warning,
  links, fonts, SEO, scripts, Header/Footer, ARIA and unchanged relative body
  geometry. Real keyboard focus and Enter Home-link navigation PASS, HTTP
  200. No forms, external requests, console/CSP errors, horizontal overflow
  or mobile text overlap. Contrast/overflow additionally PASS at 900/901/1024;
  minimum text contrast 7.36:1. Only personal-data/index.html changes in the
  build; all other 26 HTML files and all existing assets are byte-identical
  to main, including privacy/statute pages and CMS configuration/security
  headers. New route-local CSS: 1,229 bytes (424 gzip). Homepage, other
  sections, global styles, CMS/OAuth, Cloudflare, security and dependencies
  untouched. No unrelated audit or refactoring performed.
  Evidence and before/after screenshots: outputs/personal-data-art;
  ignored QA helpers: work/. Other browser engines untested. Owner approved
  289a3dc for publication. Exact source and image comparison confirms no
  changes to approved design, legal copy, draft warning or links. Fresh main
  remains 861bee1; clean branch, no conflicts or unrelated changes.
  Release build, lint, TypeScript and all nine unit tests repeat PASS;
  all other 26 HTML files and existing resources remain byte-identical.
  Production baseline saved at 1600/390/320 and for 26 other routes:
  outputs/personal-data-release. Publication requires mandatory PR CI success
  on the latest head and strict protected main. Admins enforcement and
  conversation resolution retained; required reviewer count zero.
  No protection bypass or force push.

- 2026-10-11: owner-approved privacy watercolor design on
  codex/privacy-watercolor-experiment, created from freshly fetched main
  2f0bc71. All eleven preceding artistic pages are published and unchanged;
  statute post-release documentation is preserved on its own branch.
  Actual route /privacy/; source src/pages/privacy.astro. Existing PageIntro
  title, eyebrow, Home link, legal-draft warning and three sections retained.
  Only owner-requested wording changes: «Перед production потрібна юридична
  перевірка» becomes «Перед публікацією потрібна юридична перевірка» in
  introduction and metadata; «Це placeholder» becomes «Це тимчасовий текст».
  All other copy and legal assertions remain verbatim. No legal facts, data
  collection claims, contacts, retention periods, services or forms added.
  Supplied «Сад приватності» illustration is used without generation or
  repainting: HTML copy left/artwork right on desktop, artwork below copy on
  mobile, local watercolor masks blending into milk paper. Desktop hero
  height follows existing copy, with no artificial min-height or spacer.
  Existing type, colors, navigation, reading-column dimensions and section
  order retained. Gate, garden, both lanterns and cat remain visible at
  390/320; secondary left landscape is cropped, cat/books become small.
  Existing Sharp quality 82/effort 6 converts supplied PNG (1983x793,
  2,953,266 bytes) to privacy-garden.webp (1600x640, 266,130 bytes) and
  privacy-garden-mobile.webp (780x498, 163,366 bytes). Mobile crop:
  x=740, y=0, 1243x793, retaining the full original height. Original PNG
  is not copied into the site. EXIF/XMP/ICC, including EXIF GPS, absent.
  Exactly one suitable WebP loads; empty alt, aria-hidden and pointer-events
  none preserve the screen-reader tree and keyboard targets. No added JS.
  PASS: build, lint, TypeScript and all nine existing unit tests. Before/after
  Edge/Chromium QA at 1600/390/320 verifies exact copy, links, fonts, SEO,
  scripts, Header/Footer, ARIA and unchanged relative body geometry. Real
  keyboard focus and Enter Home-link navigation PASS (HTTP 200). No forms,
  unexpected external requests, console/CSP errors, horizontal overflow or
  mobile text overlap. Contrast and overflow also PASS at 900/901/1024;
  minimum text contrast 7.36:1, desktop title 10.37:1, introduction 7.42:1.
  Only privacy/index.html changes in the build; all other 26 HTML files and
  all pre-existing assets remain byte-identical to main, explicitly including
  personal-data and statute pages. Added local CSS: 1,163 bytes (421 gzip).
  CMS/schema, OAuth, Cloudflare/security/CSP, dependencies, homepage and
  other sections untouched. npm audit retains nine existing findings (seven
  high, two moderate); no unrelated fixes or dependency updates. Evidence
  and before/after screenshots: outputs/privacy-art; QA helpers: work/.
  Other browser engines untested. Owner approved 1d2505f for publication
  with the two wording corrections. Exact source comparison confirms no
  changes to approved CSS/composition or any other source text; WebP files
  unchanged. Fresh main remains 2f0bc71; no conflicts or unrelated changes.
  Release build, lint, TypeScript and all nine unit tests repeat PASS.
  Local wording/visual/keyboard checks PASS at 1600/390/320; contrast and
  overflow checks also PASS at 900/901/1024. Production baseline saved for
  26 other routes and privacy before release: outputs/privacy-release.
  Publication requires PR CI success on the latest head and strict protected
  main; admins enforced, conversation resolution retained, required reviewer
  count zero. No protection bypass or force push.

- 2026-10-11: owner-approved statute watercolor design on
  codex/statut-watercolor-experiment, created from freshly fetched main
  3d22d56. All ten previously published artistic pages remain unchanged.
  Contacts post-release documentation stays preserved on its own branch.
  Actual route /statut/; source src/pages/statut.astro. The original page
  contains a heading, unavailable-official-document warning and About link,
  with no separate hero artwork. All copy, legal warning, TODO and link are
  retained. Supplied «Украинский пейзаж под древним дубом» is decorative only:
  existing HTML copy left/artwork right on desktop, artwork below copy on
  mobile. Route-local styles follow the published watercolor approach and
  blend the edges into milk paper; existing fonts and colors remain unchanged.
  No generated image, invented statute provisions, dates, details or document
  links. The illustrated book is not presented as an official document.
  Hero is 576px at 1600, capped at 640px. Mobile artwork is about 258/211px
  at 390/320. Oak, open book and trident remain visible; secondary far-right
  landscape is cropped and fine details shrink on mobile.
  Existing Sharp WebP quality 82/effort 6 converts the 2,952,661-byte 1983x793
  PNG to statut-oak-principles.webp (1600x640, 278,354 bytes) and
  statut-oak-principles-mobile.webp (780x515, 174,304 bytes). Mobile source
  crop: x=580, y=0, 1200x793, retaining the complete source height. Original
  is not copied into the site. EXIF/XMP/ICC metadata, including EXIF GPS,
  absent. Exactly one suitable WebP loads. Empty alt, aria-hidden and
  pointer-events none preserve the screen-reader tree and keyboard targets.
  PASS: build, lint, TypeScript, four site unit tests and five OAuth Worker
  tests. Before/after Edge/Chromium QA at 1600/390/320 verifies unchanged
  legal copy, notice, links, typography, SEO, scripts, Header/Footer and ARIA.
  Real keyboard focus and Enter About-link navigation pass at all three
  widths (HTTP 200, correct destination/title). No forms, external requests,
  console/CSP errors, horizontal overflow or mobile text overlap. Additional
  900/901/1024 checks pass. Minimum copy contrast 7.36:1 (notice), heading
  10.63:1, About link 8.64:1. Only statute index HTML changes; all other 26
  HTML files and all existing assets are byte-identical to main, including
  privacy and personal-data pages. New local CSS: 1,194 bytes (447 gzip).
  No other page, CMS/schema, OAuth, CI/Cloudflare, CSP, dependency or
  architecture changes; no new JS/services/components. npm audit retains
  nine existing findings (seven high, two moderate), without unrelated fixes.
  Evidence/screenshots: ignored outputs/statut-art; QA helpers: work/. Other
  browser engines are untested. Owner approved local commit 222de1d for
  publication. Fresh main remains 3d22d56; branch is clean and conflict-free.
  Release build, lint, TypeScript and all nine unit tests repeat PASS; only
  statute HTML changes, with 26 other HTML files and all existing assets
  byte-identical to main. Production baseline and keyboard/notice checks
  saved at 1600/390/320 before publication: outputs/statut-release.
  Publication must pass mandatory PR CI on the latest head and existing
  strict main protection, with admins enforced and conversations resolved.
  Required reviewer count is zero; no protection bypass or force push.

- 2026-10-11: owner-approved contacts watercolor design on
  codex/contacts-watercolor-experiment, created from freshly fetched main
  bc3b518. All nine preceding artistic pages are published and unchanged.
  Previous get-help post-release documentation is preserved on its own branch.
  Actual route /kontakty/; source src/pages/kontakty.astro. Existing title,
  description, three contact-placeholder sections, preliminary-content notice
  and links retained. Supplied «Связь, которая объединяет» illustration follows
  the published local hero approach: HTML copy left/artwork right on desktop,
  copy above artwork on mobile, watercolor edges blending into milk paper.
  No generation, replacement image, added contact details, names or forms.
  Hero is 576px at 1600, capped at 640px; mobile artwork is about 221/181px
  at 390/320. Telegraph, letter, illuminated house and bridge remain visible,
  along with the people on the bridge. Fine details become smaller on mobile.
  Existing Sharp WebP quality 82/effort 6 converts the 2,672,854-byte 1983x793
  PNG to contacts-connection-together.webp (1600x640, 212,848 bytes) and
  contacts-connection-together-mobile.webp (780x441, 116,912 bytes). Mobile
  source crop: x=580, y=0, 1403x793; only the mostly empty left area is removed.
  Original is not copied into the site. EXIF/XMP/ICC metadata, including EXIF
  GPS, absent. Exactly one suitable WebP loads. Empty alt, aria-hidden and
  pointer-events none preserve the screen-reader tree and keyboard targets.
  PASS: build, lint, TypeScript, four site unit tests and five OAuth Worker
  tests. Before/after Edge/Chromium QA at 1600/390/320 verifies preserved
  text, headings, typography, SEO, scripts, Header/Footer, links, content
  geometry and ARIA. No forms are present. Actual keyboard focus and Enter
  navigation via the existing home link pass at all three widths (HTTP 200).
  No console/CSP errors, external requests on contacts, horizontal overflow
  or mobile text overlap. Additional 900/901/1024 checks pass; minimum hero
  copy contrast 7.42:1. Only contacts index HTML changes in the build; all
  other 26 HTML files and all existing assets are byte-identical to main.
  New route-local CSS: 1,265 bytes (453 gzip). No other page, CMS/schema,
  OAuth, CI/Cloudflare, dependency, architecture or security-model changes;
  no new JS/services. npm audit retains nine existing findings (seven high,
  two moderate), without unrelated fixes. Screenshots/reports: ignored
  outputs/contacts-art; QA helpers: work/. Other browser engines are untested.
  Owner approved commit 2735a5b for publication after desktop/390/320 review.
  Release checks repeated against freshly fetched main bc3b518: build,
  lint, TypeScript and all nine existing unit tests pass. Scope remains only
  kontakty.astro, two approved WebP and STATUS.md; 26 other HTML files and
  all existing assets remain byte-identical. Production baseline saved for
  26 unrelated routes and contacts at 1600/390/320, preserving preliminary
  copy, notice, section order and links. Publication follows mandatory PR CI,
  strict up-to-date checks, admin-enforced main protection and resolved
  conversations, with zero required reviewer approvals, then automatic
  Cloudflare Pages deployment. Conflicts or failing CI require stopping.

- 2026-10-11: owner-approved get-help watercolor design on
  codex/get-help-watercolor-experiment, created from freshly fetched main
  76fa251. All eight preceding artistic pages are published and unchanged.
  Previous help post-release documentation remains on its own branch.
  Actual route /otrymaty-dopomohu/; source src/pages/otrymaty-dopomohu.astro.
  Existing title, description, sections, notices, links and complete disabled
  application form retained. Supplied «Тёплая встреча на закате» illustration
  follows the published local hero approach: HTML copy left/artwork right on
  desktop, copy above artwork on mobile, watercolor edges blending into milk
  paper. No generation, alternative artwork, new symbols or edits to people.
  Hero is 576px at 1600, capped at 640px. Mobile artwork is 273/224px at
  390/320. Backpack person and all four welcoming volunteers remain visible
  together, along with the illuminated doorway, house and dog. Secondary
  left-hand landscape is cropped; fine details become smaller on mobile.
  Existing Sharp WebP quality 82/effort 6 converts the 2,810,186-byte 1983x793
  PNG to get-help-warm-welcome.webp (1600x640, 230,352 bytes) and
  get-help-warm-welcome-mobile.webp (780x546, 160,828 bytes). Mobile source
  crop: x=850, y=0, 1133x793, retaining the full source height. Original is
  not copied into the site. EXIF/XMP/ICC metadata, including EXIF GPS, absent.
  Exactly one appropriate WebP loads. Empty alt, aria-hidden and
  pointer-events none preserve the screen-reader tree and keyboard targets.
  PASS: build, lint, TypeScript, four site unit tests and five OAuth Worker
  tests. Before/after Edge/Chromium QA at 1600/390/320 verifies unchanged
  text, semantic content, typography, SEO, scripts, Header/Footer, links,
  content geometry, ARIA and form markup. All eight form controls remain
  disabled and cannot receive focus. Form has no action/method attributes;
  no submission requests occur. Disabled-form warning and unavailable
  submit button remain unchanged. No backend, registration or data handling
  is added. Actual Tab focus and Enter navigation to both existing policy
  pages pass at all three widths (HTTP 200, correct destination/title).
  No console/CSP errors, external requests, horizontal overflow or mobile
  text overlap. Additional 900/901/1024 checks pass; minimum hero-copy
  contrast 7.42:1. Only get-help index HTML changes in the build; all other
  26 HTML files and all existing assets are byte-identical to main. New local
  CSS: 1,265 bytes (454 gzip). No other page, CMS/schema, OAuth, CI/Cloudflare,
  dependency, architecture or security-model changes; no new JS/services.
  npm audit retains nine existing findings (seven high, two moderate),
  without unrelated fixes. Screenshots/reports: ignored outputs/get-help-art;
  QA helpers: work/. Other browser engines are untested. Owner approved
  commit 735f6bb for publication after desktop/390/320 visual review.
  Release checks repeated against freshly fetched main 76fa251: build,
  lint, TypeScript and all nine existing unit tests pass. Scope remains
  only otrymaty-dopomohu.astro, two approved WebP and STATUS.md; 26 other
  HTML files and all existing assets remain byte-identical. Production
  baseline saved for 26 unrelated routes and get-help at 1600/390/320,
  including unchanged notices, legal links and all eight disabled controls.
  Publication follows mandatory PR CI, strict up-to-date checks,
  admin-enforced main protection and resolved conversations, with zero
  required reviewer approvals, then automatic Cloudflare Pages deployment.

- 2026-10-11: owner-approved help watercolor design on
  codex/help-watercolor-experiment, created from freshly fetched main 7a87bb5.
  All seven previous artistic designs are published and remain unchanged.
  Volunteer post-release local documentation stays preserved on its own branch.
  Actual route /pidtrymaty/; source src/pages/pidtrymaty.astro. Existing title,
  description, four sections, preliminary-content notice and contact button
  retained. Supplied «Кожен внесок має значення» illustration is a decorative
  picture following the published volunteer/About approach: HTML copy left,
  artwork right on desktop; copy above artwork on mobile. Route-local CSS
  blends watercolor edges into milk paper. No generation or alternative art.
  Hero is 576px at 1600, capped at 640px. Mobile artwork is about 221/181px
  at 390/320; the full heart and all five hands remain recognizable. Small
  mosaic details shrink on mobile, without losing the composition's meaning.
  Existing Sharp WebP quality 82/effort 6 converts the 2,511,870-byte 1983x793
  PNG to help-contribution-heart.webp (1600x640, 173,890 bytes) and
  help-contribution-heart-mobile.webp (780x441, 97,000 bytes). Mobile crop
  starts at x=580 and preserves source height. Original is not copied into
  the site; EXIF/XMP/ICC metadata, including EXIF GPS, absent. Exactly one
  appropriate WebP loads. Empty alt, aria-hidden and pointer-events none
  preserve the screen-reader tree and keyboard navigation.
  PASS: build, lint, TypeScript, four site unit tests and five OAuth Worker
  tests. Before/after Edge/Chromium QA at 1600/390/320 verifies unchanged
  text, semantic content, typography, SEO, scripts, Header/Footer, links,
  reading-content geometry and ARIA. Actual Tab focus and Enter contact
  navigation pass at all three widths (HTTP 200, correct destination/title).
  No console/CSP errors, external requests, horizontal overflow or mobile
  text overlap. Additional 900/901/1024 checks pass; minimum hero-copy
  contrast 7.42:1. Only help index HTML changes in the build; all other 26
  HTML files and all existing assets are byte-identical to main. New local
  CSS: 1,217 bytes (451 gzip). No new donation details, QR/payment mechanisms
  or forms. No other page, CMS/schema, OAuth, CI/Cloudflare, dependency or
  architecture changes; no new JS/services. npm audit retains nine existing
  findings (seven high, two moderate), without unrelated fixes.
  Screenshots/reports: ignored outputs/help-art; QA helpers: work/. Other
  browser engines are untested. Owner approved commit 14096f2 for publication
  after desktop/390/320 visual review. Release checks repeated against freshly
  fetched main 7a87bb5: build, lint, TypeScript and all nine existing unit
  tests pass. Diff remains only pidtrymaty.astro, two approved WebP and
  STATUS.md; 26 other HTML files and all existing assets remain byte-identical.
  Production baseline records 26 unrelated routes and the help page at
  1600/390/320, including text, preliminary-content notice, block order,
  typography, links, ARIA and reading-content geometry. No forms are added.
  Publication follows mandatory PR CI, strict up-to-date status checks,
  admin-enforced main protection and resolved conversations, with zero
  required reviewer approvals, then automatic Cloudflare Pages deployment.

- 2026-10-11: owner-approved volunteer watercolor design on
  codex/volunteer-watercolor-experiment, created from freshly fetched main
  8aec9dd. All six published artistic pages are present and remain unchanged.
  Previous events post-release documentation is preserved on its own branch.
  Actual route /volonterstvo/; source src/pages/volonterstvo.astro. Existing
  title, description, notice, participation text and contact link retained.
  Supplied «Міст, який будуємо разом» illustration is a decorative picture
  following the existing About page approach: HTML copy left/artwork right
  on desktop, copy above artwork on mobile. Route-local CSS dissolves the
  watercolor edges into the existing milk background. No image generation,
  replacement people or CSS imitation. Desktop title wraps into two lines.
  Hero is 576px at 1600, capped at 640px; mobile artwork is about 221/181px
  at 390/320. Bridge, all five illustrated volunteers and both river banks
  remain visible; fine details are smaller on mobile.
  Existing Sharp WebP quality 82/effort 6 converts the 2,806,787-byte 1983x793
  PNG to volunteer-bridge-together.webp (1600x640, 224,054 bytes) and
  volunteer-bridge-together-mobile.webp (780x441, 123,528 bytes). Mobile crop
  starts at x=580 and retains the complete source height. Original is not
  copied into the site. No EXIF/XMP/ICC metadata (including EXIF GPS) survives.
  Picture selects exactly one appropriate WebP. Empty alt, aria-hidden and
  pointer-events none preserve the screen-reader tree and keyboard targets.
  PASS: build, lint, TypeScript, all four site unit tests and all five existing
  OAuth Worker tests. Before/after Edge/Chromium QA at 1600/390/320 verifies
  preserved text, semantic content, typography, SEO, scripts, Header/Footer,
  links, reading-content geometry and ARIA. Actual Tab focus and Enter contact
  navigation pass at all three widths (HTTP 200, correct destination/title).
  No horizontal overflow, text overlap or console/CSP errors. Additional
  900/901/1024 contrast/overflow checks pass; minimum hero-copy contrast 7.42:1.
  Only volunteer index HTML changes in build; all other 26 HTML files and
  every existing asset are byte-identical to main. New local CSS is 1,277
  bytes (454 gzip). No homepage/other artistic page, CMS/schema, OAuth,
  CI/Cloudflare, dependency or architecture changes; no JS/services added.
  npm audit retains nine existing findings (seven high, two moderate), with
  no unrelated remediation. Screenshots and reports: ignored
  outputs/volunteer-art; QA helpers: work/. Other browser engines are untested.
  Publication authorised after owner visual approval of commit 0c9849c at
  desktop/390/320. Release checks repeated against freshly fetched main
  8aec9dd: build, lint, TypeScript and all nine existing unit tests pass.
  Diff remains only volonterstvo.astro, the two approved WebP and STATUS.md;
  all other 26 HTML files and existing assets remain byte-identical.
  Production baseline records 26 unrelated routes and the volunteer page at
  1600/390/320, including the preliminary-content notice, block order,
  typography, links, ARIA and reading-content geometry. No forms are added.
  Publication follows required PR CI, strict up-to-date status checks,
  admin-enforced main protection and resolved conversations, with zero
  required reviewer approvals, then automatic Cloudflare Pages deployment.

- 2026-10-11: owner-approved events watercolor design on
  codex/events-watercolor-experiment, created from freshly fetched main
  8f2a7c8. All five earlier artistic designs, including published education
  PR #30, are present in main and remain unchanged. Actual route /podii/ and
  source src/pages/podii/index.astro; existing title and description retained.
  Supplied «Разом створюємо майбутнє» mosaic illustration decorates the existing
  PageIntro through route-only CSS. Desktop HTML copy sits left of the group;
  mobile copy precedes the artwork. Local masks blend it into milk paper.
  Desktop hero is 576px at 1600, capped at 640px; mobile artwork bands are
  about 221/181px at 390/320. Mosaic and all five illustrated participants,
  including the wheelchair user within the group, remain visible; no people
  are redrawn or replaced. Shared components, fonts, colors, navigation,
  scripts, SEO and ARIA remain unchanged; no JS/dependencies/services added.
  Existing Sharp WebP quality 82/effort 6 converts the 2,734,330-byte 1983x793
  PNG to events-together-mosaic.webp (1600x640, 205,748 bytes) and
  events-together-mosaic-mobile.webp (780x441, 112,754 bytes). Mobile crop
  starts at x=580 and retains the source height. Source is not copied into
  the site; optimized assets have no EXIF/XMP/ICC metadata. Exactly one
  appropriate variant loads. Empty non-interactive CSS pseudo-element
  content leaves the accessibility tree intact.
  PASS: build, lint, TypeScript and all four existing unit tests; before/after
  Edge/Chromium QA at 1600/390/320 for content/markup/type/SEO/scripts/images/
  Header/Footer/ARIA, visible focus, no overflow or console/CSP errors.
  Additional 900/901/1024 checks pass; minimum hero-copy contrast 7.42:1
  across all six widths. All three real events retain names, dates/time,
  descriptions, photos, links, grouping, sorting, card dimensions and spacing.
  Keyboard activation opens all three existing event detail routes with HTTP
  200 and correct titles. Dates were not corrected or otherwise changed.
  Only events index HTML changes in the build; all other 26 HTML files and
  existing assets are byte-identical to main. New route-only CSS: 970 bytes
  (459 gzip). No content/events collection, schemas, CMS/OAuth, CI/Cloudflare,
  dependency or architecture changes. npm audit retains nine existing
  findings (seven high, two moderate), without unrelated remediation.
  Screenshots/report: ignored outputs/events-art; QA helpers: work/.
  Fine mosaic details are smaller on mobile, while the whole scene remains
  recognizable. Existing section/card spacing stays intact. Other browser
  engines have not been checked. Publication authorised by the owner after
  desktop/390/320 visual review of commit 52cd50a. Release checks repeated
  against freshly fetched main 8f2a7c8: build, lint, TypeScript and all four
  existing main-project unit tests pass. Existing OAuth Worker tests also
  pass without Worker changes. Diff remains only /podii/, the two approved
  WebP assets and STATUS.md; all other 26 HTML files and existing assets
  remain byte-identical. No approved design, event content/dates/photos/order,
  dependencies or architecture changes. Production baseline records 26
  unrelated routes and the three events at 1600/390/320, including photo hashes.
  Publication follows required PR CI, strict up-to-date status checks,
  admin-enforced main protection and resolved conversations, with zero
  required reviewer approvals, then automatic Cloudflare Pages deployment.

- 2026-10-11: owner-approved education watercolor design on
  codex/education-watercolor-experiment, created from freshly fetched main
  c4733a5. Published About, recovery, stories and cinema designs are already
  present in main and remain unchanged. Previous cinema post-release local
  documentation remains saved on its own branch, without cherry-picking.
  Actual route /osvita/ and file src/pages/osvita/index.astro. Existing
  «Профорієнтація та освіта» title, description, seven categories and links
  retained; the catalog currently has no cards, and no material was added.
  Owner-supplied «Нові горизонти» illustration decorates the existing PageIntro
  through route-only CSS following the published internal pages' approach.
  Desktop HTML copy sits left of the compass, book and city; mobile copy
  precedes the artwork. Local masks blend it into the existing milk background.
  Shared components, typography, navigation, content, scripts, SEO and ARIA
  remain unchanged; no dependencies, JS, animations or external services added.
  Existing Sharp WebP quality 82/effort 6 converts the 2,638,471-byte 1983x793
  PNG to education-new-horizons.webp (1600x640, 188,718 bytes) and
  education-new-horizons-mobile.webp (780x454, 105,416 bytes). Mobile crop
  starts at x=620 and retains the source height. Compass, open book, road and
  city remain recognizable at 390/320. Artwork band heights are 227/186px;
  source is not copied into the site, optimized assets have no EXIF/XMP/ICC,
  and only the appropriate WebP loads. Empty non-interactive pseudo-element
  content leaves the accessibility tree intact.
  PASS: build, lint, TypeScript and all four existing unit tests; before/after
  Edge/Chromium QA at 1600/390/320 for content/markup/type/SEO/scripts/images/
  Header/Footer/ARIA, seven category targets and keyboard activation/focus.
  No horizontal overflow or console/CSP errors. Additional 900/901/1024 checks
  pass; minimum measured hero-copy contrast 7.42:1 across all six widths.
  Only education index HTML changes in the build; all other 26 HTML files and
  every pre-existing asset are byte-identical to main. New page-only CSS:
  970 bytes (460 gzip). No CMS/education collection, content schema, OAuth,
  CI, Cloudflare configuration, dependencies or architecture changes.
  npm audit retains nine existing findings (seven high, two moderate), without
  unrelated remediation. Screenshots/report: ignored outputs/education-art;
  QA helpers: work/. Desktop hero is taller and its long title wraps to two
  lines; mobile omits unused left paper, retaining the principal scene.
  Other browser engines have not been checked. Publication authorised by
  the owner after desktop/390/320 visual review. Release checks repeated
  against freshly fetched main c4733a5: build, lint, TypeScript and all four
  existing unit tests pass. Diff remains only /osvita/, two approved WebP
  assets and STATUS.md; all other 26 HTML files and existing assets remain
  byte-identical. No approved design, content, category sizes/spacing,
  dependency or architecture changes. Production baseline includes 26
  unrelated routes and education category geometry at 1600/390/320.
  Publication follows required PR CI, strict up-to-date status checks,
  admin-enforced main protection and resolved conversations, with zero
  required reviewer approvals, then automatic Cloudflare Pages deployment.

- 2026-10-10: owner-approved cinema watercolor design on
  codex/films-watercolor-experiment, created from freshly fetched main b447055.
  Published About (PR #26/a5abf31), recovery (PR #27/d038749) and stories
  (PR #28/b447055) changes are present in main and remain unchanged.
  Actual route /kinoterapiia/ and file src/pages/kinoterapiia/index.astro;
  existing title, description, film card, order, links and filter retained.
  Supplied filmstrip illustration decorates the existing PageIntro through
  route-only CSS. Desktop copy sits left of the reel and film frames; mobile
  copy precedes a wider crop preserving the reel and several frames at 390/320.
  Local masks blend the artwork into the milk background. Shared components,
  typography, navigation, HTML content, SEO, scripts and ARIA remain unchanged.
  Existing Sharp WebP quality 82/effort 6 converts the 2,696,800-byte 1983x793
  PNG to films-screen-stories.webp (1600x640, 210,514 bytes) and
  films-screen-stories-mobile.webp (780x429, 109,588 bytes). Mobile crop starts
  at x=540 and retains the complete source height. Source is not copied into
  the site; optimized assets contain no EXIF/XMP/ICC metadata. Only the selected
  variant loads. Empty CSS pseudo-element content excludes decoration from
  screen readers and pointer input; no dependency, JS or animation added.
  PASS: build, lint, TypeScript and all four existing unit tests; before/after
  Edge/Chromium QA at 1600/390/320 for content/markup/type/SEO/scripts/images/
  Header/Footer/ARIA, card links and keyboard focus. No listing console/CSP
  errors or horizontal overflow. Additional 900/901/1024 checks pass; minimum
  measured hero-copy contrast 7.42:1 at requested widths, 7.36:1 across all six.
  Only cinema index HTML changes in the build; all other 26 HTML files and
  existing assets are byte-identical to main. New page-only CSS: 966 bytes
  (459 gzip). No content, CMS/OAuth, CI/Cloudflare or architecture changes.
  All four Donbas Syndrome videos actually start inside the existing
  youtube-nocookie.com iframes: correct video ID, paused=false, readyState=4,
  no media error or advertisement, and time advances by more than two seconds.
  Detail HTML is byte-identical; before/after iframe attributes, watch links,
  CSP and viewport fit pass at 1600/390/320. Video IDs, URLs, player logic,
  film schema/content, CMS and security headers are untouched. Playback QA
  records unchanged iframe allow/allowfullscreen and Windows GPU warnings;
  the fourth video's YouTube script reports a blocked compute-pressure
  Permissions Policy feature. Playback succeeds; this is not a CSP failure.
  Full-duration playback and other browser engines have not been checked.
  npm audit retains nine existing findings (seven high, two moderate), without
  unrelated remediation. Screenshots and detailed report: ignored
  outputs/films-art; local QA helpers: work/. Desktop hero is taller than the
  previous plain introduction; mobile retains the primary reel/filmstrip scene.
  Publication authorised by the owner after desktop/390/320 visual review.
  Release checks repeated on 2026-10-11 against freshly fetched main b447055:
  build, lint, TypeScript and all four existing unit tests pass. Diff remains
  only /kinoterapiia/, the two approved WebP images and STATUS.md; all other
  26 generated HTML files and existing assets remain byte-identical to main.
  Required PR CI uses strict, up-to-date checks; main protection applies to
  admins and requires resolved conversations, with zero required reviewer
  approvals. Publication follows these existing rules and automatic Pages
  deployment. No approved design, content, player or security header changes.

- 2026-10-10: owner-approved stories watercolor design on
  codex/stories-watercolor-experiment, created from current main d038749.
  Both approved About (PR #26/a5abf31) and recovery (PR #27/d038749)
  publications are present in main and remain unchanged.
  Actual route /istorii/ and file src/pages/istorii/index.astro; existing
  «Шлях відновлення» title, description, story cards, order and links retained.
  Supplied «У кожного своя історія» book illustration decorates PageIntro
  through route-only CSS following the published pages' composition.
  Desktop HTML copy sits left of the book; mobile copy precedes the artwork.
  Local masks blend the illustration into the existing milk background.
  Shared components, type, colors, navigation, scripts and SEO are unchanged.
  Existing Sharp WebP quality 82/effort 6 converts the 2,624,657-byte 1983x793
  PNG to stories-life-paths.webp (1600x640, 177,514 bytes) and the wider
  right-side crop stories-life-paths-mobile.webp (780x498, 117,440 bytes).
  The crop starts at x=740, retains the complete image height and preserves
  the open book and three diverging paths at both 390 and 320px.
  Originals are not copied into the site; optimized assets have no EXIF/XMP/ICC.
  Only the selected WebP loads. Empty, non-interactive CSS pseudo-element
  content leaves the accessibility tree intact; no JS/dependencies added.
  PASS: build, lint, TypeScript, four existing unit tests; before/after
  Edge/Chromium QA at 1600/390/320 for content/markup/card links/type/SEO/scripts/
  images/Header/Footer/ARIA, keyboard focus, no overflow or console/CSP errors.
  Additional 900/901/1024 checks pass; minimum measured hero-copy contrast 7.29:1.
  Only stories index HTML changes in the build; all other 26 HTML files and
  existing assets are byte-identical to main. New page-only CSS: 920 bytes
  (441 gzip). No content, CMS/OAuth, CI/Cloudflare or architecture changes.
  npm audit retains nine existing findings (seven high, two moderate),
  without unrelated remediation. Screenshots/report: ignored outputs/stories-art;
  QA helpers in work/. Publication authorised after desktop/390/320 review.
  Release checks repeated after synchronising with current main d038749:
  build, lint, TypeScript and four existing unit tests pass. Diff is limited
  to /istorii/, the two approved WebP images and STATUS.md; all other 26 HTML
  files and existing assets remain byte-identical. Publication follows
  required PR CI, existing main protection and automatic Pages deployment.
  No approved design, content, dependency or architecture changes.
  Other browser engines have not been checked.

- 2026-10-10: owner-approved recovery watercolor design on
  codex/recovery-watercolor-experiment, created from current main a5abf31.
  Actual route /vidnovlennia/ and file src/pages/vidnovlennia/index.astro.
  Owner-supplied «Шлях до світла» illustration decorates the existing PageIntro
  through route-only CSS. Shared ListingPage, all HTML content/categories/cards,
  typography, navigation, scripts, metadata and accessibility tree stay intact.
  Desktop copy sits left of the landscape; mobile artwork follows the copy.
  Local masks blend it into milk paper; no new component, JS or dependency.
  Existing Sharp WebP quality 82/effort 6 converts the 2,774,669-byte 1983x793
  PNG to recovery-path-to-light.webp (1600x640, 196,368 bytes) and the right-side
  mobile crop (780x571, 148,616 bytes). No EXIF/XMP/ICC metadata; source not copied
  into the site. Only the selected variant loads. Empty CSS pseudo-element
  content excludes the decoration from screen readers and pointer input.
  Mobile crop retains the path and sunrise, verified at both 390 and 320px.
  PASS: build, lint, TypeScript, all four existing unit tests, before/after
  Edge/Chromium QA at 1600/390/320 for content/markup/type/SEO/scripts/images/
  Header/Footer/ARIA, category anchors/focus, no overflow or console/CSP errors.
  Additional 900/901/1024 checks pass; minimum measured hero-copy contrast 7.42:1.
  Only recovery index HTML changes in the build; all other 26 HTML files and
  existing assets remain byte-identical, including About/home/CMS/detail pages.
  New route-only CSS is 928 bytes (445 gzip). Existing YouTube thumbnail requests
  remain; no new external service/request. npm audit retains nine existing
  findings (seven high, two moderate), without dependency changes/remediation.
  Screenshots/reports stay ignored in outputs/recovery-art; local QA in work/.
  No Header/Footer, About, content, CMS/OAuth, CI/Cloudflare or architecture edits.
  Publication authorised by the owner after desktop/390/320 visual review.
  Release checks repeated after synchronising with current main a5abf31:
  build, lint, TypeScript and all four existing unit tests pass. Diff remains
  only this route, the two optimized WebP images and STATUS.md. All other 26
  generated HTML files and existing assets are byte-identical to main.
  Publication uses required PR CI, existing main protection and automatic
  Pages deployment. No design, content or dependency changes. Other browser
  engines have not been checked.

- 2026-10-10: owner-approved «Про нас» watercolor integration on
  codex/about-watercolor-experiment, continuing the CSS experiment afd4a13.
  pro-nas.astro replaces the pigment pseudo-elements/title stroke with the
  supplied «Корни и опора» artwork. Desktop retains the complete landscape on
  the right, with HTML copy on a milk surface at the left. Mobile places a
  right-side crop below the copy; tree, roots, sprout and sunrise remain visible.
  Local masks dissolve the artwork into the existing background. Reading
  content, headings, type, colors, navigation, Header/Footer, SEO and scripts
  are unchanged; no new dependencies, JS, animation or shared components.
  Existing Sharp resize/WebP pipeline converts the 2,588,703-byte 1983x793 PNG
  to about-roots-support.webp (1600x640, 170,868 bytes) and the mobile crop
  (780x571, 122,160 bytes), quality 82/effort 6. Originals are not copied into
  the site. Both optimized assets contain no EXIF/XMP/ICC metadata. Responsive
  picture loads exactly one variant; empty alt and aria-hidden on img exclude
  the decoration from the accessibility tree; pointer-events stay disabled.
  New page-only CSS: 1,112 bytes (436 gzip). All other 26 generated HTML files
  and every pre-existing shared asset are byte-identical to afd4a13's build.
  PASS: build, lint, TypeScript, four YouTube tests and before/after headless Edge
  visual QA at 1600/390/320: no overflow, preserved content/type/SEO/Header/Footer,
  loaded images, keyboard focus, no CSP/console errors or external requests.
  Additional 900/901 breakpoint checks pass; measured hero-copy contrast is
  at least 7.42:1 at all five widths. Screenshots/reports: ignored outputs/about-art.
  npm audit retains nine existing findings (seven high, two moderate), without
  dependency/lockfile changes. Verification used existing bundled Playwright
  and local Edge; other browser engines have not been checked. Hero is taller
  than the CSS-only experiment; mobile intentionally omits the left landscape.
  Publication authorised by the owner after desktop/390/320 visual review.
  Release checks repeated after synchronising with current main: build, lint,
  TypeScript and all four existing tests pass; diff remains only this page,
  the two optimized images and STATUS.md. Publication uses required PR CI,
  existing main protection and automatic Pages deployment. No design/content,
  dependency, CMS/OAuth or architecture changes; next-page artwork is deferred.

- 2026-10-08: owner-approved recovery material «Як працює творча майстерня»
  at /vidnovlennia/tvorcha-maisternia-ptashky/. Title shortened at the owner's request.
  Supplied title, summary and text retained without diagnoses, treatment effects,
  official therapy status, inferred qualifications, participant identities or
  unconfirmed institutions/session dates. Publication date is 2026-10-08;
  required author/source field identifies the workshop, not an inferred writer.
  New category «Творче відновлення» appended consistently to Astro enum, Decap
  select and listing/category anchors. Existing categories/order/content unchanged;
  no new schema fields or category mappings. Editor documentation updated.
  Cover: 1000007695. Inline order: personal chevron 1000003204, owner-supplied
  replacement process photograph 1000007692 (instead of absent 1000007700),
  1000007697, 1000007693, 1000007686, 1000007688. Exact requested alt descriptions;
  personal chevron caption follows its first introduction of Ірина. The chevron
  is PNG 697x906 with alpha, limited to 320px through an existing article-local
  source selector; no background added or global image styling changed.
  Six photos use existing Sharp rotate/resize/WebP pipeline, quality 82/effort 6,
  original dimensions/proportions retained. PNG is lossless and every RGBA pixel
  matches its source. All seven assets total 2,410,341 bytes: no EXIF/XMP/IPTC/ICC
  or GPS; WebP and PNG chunks verified. No face processing; originals stay ignored.
  Optional tulip photograph and absent MP4 not used; no new video architecture.
  Existing recovery CMS fields and shared custom-cover/YouTube/placeholder card
  logic reused; homepage limit stays three, with no layout/sorting/code changes.
  PASS: build, lint, TypeScript, four YouTube tests, 26-route browser regression
  (SEO/semantics/headings/local links/assets/anchors/320/390/1600/console/CSP),
  targeted detail/listing/homepage image loading/aspect ratio/alt/compact alpha
  chevron/caption/keyboard/focus/no overflow. Actual pinned Decap loads the entry
  and all editable alt fields; disposable fixture selects the new category and
  edit/save/build preserves date/slug/body/six inline images/caption/cover and
  absent video/audio. Fixture removed and loopback proxy stopped; QA artifacts
  stay in ignored work/outputs. npm audit retains nine previously documented
  findings (seven high, two moderate); dependencies and lockfile unchanged.
  No homepage/Header/Footer/other content, OAuth, CSP, CI, permissions, noindex
  or hosting changes. Release uses required PR CI, authorised merge and automatic
  Cloudflare Pages deployment, followed by live article/CMS/category/home checks.

- 2026-10-08: owner-approved homepage preview fix. Recovery and story feeds now
  pass their existing image/video fields to ContentCard; the shared youtubeThumbnail
  helper and failure fallback are reused. Custom cover has priority, then the
  first YouTube preview, then the original decorative artwork. No homepage iframe.
  Homepage-only compact media keeps all six preview areas at the original 130px,
  object-fit cover, unchanged card layout/radius and decorative alt model.
  Both outdated demo descriptions replaced with the owner's neutral Ukrainian text.
  Homepage enables the existing thumbnail script/meta CSP only when needed; exact
  root HTTP CSP permits i.ytimg.com images without adding player/frame permissions.
  Hero/Header/Footer, other sections, detail pages, article/media files, CMS schema,
  OAuth, permissions, CI, dependencies, noindex and domain remain unchanged.
  PASS: build, lint, TypeScript, four YouTube unit tests, existing 25-route browser
  regression suite (only the old homepage thumbnail expectations adjusted in memory),
  and homepage integration checks at 1600/390/320: all six exact covers/video IDs,
  uniform 130px media, no image-loading shift/overflow/iframe, links/focus, CSP/console,
  and shared fallback for network errors/small YouTube placeholders. Screenshots and
  targeted browser harness are ignored local artifacts. Required PR CI and automatic
  Pages deployment precede live homepage verification, as authorised by the owner.

- 2026-10-08: owner-approved event «Рушник рутенських псевдо: історія, створена
  власноруч» at /podii/rushnyk-rutenskykh-psevdo/. Supplied event date 2027-01-28
  is retained exactly and displayed as «28 січня 2027 року»; the existing listing
  places it under upcoming events. No invented time, location, identities, callsign
  list, historical dating or medical claims. Programme description is attributed
  to the project authors; ІнфоВАРТА attribution and the supplied Facebook link
  are in the editable body. Facebook facts are supplied by the owner.
  Five owner images matched by content: result/process collage as cover; general
  table scene, printing, shared work and fragment collage inline. Sharp WebP
  quality 88, 956,372 bytes combined, original proportions and embedded text/
  pixelation preserved; no EXIF/XMP/IPTC, original attachments retained locally.
  Only this event cover uses contain in the existing 192px listing image area
  to preserve the whole collage; other cards and global design remain unchanged.
  Existing events schema, cover/alt/body image editing and draft/demo reused.
  PASS: build/lint/TypeScript/parser, smoke/approved homepage and 25-route browser
  tests; desktop/320/390 cover, four inline images, Ukrainian date, headings,
  keyboard/focus/source, no broken local assets/links, overflow or CSP/JS errors.
  Real Decap events loads the entry and five images; fixture edit/upload/save/build
  retains the exact event date, alt, four inline images and source; draft/demo
  filtering and timed events unchanged. Fixtures removed and local proxy stopped.
  npm audit reports 9 existing vulnerabilities (7 high, 2 moderate); dependencies
  and lockfile unchanged. Remediation remains separate from content publication.
  No homepage/Header/Footer, other content, schema, CSP, OAuth, permissions, CI,
  Cloudflare architecture, noindex or domain changes. Publication follows required
  PR CI, owner merge and automatic Pages deployment, then live verification.

- 2026-10-07: owner-approved recovery material «Не стрес нами керує, а ми ним:
  практичні поради психолога Тетяни Марініної» at /vidnovlennia/ne-stres-namy-keruie/,
  category «Стабілізаційні вправи». ArmyInform original page checked: psychologist
  Tetiana Marinina, author Tetiana Holovatiuk, original date 12 August 2022.
  Publication date on this site is 7 October 2026, original date separately in body.
  Approved neutral text and four exercise summaries retained; no prevalence/diagnosis
  claims about PTSD, promises of treatment or additional physiological claims.
  Existing blockquote contains the approved information/discomfort disclaimer;
  ArmyInform attribution and original HTTPS link present, no copied source images.
  Existing recovery schema, YouTubeVideo/parser/thumbnail reused unchanged: exact
  bwiO8CDZyxU, nocookie/lazy/16:9/no autoplay/fullscreen, immediate player, HQ thumbnail,
  custom-cover priority and decorative fallback. Player uses existing detail layout.
  PASS: build/lint/TypeScript/parser, existing smoke/approved homepage/browser tests
  across 24 routes; 320/390/1600 card/player/source/disclaimer/headings/focus/no overflow.
  Real local Decap recovery loads entry; fixture edit/upload/save/build preserves
  category/date/URL and proves custom cover priority. Fixture/media removed, proxy stopped.
  npm audit reports 9 existing vulnerabilities (7 high, 2 moderate); dependencies and
  lockfile unchanged. Remediation is separate from this content-only publication.
  No homepage/design, other content, schema, CSP, OAuth, roles, CI, noindex/domain changes.
  Publication follows required PR CI, owner merge and automatic Pages deployment.

- 2026-10-07: owner-approved story «Коли глина повертає до життя: історії Руслана
  Рижка та Сергія Райляна» at /istorii/hlyna-ruslan-ryzhko-serhii-railian/.
  Supplied text/excerpt retained; source «ЕтноЧари» as text because no confirmed
  URL exists in prepared records. No guessed links, dates of injuries, identities
  of mentor, diagnoses or claims of treatment. Publication date is 7 October 2026.
  Four owner images matched by content: working-with-clay montage as custom cover;
  Ruslan portrait and pottery, Serhii pottery inline at the requested positions.
  Sharp WebP quality 88, original 1080x1280 proportions, 465,164 bytes combined,
  no EXIF/XMP/IPTC; embedded captions/text preserved and input originals retained.
  Existing stories schema/Decap cover/body/source fields unchanged. Only the new
  cover uses the existing contain pattern in listing CSS to keep face/hands/cup
  visible within the unchanged 192px card area; other covers remain unchanged.
  Homepage code/Hero/layout unchanged; its existing stories feed adds this entry.
  Existing decorative cover alt model retained, three meaningful inline alts.
  PASS: build/lint/TypeScript/parser; smoke/approved homepage/23-route browser
  checks; desktop/320/390 cover, inline proportions, headings/focus/no overflow;
  actual local Decap stories title/source/cover/three inline images load, fixture
  edit/upload/save/build retains slug/date/source/body and absent URL/video;
  draft/demo excluded. Fixtures removed and localhost proxy stopped.
  No other content, design, OAuth, roles, CI, CSP, noindex or domain changes.
  Publication follows required PR CI, owner merge and automatic Pages deployment.

- 2026-10-07: approved event «День разом: екскурсія до музею Пирогова та пікнік»
  at /podii/den-razom-muzei-pyrohova-piknik/, event date 2026-10-03 displayed as
  «3 жовтня 2026 року», with no invented time/location/identities/medical claims.
  Five unique owner photos received: wide wooden-building group cover plus four
  inline photos (gazebo preparation, forest guitar, picnic food, informal group).
  Cover identified by content, not filename order; full proportions retained.
  Sharp WebP quality 88, 1.28 MiB total, no EXIF/XMP/IPTC; input originals retained.
  Existing events/CMS fields reused except optional imageAlt needed for owner's
  exact accessible cover description. Older covers retain their decorative alt.
  All five assets replaceable through existing CMS cover/body image tools.
  Date-only labels use full Ukrainian year wording; timed events remain unchanged.
  PASS: build/lint/TypeScript/parser, smoke/approved homepage/22-route browser
  tests, 320/390/1600 images/crop/alt/proportions/keyboard/focus/no overflow;
  real Decap load/edit/upload/save fixture preserves date/alt/four inline images,
  absent optionals and draft/demo filtering. Fixtures removed, proxy stopped.
  No homepage/design, other content, OAuth/permissions/CI/CSP/noindex/domain changes.
  Publication uses required PR CI, owner merge and automatic Pages deployment.

- 2026-10-07: approved real event «Голос ветеранів має бути почутий: Андрій
  Петрук виступив на конференції» at /podii/holos-veteraniv-petruk-konferentsiia/.
  Event date is 26 June 2026, not publication date. Existing events schema/Decap
  fields reused; owner-supplied text/description preserved, no invented time,
  conference name, organisers, roles, identities or medical details.
  Actual attachment order differs from numbered descriptions: 1000007754 is the
  wide round-table cover; 1000007755 is the outside inline portrait; 1000007763 is
  the participants inline photo. Only these owner images optimized using Sharp
  WebP quality 88 (174,282/273,002/97,748 bytes), full proportions/no AI/EXIF.
  Originals remain in local attachments; only optimized assets under uploads/events.
  Inline placement/captions/meaningful alt use existing sanitized Markdown.
  Existing decorative cover model and 192px centered listing crop retained.
  Reciprocal Markdown links use verified existing Petruk story slug and new event
  route; both remain CMS-editable. Conference facts/photos attributed to volunteer
  community; Ukrinform linked explicitly as additional biographical context only.
  Minimal formatter convention: UTC midnight represents date-only, displays no
  invented Kyiv 03:00; explicit other timestamps retain time. Documented in CMS.md.
  PASS: build/lint/TypeScript/parser; existing smoke/approved homepage/21-route
  browser checks; 320/390/1600 photos/date/source/keyboard/bidirectional links/no
  overflow or console/CSP errors. Real Decap event loads cover/2 inline photos;
  fixture cover upload/title/description/save/build preserves date-only and links;
  timed fixture still shows 15:00 Kyiv, missing optionals work, draft/demo excluded.
  Fixtures/media removed and localhost proxy stopped. No schema, homepage/layout,
  other collections, OAuth, permissions, CI, CSP, noindex or domain changes.
  Publication follows required PR CI, owner merge and automatic Pages deployment.

- 2026-10-07: approved story «Поезія, написана в полоні: історія морпіха
  Андрія Петрука» at /istorii/poeziia-v-poloni-andrii-petruk/ uses existing stories
  fields and owner-supplied editorial text/excerpt. Source: Alla Miroshnychenko,
  Ukrinform, 25 August 2026; active original link at end. Publication date is separate.
  Only the two owner-provided photographs are published: book portrait as custom
  cover; group photo after fundraising paragraph, neutral caption/alt «Після
  повернення в Україну». Full proportions, Sharp WebP quality 88 (150,832/291,946
  bytes), no EXIF, AI changes, source-photo downloads or original JPEGs in Git.
  Asset-specific contain preserves face/book in existing 192px card frame; article
  cover follows existing decorative-alt model, inline photo has meaningful alt.
  Neutral content note reuses Markdown blockquote; no new warning system/schema.
  No unconfirmed identities/details or event placeholder/link. Future published
  conference event can be linked separately. No other content/schema/CMS/security/
  OAuth/permissions/CI/noindex/domain changes; homepage template/design untouched.
  Existing story feed naturally includes new public content.
  PASS: build/lint/TypeScript/parser, existing smoke/approved homepage visual and
  20-route browser checks, 320/390/1600 cover/inline/focus/source/headings/no overflow,
  no console/CSP errors; real Decap record loads both images/body/source and fixture
  edit/upload/save/build works. Fixtures/media removed; localhost proxy stopped.
  Publication proceeds through PR, required CI, owner merge and Cloudflare Pages.

- 2026-10-07: approved story «Від орендованого гаража до власного технологічного
  центру» at /istorii/vid-orendovanoho-harazha-do-tekhnolohichnoho-tsentru/ uses
  existing stories fields, exact owner-supplied text/quote/excerpt and Andrew Prit
  Facebook source link. No inferred business/service details or extra photos.
  User screenshot cropped deterministically to photograph only (575x660), excluding
  all Facebook/phone UI and mute overlay. Sharp WebP quality 88, 36,274 bytes;
  original screenshot not published, no AI/resize/EXIF retention. Existing custom
  image priority preserved. Only this listing cover gets object-position: 50% 0%;
  article keeps full portrait with contain. Decorative alt follows current model.
  No schema/CMS/security/header/OAuth/CI/domain/noindex changes; other content intact.
  Homepage template/design unchanged; existing story feed naturally includes it.
  PASS: build/lint/TypeScript/parser and existing smoke/approved visual/19-route
  browser checks; cover/source/quote/focus/CSP/console and 320/390/1600 reflow;
  Decap real-record fields/image load plus fixture edit/upload/save/build PASS.
  Fixtures/media removed, loopback proxy stopped. PR/CI/Admin/Pages publication follows.

- 2026-10-07: prepared approved Ukrainian Memoria 13 story at /istorii/memoria-13/.
  Owner-supplied editorial text, excerpt, UNITED24 Media source and QG7SG5FzmTw;
  source date 9 November 2025 is separate from site publication date 7 October 2026.
  Stories gain optional ordered videos/source/externalUrl; old records keep empty
  videos. Shared parser/YouTubeVideo/ContentCard/thumbnail failure fallback reused.
  CMS story image labelled «Обкладинка»; custom image -> first video -> decorative art.
  Trusted nocookie/lazy/fullscreen/16:9 player, no autoplay/API or Markdown iframe.
  Stories routes receive only existing exact YouTube player/image host exceptions;
  homepage/template/design, other content, OAuth/permissions/CI/noindex unchanged.
  Existing homepage story feed naturally includes the new published story.
  PASS: build/lint/TypeScript/parser; smoke/approved visual/18-route browser tests;
  real local Decap source/text/cover edit/save -> build/render; future multi-video,
  cover priority/no-video/draft/demo/failure fixtures; player/card 320/390/1600 reflow.
  Temporary fixtures/media removed, loopback proxy stopped. Production playback
  verification follows protected PR/CI/Admin/Pages publication.

- 2026-10-07: all films listing cards reuse recovery's shared ContentCard/YouTube
  thumbnail utility and failure fallback: existing poster cover -> videos[0] HQ
  thumbnail -> decorative art. Future multi-video records work without code changes.
  Real first-series ID remains JWTZF3lM4PM (lowercase l); content/schema unchanged.
  Existing optional poster upload is labelled «Обкладинка» in Decap; no new fields.
  Only film img-src adds https://i.ytimg.com; player/CSP directives otherwise unchanged.
  Homepage/design/assets, other collections, OAuth/permissions/CI/noindex untouched.
  PASS: build/lint/TypeScript/parser tests; existing smoke/approved visual/17-route
  browser checks; real local Decap cover upload/save -> build -> card priority;
  future first-video/own-cover/no-video/draft/demo fixtures; 320/390/1600 no overflow,
  130px/object-fit/alt/lazy and network/placeholder fallbacks. Fixtures/media removed,
  loopback proxy stopped. Publication follows protected PR CI/Admin/Pages workflow.

- 2026-10-07: recovery listing cards reuse the existing YouTube parser for fixed
  i.ytimg.com/vi/<ID>/hqdefault.jpg thumbnails (no download/API/tracking parameters).
  Existing CMS image/«Обкладинка» has priority; absent video/cover or failed/missing HQ
  image retains the decorative fallback. Small listing-only script handles load failures.
  Existing 130px card-art area/grid preserved, cover uses object-fit: cover and alt="".
  Only recovery img-src gains https://i.ytimg.com; frame-src/other directives unchanged.
  Homepage receives no thumbnail or fallback script. Content/schemas/other collections,
  Header/Footer, OAuth, permissions, CI/CD/domain/noindex unchanged.
  PASS: build/lint/TypeScript/parser, existing smoke/approved visual/17-route browser tests;
  thumbnail 130px/cover/alt/lazy at 320/390/1600, network/placeholder/no-JS fallbacks.
  Real local Decap cover upload/save -> build/card priority PASS. Fixtures/media removed,
  loopback proxy stopped. Production thumbnail/playback checks follow PR CI/Admin/Pages.

- 2026-10-07: recovery material «Як допомогти тим, хто страждає від миттєвої реакції
  на надзвичайні ситуації та кризу?» uses owner-confirmed h2FSXhe5HEg, neutral supplied
  introduction, exact CSPC/Алекс Маляр credit and https://www.icspc.org/en source.
  No inferred techniques/biographies/medical advice. Existing recovery.video reused;
  only optional externalUrl added. Decap accepts video URL/file and source credit/URL.
  Shared YouTube parser/component renders trusted nocookie/lazy/fullscreen/16:9 iframe;
  non-YouTube media remain links. Exact host CSP exception scoped to recovery routes;
  per-page meta exception only for valid YouTube. Markdown iframe prohibition retained.
  Other collections, homepage layout/assets, OAuth, CI, permissions/domain/noindex untouched.
  PASS: build/lint/TypeScript/parser tests; existing smoke/approved visual/all-route browser
  checks; recovery 320/390/1600, 16:9/no-JS, source/warning and scoped CSP checks.
  Real local Decap edit/save -> fixture build/render PASS; fixture removed/proxy stopped.
  Production playback verification follows the protected PR/CI/Admin/Pages workflow.

- 2026-10-07: correct owner-confirmed YouTube IDs: series 1 `JWTZF3lM4PM` (lowercase l),
  series 3 `aZUTd7QV3dU` (final uppercase U); series 2 and 4 unchanged.
  Parser preserves ID bytes/case, with regression tests. Film players are now ordinary
  visible lazy youtube-nocookie iframes, responsive 16:9, named per series, fullscreen,
  no autoplay/API/key/client script/intermediate button. Direct source links retained.
  Existing scoped CSP unchanged. No homepage, other collections, OAuth, permissions,
  CI architecture, domain or indexing changes. Build, lint, TypeScript, parser tests and
  existing browser checks PASS; direct iframe/no-JS/16:9 checks PASS at 320/390/1600.
  Publication follows PR CI/Admin/Pages.

- 2026-10-07: prepared approved «Донбаський синдром» material for publication through PR/CI.
  Studio «Віател», film by Сергій Волков; full Ukrainian introduction, exact warning,
  four supplied YouTube series. No invented year, episode details or participant names.
  Existing films schema/Decap support optional credits/year/participants and ordered videos.
  Click-to-load youtube-nocookie, lazy iframe, strict URL parsing, keyboard/no-JS fallback.
  Film-route CSP exception only; homepage/design, other collections, OAuth and CI unchanged.
  Local build/lint/TypeScript, security and browser tests, real Decap edit/save → fixture
  build/render PASS; fixture removed. External playback requires production verification.
  No dependencies, credentials, local event/uploads or unrelated OAuth changes included.
  Deployment follows existing protected main workflow; noindex remains enabled.


- Stage 6 CI/CMS E2E, 2026-10-07: PR #5 added `.github/workflows/pr-ci.yml`.
  `pull_request` to main; Node 24.19.0, npm ci, build, lint and TypeScript PASS.
  Official Actions pinned to release SHAs; contents: read, no persisted credentials,
  custom secrets, cache, privileged fork trigger or Actions deployment.
  Existing browser tests require local Windows Edge/bundled Playwright in ignored work/;
  they are not portable CI. No dependencies added.
  Real Editor redaktor111 fork PR #4 passed PR CI (run 37543535011).
  Only then required Cloudflare Pages was replaced by PR CI from GitHub Actions;
  all other main protections preserved. Editor remains without upstream Write/Merge.
  Admin approved and merged PR #4 as dcb902d; Cloudflare deployment
  112345f8-21a0-484f-bb81-9f948a58d639 succeeded. Event and plain Markdown verified live.
  Cleanup PR #6 passed required CI and merged as 3fdb427; production deployment
  61851a7f-4a7d-4405-b782-6b221dd3d747 succeeded. No Git history was removed.
  Lists are clear; Pages retained the deleted detail URL in edge cache. An exact test-URL
  302 to /podii handles retention without altering security policy; remove only after
  2026-10-14 and confirmation the old asset is no longer served.
  Admin login/all five collections confirmed by owner; real Editor login/fork/PR verified.
  Design, artwork, noindex, public CSP, OAuth settings and help form were not changed.
  Unapproved local event/uploads remain outside Git.

## Historical checkpoints (superseded by the entry above)

- Stage 6, 2026-10-06: documentation PR #2 merged as `4208d32800a093d15f2e596814df62e7c9d01879`.
  Cloudflare production deployment `c1ed4b9d-4a84-427c-bd3e-a32e74d29108`: success.
  Current main policy verified in GitHub: PR required; temporarily approvals=0 (one trusted Admin);
  required `Cloudflare Pages` check from Cloudflare Workers and Pages, branch up to date;
  resolved conversations, stale approvals dismissed, no Admin bypass, no force push/deletion.
  Editor has no upstream Write/Merge rights; owner reviews and merges after checks.
  Restore approvals=1 when a second trusted Admin/reviewer is available.
  Dedicated GitHub CI and fork-PR check availability remain unverified.

- Stage 6 OAuth preparation: separate Worker `veteran-support-ua-oauth` deployed at
  https://veteran-support-ua-oauth.mr-snowirbis.workers.dev. Owner enabled OAuth;
  /auth returns GitHub 302 with exact callback, public_repo, PKCE S256 and Secure/HttpOnly cookie;
  invalid site/callback requests return 400, other paths 404. HTTPS/no-store/strict CSP/no wildcard CORS verified.
  Source and mock-provider security tests: workers/decap-oauth/; 5 tests and Worker ESLint PASS.
  Broker: encrypted 10-minute cookie, random state, PKCE S256, exact callback/origin/window checks,
  fixed public_repo scope, no logging of tokens/secrets. Worker logs remain enabled;
  Include Invocation logs disabled, traces disabled.
  OAuth App 3909261 created by owner; exact callback/Homepage, no wildcard/device flow,
  expiring access tokens verified. Owner added Client ID as Text and both Worker Secrets;
  only encrypted presence was inspected, never secret values. SITE_ORIGIN/AUTH_ORIGIN set;
  OAUTH_ENABLED=true verified after owner activation confirmation.
  PR #3 prepares the production Decap base_url; main still awaits that PR.
  Configuration checks: build, ESLint and TypeScript PASS; local /admin/ displays GitHub login,
  with no console warnings/errors. No login grant was performed; public UI/CSP unchanged.
  Real login, Admin/Editor E2E, fork checks and cleanup are not tested yet.

- Этап 5B: PUBLIC https://github.com/mrsnowirbis/veteran-support-ua, main опубликована.
  Первый production deployment 2026-10-05: https://veteran-support-ua.pages.dev/.
  Cloudflare Dashboard подтвердил Success; Git SHA 5c8fe36fe36429956d76672f1f3d42bcfbe217eb.
  Node 24.19.0, npm run build, dist; Astro static, без SSR/adapter/Functions.
  ASTRO_TELEMETRY_DISABLED=1, SHOW_DEMO_CONTENT=false; noindex в коде сохранён.
  GitHub App Cloudflare авторизован владельцем только для veteran-support-ua.
  Decap repo указан; auth placeholder сохраняет production login выключенным.
  Attachments и локальные Worker secret-файлы исключены через .gitignore.
  Локальная новость и пять JPG остаются вне Git; approved UI/assets не изменены.
  Current main protection is documented in the Stage 6 entry above.
  OAuth не настроен. Production verification после исправления View Transition: PASS (ниже).
- Preflight: проверены 7 commits / 153 версии Git blobs по известным secret patterns;
  совпадений не найдено. Credentials/private-data files и временные fixtures в истории не обнаружены.
  Это проверка известных шаблонов, не гарантия отсутствия любых чувствительных данных.

- Этап 5A поверх 2974dac: подготовлены docs/DEPLOYMENT.md и ссылка из docs/CMS.md.
  Изменения только документационные; сайт, CMS config, schemas, dependencies и CSP не изменены.
- Проверена статическая архитектура Astro → GitHub main → Cloudflare Pages dist.
  Adapter/SSR/Functions/новые зависимости не нужны и не добавлены.
- Зафиксированы Node 24.19.0 (.nvmrc), npm >=11.17, воспроизводимая установка с lockfile/devDependencies,
  environment, маршруты/admin/404, проверка security headers и HTTPS после deployment.
- Checklist A–N описывает repository/push/protection/Pages/domain/OAuth/два аккаунта/полный цикл/rollback.
- Минимальная auth-архитектура: отдельный будущий OAuth Worker с /auth и /callback,
  state/PKCE/origin checks; client secret и session secret только в Worker Secrets.
- GitHub main: обязательный PR, Admin/CODEOWNER review, успешные CI checks, запрет force-push/delete.
  Editor без write/admin → Open Authoring fork/PR; это не встроенный RBAC Decap.
- Rollback: предыдущий успешный Pages production deployment, затем reviewed revert/restore commit;
  история сохраняется, OAuth Worker/secrets управляются отдельно.
- На этапе 5A внешние ресурсы/аккаунты не создавались, push/deployment/OAuth не выполнялись.

# VALIDATION — 5B (перед push)

- Build, lint, TypeScript: PASS. Локальный dist не публикуется: содержит некомічену новость.
- Admin browser smoke: PASS; реальный repo/main/Open Authoring, пять коллекций,
  editorial workflow, production login по-прежнему заблокирован auth placeholder.
- Git diff check: PASS; changes только .gitignore, CMS repo и документация.

# VALIDATION — 5B (после deployment)

- Cloudflare Linux build и deployment: PASS по Dashboard; журнал подтверждает clone SHA,
  установку Node 24.19.0, npm clean-install, npm run build и Astro static output.
- Финальную npm-версию проверить: detection до установки Node показывал npm 10.9.2,
  тогда как package.json требует >=11.17. Это не подтверждение версии после установки Node.
- Live verification 5c8fe36: routes/collections/admin/artwork/headers/CSP/noindex/HTTPS/404 PASS;
  единственная ошибка console ViewTransition устранена в 062d868, merged через PR #1.
- Production main: 6fa554d9a6b35f429d25244701ba777b1ff1fadb; Cloudflare deployment
  7f0c021f-2078-4049-8cb1-b5dae1970c31, success 2026-10-05. Live HTML совпадает с deployment URL.
- Повторная проверка: HTTPS 200, HTTP 301 → HTTPS, /pro-nas/ и /admin/ 200;
  desktop 1600/mobile 390, повторные Home/About переходы без console warnings/errors;
  overflow отсутствует на 1600/390/320. CSP/security headers и noindex,nofollow сохранены.
- HTML совпадает с предыдущим deployment кроме имени CSS; CSS отличается только удалённым opt-in;
  logo/Hero побайтно неизменны, attribution сохранена. HSTS на pages.dev не возвращается.
- Required approval временно отключено с разрешения владельца для merge PR #1, затем восстановлено (1).
  Остальные правила main сохранены; OAuth/CMS/domain/backend не изменялись.
- OAuth, два аккаунта CMS E2E и rollback ещё не проверены.

# VALIDATION — 5A

- Production build локально: PASS, static output, 16 публичных страниц с локальной новостью.
- Lint (включая admin.js), TypeScript: PASS.
- Существующие browser/smoke tests: PASS, 16 маршрутов, SEO/canonical/OG, links/media,
  keyboard/no-JS, widths 320/375/768/1280, без overflow/внешних загрузок/CSP/JS errors.
- Admin static smoke: PASS, /admin/ и config загружаются, пять коллекций, GitHub/main/Open Authoring,
  editorial workflow, local_backend=false, production login заблокирован placeholders.
  OAuth запросы и CMS записи при проверке не выполнялись.
- dist содержит admin, _headers и 404.html; server Worker bundle отсутствует.
- Это локальная проверка, не проверка Linux builder/HTTP edge Cloudflare или реального OAuth.

# СОХРАНЁННЫЙ CHECKPOINT 4B

- Decap: events, stories, recovery, films, education; существующие schemas и Markdown.
- Украинские формы, rich text, media uploads, автоматические slug; новые записи draft=true/demo=false.
- Отдельные страницы полного контента, локальные media, безопасные ссылки, очистка Markdown sanitize-html.
- Draft исключены всегда; demo — только dev или явная preview-сборка SHOW_DEMO_CONTENT=true.
- Hero/Header/Footer/artwork/attribution/mobile/layout/палитра и системные страницы сохранены.
- Форма помощи отключена; CMS/Git только для публичного контента, никогда для обращений/приватных данных.
  Все uploads публичны после build, включая изображения черновиков; Git сохраняет историю.
- Локальный режим: сайт 127.0.0.1:4321, proxy 127.0.0.1:8081; /admin/index.html?local=1.
  Proxy без auth пишет рабочие файлы; не выставлять в LAN/интернет. Среда этой итерацией не менялась.

# BLOCKERS / DEPLOYMENT GATES

- Repository: mrsnowirbis/veteran-support-ua, PUBLIC; Admin — владелец mrsnowirbis.
  Cloudflare авторизован; нужны Editor/reviewer и позднее domain/DNS.
- Required PR CI от GitHub Actions включён; CI PASS на реальном fork PR #4. CODEOWNERS не настроен.
  Локальные browser tests находятся в ignored work/ и не являются готовым GitHub CI.
  Пока Admin один, approvals=0; с появлением второго доверенного Admin вернуть approvals=1.
- OAuth broker enabled by owner; Admin/Editor login и fork/PR/merge/deployment/cleanup проверены.
- Linux Pages build, live redirect/headers/TLS проверены; отдельная rollback exercise ещё не выполнялась.
- example.invalid, noindex/nofollow и /statut placeholder остаются до отдельного согласованного запуска.
- Локальная новость src/content/events/2026-10-03-.md и пять JPG в public/uploads/events/ не коммитились;
  сохранены без изменений. До push отдельно решить, какие материалы включать. Attachments не добавлять.
- Даты/сроки контента обновляются при build. Полный WCAG-аудит не выполнялся.

# NEXT TASK

Connect custom domain and perform final DNS/TLS/indexing review.
Documentation commit 035e1de is published through merged PR #2. Stage 6 updates use a separate PR.

## View transition fix verification

- Removed only the optional CSS cross-document view-transition opt-in; no design, navigation, CMS or dependency changes.
- Build, lint, TypeScript and all four existing browser checks passed.
- Desktop/mobile navigation, including repeated Home/About transitions: no console warnings/errors or horizontal overflow.
- Compiled styles match production after excluding the removed rule; visual checks passed.
- Production verification passed on main 6fa554d after PR #1 merge and automatic Cloudflare deployment.
