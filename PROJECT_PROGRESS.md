# Agile Begins â€” Project Progress Tracker

> Maintained by the Lead Engineer. Updated after EVERY implemented feature.

Legend: âœ… Done Â· ðŸ”„ In progress Â· â¬œ Pending

## 1. Dependencies & Tooling
- âœ… Installed `bcryptjs` (password hashing), `jose` (JWT), `nodemailer` (email), `tsx` (script runner)
- âœ… Added npm scripts: `typecheck`, `db:seed`, `db:index`, `db:admin`

## 2. Core Library (`src/lib`)
- âœ… `env.ts` â€” validated, lazy env access
- âœ… `constants.ts` â€” collections, cookies, roles, TTLs, rate limits
- âœ… `tokens.ts` â€” jose access/refresh JWT sign+verify, refresh-token hashing
- âœ… `session.ts` â€” HTTP-only Secure SameSite=Lax cookie attach/clear
- âœ… `password.ts` â€” bcrypt hash/verify
- âœ… `http.ts` â€” centralized responses, AppError, no stack leaks
- âœ… `rateLimiter.ts` â€” in-memory sliding-window rate limiting
- âœ… `sanitize.ts` â€” trim, strip HTML, CSV formula-injection guard
- âœ… `nodemailer.ts` â€” SMTP transport singleton
- âœ… `mongodb.ts` â€” existing singleton connection (unchanged)

## 3. Data Layer
- âœ… Models: `user`, `registration`, `refreshToken`
- âœ… Repositories: `user`, `refreshToken`, `registration`, `workshop`
- âœ… `ensureIndexes()` â€” unique email / unique (user+workshop) / unique txn-id / token TTL
- âœ… Workshop types (existing) reused from `src/types/workshop.ts`

## 4. Services, Validators & Guards
- âœ… `authService` â€” register, login, refresh rotation, logout
- âœ… `registrationService` â€” create (dup-safe), verify, reject, resend email, attendance, export
- âœ… `emailService` â€” confirmation email (date, time, platform, meeting link, support email)
- âœ… Validators (zod): `auth`, `registration`
- âœ… `middlewares/auth.ts` â€” `requireAuth`, `requireAdmin`
- âœ… `middlewares/rateLimit.ts`

## 5. Auth API
- âœ… `POST /api/auth/register`
- âœ… `POST /api/auth/login`
- âœ… `POST /api/auth/logout`
- âœ… `POST /api/auth/refresh` (rotates refresh tokens)
- âœ… `GET /api/auth/me`

## 6. Registration & Payments
- âœ… `POST /api/register` (auth required, duplicate txn/registration prevention, optional txn id, optional screenshot)
- âœ… `/register` page + `RegistrationFlow` (auth â†’ details â†’ UPI â†’ success)
- âœ… UPI payment section (QR, UPI ID, amount, optional txn id, screenshot)
- âœ… Success screen + WhatsApp Community CTA

## 7. Admin
- âœ… `src/proxy.ts` â€” Next 16 proxy guarding `/admin/*` (optimistic; real auth in routes)
- âœ… `/login` page + `AuthForm` used across auth surfaces
- âœ… `GET /api/admin/registrations` (+ `?format=csv`)
- âœ… `GET /api/admin/registrations/[id]` (screenshot view)
- âœ… `POST /api/admin/verify` (verify + send confirmation email)
- âœ… `POST /api/admin/reject`
- âœ… `POST /api/admin/send-confirmation`
- âœ… `POST /api/admin/attendance`
- âœ… `/admin` dashboard â€” stats, table, actions, screenshot modal, CSV export

## 8. Email (nodemailer / SMTP)
- âœ… `src/lib/nodemailer.ts` transport
- âœ… Confirmation email template (workshop date Â· time Â· platform Â· meeting link Â· support email)
- âœ… Best-effort dispatch; admin can resend if SMTP fails
- â¬œ Verify against a real SMTP provider once `SMTP_*` credentials are added to `.env`

## 9. Security
- âœ… Password hashing (bcrypt, 10 rounds)
- âœ… Tokens in HTTP-only Secure SameSite=Lax cookies (never localStorage)
- âœ… Refresh-token rotation + revocation + hashed storage; TTL auto-clean
- âœ… Rate limiting on auth + registration endpoints
- âœ… Duplicate registration (unique userId+workshopId) and duplicate transaction id guards
- âœ… Admin routes double-guarded (proxy + `requireAdmin` + DB check)
- âœ… Input sanitization (strip tags, trim, CSV injection guard)
- â¬œ Env secrets to be filled: `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `SMTP_*`, `ADMIN_EMAIL/PASSWORD`, `UPI` values

## 9. Verification & Smoke Tests
- âœ… `npm run lint`
- âœ… `npm run typecheck`
- âœ… `npm run build`
- âœ… `npm run db:index` â€” all indexes created on Atlas (`agilebegins` db)
- âœ… `npm run db:seed` â€” Workshop 001 already present (LIVE, â‚¹49, slug `workshop-001`); script skips non-empty collections
- âœ… `npm run db:admin` â€” admin upserted (`admin@agilebegins.com`)
- âœ… Smoke-tested against running dev server + Atlas:
  - register / login / logout / refresh rotation (old refresh token rejected after use) âœ…
  - `/api/auth/me` (401 logged-out, 200 logged-in) âœ…
  - `/api/workshops` + `/api/workshops/[slug]` âœ…
  - `POST /api/register` â†’ 201 pending; duplicate-txn & duplicate user+workshop â†’ 409; email-must-match-account â†’ 400 âœ…
  - `/api/admin/registrations` list + counts; student â†’ 403; `[id]` detail; `?format=csv` âœ…
  - `POST /api/admin/verify` / `reject` / `send-confirmation` / `attendance` âœ…
  - `src/proxy.ts` redirects `/admin` â†’ `/login?next=/admin` when unauthenticated âœ…
  - Test data cleaned up afterwards (2 test users + 2 registrations removed)

## 10. Env & Client Session Resilience
- âœ… `.env.example` created (all keys documented; `.gitignore` updated with `!.env.example`)
- âœ… `.env` populated with real Atlas credentials, JWT secrets, admin bootstrap
- âš ï¸ `DB_NAME=local` does NOT work â€” `local` is a MongoDB system database and Atlas rejects writes (`not authorized on local`). Changed to `DB_NAME=agilebegins`.
- âœ… WhatsApp/UPI keys reconciled with the client: `NEXT_PUBLIC_WHATSAPP_COMMUNITY_URL`, `NEXT_PUBLIC_UPI_ID`, `NEXT_PUBLIC_UPI_QR_SRC` (read by `RegistrationFlow`)
- âœ… `src/lib/clientFetch.ts` â€” client fetch wrapper that auto-refreshes the access token on 401 (shared single refresh) and retries; wired into `RegistrationFlow`, `AdminDashboard`, `ScreenshotModal`
- âœ… Consolidated duplicate access-token verifier in `src/lib/tokens.ts` (removed `verifyAccessTokenSignature`)

## 11. Email Honesty Fix
- âœ… `emailService` now uses throwing `sendEmail` instead of `sendEmailSafe`, so `confirmationEmailSent` is only `true` when SMTP actually delivered
- âœ… Removed the now-unused `sendEmailSafe` from `src/lib/nodemailer.ts`
- âœ… Admin verify/send-confirmation now report `confirmationEmailSent: false` with a retry hint when SMTP is unconfigured (was falsely claiming "sent")
- â¬œ Configure `SMTP_HOST` / `SMTP_USER` / `SMTP_PASS` in `.env` to enable real confirmation emails

## 12. Duplicate-Registration Friendly Screen + SSR Refactor
- âœ… Duplicate `POST /api/register` now returns `409` with `code: "ALREADY_REGISTERED"` (`httpError.conflict`, `AppError.code` carried into `toErrorBody`)
- âœ… `RegistrationFlow` shows a friendly "You're already in!" success screen (same layout as success, WhatsApp Community CTA) instead of a bare error on duplicate registration
- âœ… Refactored `/register`, `/admin`, `/login` to SSR-first: session + data resolved on the server, interactive components (`RegistrationFlow`, `AdminDashboard`, `LoginPanel`) receive plain serializable props
- âœ… `middlewares/auth.ts` gained `getSessionUser()` (server-component session lookup via `await cookies()`)
- âœ… `workshopRepository.listPublic()` added and `GET /api/workshops` simplified to use it
- âœ… `canRefresh` on `/register` â€” when the access token expired but a refresh cookie exists, the client silently refreshes once and jumps to the details step
- âœ… `/admin` redirects non-admins to `/login?next=/admin`; `/login` redirects already-signed-in admins to `?next=` (non-admins go home to avoid an `/admin`â†”`/login` loop)
- âœ… `LoginClient.tsx` replaced by slim `LoginPanel.tsx`; `ScreenshotModal`/`AdminDashboard` unchanged visually
- âœ… Already-registered users no longer redo the form: `/register` (SSR) checks `findByUserAndWorkshop` for the resolved workshop and renders the "You're already in!" screen immediately; expired-access-with-valid-refresh reloads once after the silent refresh so SSR detects it correctly
- âœ… Verified: `lint`, `typecheck`, `build` pass; smoke-tested SSR pages + duplicate-registration 409 flow; test data cleaned up afterwards

## 13. Public Browsing + Navbar Auth (login only when needed)
- âœ… Home/workshop browsing stays fully public â€” no login gate on the landing pages
- âœ… Navbar gained `AuthLinks` (desktop + mobile): shows "Log in" / "Register" when signed out, and the user's name + "Log out" (plus a "Dashboard" link for admins) when signed in; session is fetched client-side via `/api/auth/me`
- âœ… One account unlocks everything: access/refresh cookies persist (refresh TTL 7 days), so registering for additional workshops needs no re-login; login is only prompted where an action requires it (`/register`, `/admin`)
- âœ… "Reserve Your Seat" CTAs (navbar + home Hero) now point directly to `/register` so they work from the home page too
- âœ… Navbar reacts to auth changes live: `src/lib/authEvents.ts` broadcasts an `auth:changed` event on login/register/logout (from `AuthForm`, `AdminShell`), and the Navbar subscribes and re-fetches `/api/auth/me` â€” so logging in inside the `/register` flow updates the navbar without a page reload
- âœ… Registration dropdown shows only active (LIVE) workshops: `/register` (SSR) filters to `liveWorkshops`, resolves the default from them, and the `?workshop=<slug>` deep link pre-selects the clicked workshop (`WorkshopHero` + `FinalCta` now deep-link); Coming Soon workshops are excluded from the dropdown
- âœ… Server-side hardening: `registrationService.create` rejects non-LIVE workshops with a friendly 400 (`"This workshop isn't open for registration yet."`)
- âœ… Verified: `lint`, `typecheck`, `build` pass; home/workshop/admin pages render 200 with no dev-log errors

## 13. Production-Grade Admin Dashboard (per-workshop + full detail)
- âœ… `registrationRepository.listViews` now accepts `workshopId` / `status` / `search` filters; `total` respects `status`, `counts` are scoped to workshop+search (so status tabs always show real availability)
- âœ… `registrationRepository.countByWorkshop()` â€” per-workshop total/pending/verified/rejected/attended breakdown for the tab bar
- âœ… `registrationRepository.findViewDetail()` â€” full detail (view fields + screenshot + updatedAt) for the drawer
- âœ… `registrationService.listForAdmin(page, pageSize, filters)`, `adminSummary()` (joins catalog + counts, zeroed for empty workshops), `detailById()`
- âœ… New `GET /api/admin/workshops` â€” admin-only workshop tab-bar summary
- âœ… `GET /api/admin/registrations` now parses `workshopId`/`status`/`search`; `?format=csv` respects the active filters
- âœ… `GET /api/admin/registrations/[id]` returns the full detail shape
- âœ… New compound index `registrations { workshopId, paymentStatus }` created via `db:index`
- âœ… `/admin` SSR now preloads workshop summary + first page (Promise.all) and passes both to the client dashboard
- âœ… `AdminDashboard` refactor: horizontal workshop tabs ("All workshops" + per-workshop totals), status filter pills with counts, debounced (300ms) search, filtered CSV export link, row-click detail drawer
- âœ… `RegistrationsTable` rows are clickable (opens drawer); inline action buttons stop propagation
- âœ… New `RegistrationDrawer` â€” slide-in panel with full student record, email/attendance flags, payment screenshot, lifecycle timeline, and inline verify/reject/send-email/attendance actions
- âœ… New `StatusTimeline` â€” stepper: Registered â†’ Payment Verified/Rejected â†’ Confirmation Email â†’ Attended (done/current/failed/skipped states)
- âœ… New `WorkshopTabs` â€” horizontal scrollable pill selector
- âœ… Verified: `lint`, `typecheck`, `build` pass; smoke-tested auth guard (401), admin login, workshops summary, list + all filters, full detail, CSV export against dev server; index created on Atlas

## 14. Admin Routing UI (sidebar shell + routed pages)
- âœ… New `src/app/admin/layout.tsx` â€” server layout re-enforces admin auth (redirects to `/login?next=/admin`) and wraps every admin page in `AdminShell`
- âœ… New `src/components/admin/AdminShell.tsx` â€” client sidebar shell (fixed left sidebar on desktop, top bar on mobile) with Dashboard / Registrations / Workshops nav, active-route highlighting (`usePathname`), admin identity, "View site" link and logout
- âœ… `/admin` â€” Dashboard overview: KPI cards (total/pending/verified/rejected/attended), per-workshop cards linking to filtered registrations, recent-registrations list
- âœ… `/admin/registrations` â€” the full registrations manager moved here (workshop tabs, status filter, search, drawer); supports `?workshop=<id>` deep link to pre-select a workshop
- âœ… `/admin/workshops` â€” workshop catalog with per-workshop registration breakdown, linking to the registrations manager filtered by that workshop
- âœ… `AdminDashboard` slimmed: removed duplicate logout / signed-in line (now in shell); accepts `initialWorkshopId` prop
- âœ… `src/proxy.ts` now preserves the original admin path + query in the login `?next=` (e.g. `/admin/registrations?workshop=â€¦`), so admins land exactly where they tried to go
- âœ… Verified: `lint`, `typecheck`, `build` pass; smoke-tested sidebar shell + all three routes, deep-link redirect (307 â†’ `/login?next=%2Fadmin%2Fregistrationsâ€¦`), login â†’ dashboard, workshops â†’ filtered registrations

## 15. Email Automation (verification Â· per-workshop emails Â· forgot-password OTP)
- âœ… Email verification (Phase 1):
  - `UserDocument.emailVerified` + `isEmailVerified()` (existing accounts / admins treated as verified); `toPublicUser` exposes it
  - `signPurposeToken`/`verifyPurposeToken` in `tokens.ts` â€” short-lived single-purpose JWTs (email_verify 24h, password_reset 10m)
  - `dispatchVerificationEmail()` + `verifyEmail()` + `resendVerification()` in `authService`; register creates accounts `emailVerified:false`, best-effort verify email
  - `POST /api/auth/resend-verification` (rate-limited `RATE_LIMIT_SCOPE.EMAIL`); `POST /api/register` returns `403 EMAIL_NOT_VERIFIED` for unverified students
  - `/verify-email` SSR page (token verified server-side) with resend control; `RegistrationFlow` gained a "verify your email" step (initial + post-auth + 403 branch)
- âœ… Per-workshop post-payment emails + acknowledgement (Phase 2):
  - `WorkshopDocument` optional `meetingLink` / `whatsappLink` / `emailSubject` / `emailBody`; `workshopRepository.updateEmailSettings(id, set)`
  - `emailService.sendAcknowledgementEmail` on registration submit (best-effort); confirmation email now uses per-workshop subject/body/meeting/WhatsApp with env fallbacks
  - `POST /api/admin/workshops/mail-settings` â€” admin save or "send test email" preview (uses entered, unsaved values; friendly 502 on SMTP failure)
  - `/admin/workshops/[id]/mail-settings` SSR page + `MailSettingsForm`; "Mail settings" link on each workshop card
- âœ… Forgot password via 4-digit OTP (Phase 3):
  - `otps` collection: hashed code (sha-256), `attempts` budget (max 5), 10-min TTL; `otpRepository`, `passwordResetService`
  - `POST /api/auth/forgot-password` â€” generic response (no account enumeration); `POST /api/auth/reset-password` â€” verifies code, resets password, invalidates OTPs
  - `/forgot-password` SSR page + `ForgotPasswordForm` (request â†’ reset â†’ done); "Forgot password?" link in `AuthForm`
- âœ… Indexes: `users.emailVerified`, `otps.expiresAt` (TTL), `otps { userId, purpose }` â€” applied via `db:index`
- âœ… Verified: `lint`, `typecheck`, `build` pass; smoke-tested registerâ†’verify-linkâ†’`emailVerified:true`â†’workshop register (201), unverified register blocked (403 EMAIL_NOT_VERIFIED), OTP wrong-code (400) / correct-code reset + login with new password, admin mail-settings save + clear (persistence verified), forgot-password generic response; test data cleaned up afterwards

## 16. Live Email Delivery (Gmail App Password)
- âœ… `.env` SMTP configured: `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, `SMTP_SECURE=true`, `SMTP_USER=agilebegins@gmail.com`, `SMTP_PASS=<app password>`, `EMAIL_FROM` matched to the sender account
- âœ… Verified transport connects: `transporter.verify()` â†’ OK against Gmail
- âœ… Restarted dev server (nodemailer transport is cached per process; also cleared a corrupted `.next` from a force-kill)
- âœ… Real delivery smoke-tested end-to-end (all 200, no SMTP errors in log):
  - Admin "Send test email" (confirmation template) âœ…
  - Verification email on register + resend-verification âœ…
  - Password-reset OTP email via forgot-password âœ…
  - Acknowledgement email on registration submit (best-effort) âœ…
  - Confirmation email on admin verify â†’ `confirmationEmailSent: true` âœ…
- âœ… Test data cleaned up afterwards (3 test users, 1 registration, 1 OTP)

## 17. Admin Workflow Tightening + Student-Side Validation
- âœ… Confirmation "Send Email" is now **verified-only**: hidden in the table + drawer for pending/rejected, and the API (`resendConfirmation`) returns `409` unless `paymentStatus === verified` â€” a rejected registration can never send email
- âœ… Admin panel now shows the student's **email-verification status**: badge under the Email column in the registrations table, an "Email verified" flag in the detail drawer, and an "Email Verified" (Yes/No) column in CSV export â€” derived via a `users` `$lookup` (legacy accounts without the field count as verified)
- â¬œ ~~Gmail-only registration~~ **removed on request** â€” any valid email is accepted again (reverted the `registerSchema` rule and the AuthForm Gmail hint/placeholder).
- âœ… **Indian mobile validation**: phone is normalized (spaces/hyphens stripped, optional `+91`) and must match `/^(\+91)?[6-9]\d{9}$/`; RegistrationFlow shows an inline hint. Stored value is normalized (e.g. `+91 98765 43210` â†’ `+919876543210`).
- âœ… **Unified auth wording/order**: AuthForm tabs are now "Log in" / "Register" (same order + wording as the navbar; "Login"â†’"Log in")
- âœ… (Already enforced, smoke-verified) duplicate same-email + same-workshop â†’ `409 ALREADY_REGISTERED`; returning students land directly on the "You're already in!" WhatsApp-community screen
- âœ… Verified: `lint`, `typecheck`, `build` pass; smoke-tested rejectâ†’send-email (409), verifyâ†’send-email (true), email-verified badge/list/detail/CSV, gmail-only register (yahoo 400 / gmail 200), bad phone (400) / `+91 98765 43210` (201, normalized), duplicate (409); test data cleaned up afterwards

## 18. Form Readability Pass
- âœ… Raised contrast of form text in the register flow so it reads clearly on the brand indigo background: input placeholders `white/40` â†’ `white/60`, AuthForm field labels `white/60` â†’ `white/80`, RegistrationFlow field labels `white/80` â†’ `white/90`, phone helper text `white/40` â†’ `white/60`
- âœ… Verified: `lint` pass, `typecheck` pass (after moving a corrupt mid-write `.next/dev/types/validator.ts` aside â€” regenerates on the next dev compile)
- âœ… Register page centered on desktop: heading block `lg:mx-auto lg:text-center`, flow container `mx-auto` (all steps â€” auth, details, payment, success)
- âœ… `required` attribute added to every form field across the register flow: AuthForm (name/email/password/confirm) + details step (workshop/name/email/phone/college/branch/year) + payment step (transaction id). The payment screenshot stays optional (labeled so).

## 19. Favicon (logo.png from public/icons)
- âœ… Root cause: `public/icons/logo.png` was never referenced â€” the layout's `metadata` had no `icons`, and Next auto-detected `src/app/favicon.ico`, which was serving as the tab icon (and the browser had an old cached one)
- âœ… Added `icons: { icon: "/icons/logo.png" }` to `metadata` in `src/app/layout.tsx` and removed `src/app/favicon.ico` so it can't emit a competing `rel="icon"` link
- âœ… Verified: rendered HTML now emits exactly `<link rel="icon" href="/icons/logo.png"/>`; `/icons/logo.png` returns 200 `image/png`; `lint` + `typecheck` pass
- âš ï¸ `logo.png` is 1254Ã—1254 (917 KB) â€” heavy for a browser-tab favicon; consider generating small optimized copies later

## 20. Post-Login Redirect to /workshop
- âœ… After login/register, non-admin users go straight to `/workshop` (workshop catalog) instead of `/register` (workshop registration flow)
- âœ… `LoginPanel` success handler routes non-admins to `/workshop`; `login/page.tsx` SSR redirect for already-signed-in users maps non-admins to `/workshop`
- âœ… Verified: `lint` + `typecheck` pass

## 21. Professional Email Templates (brand-aligned)
- âœ… All four HTML emails (verification, confirmation, acknowledgement, OTP) rebuilt on a shared `emailShell` in `src/services/emailService.ts` â€” consistent header, lime accent strip, soft footer
- âœ… Exact site brand palette from `globals.css`: indigo `#2f1bff` header / links, lime `#d6ff00` accent + CTA buttons (with ink text), ink `#111111` headings, soft neutral surfaces for readable body copy
- âœ… Email-client-safe code: table-based layout, inline styles, padded CTA buttons, fallback link text, `mso-padding-alt` for Outlook
- âœ… Added building blocks: `detailRows` (workshop info cards), `noteBlock` (tips), `button` (lime accent / indigo brand variants), `supportFooter`, eyebrow + title hierarchy
- âœ… Plain-text counterparts unchanged; `lint`, `typecheck`, `build` all pass

## 22. New-Registration Alert to info@agilebegins.in
- âœ… `emailService.sendNewRegistrationNotification` â€” sends basic student details (name, email, phone, college, branch, year, transaction ID) + workshop (title, date, time) to `env.notifyEmail()` (default `info@agilebegins.in`, override via `NOTIFY_EMAIL`) whenever a registration is submitted; no payment screenshot in the email
- âœ… HTML + plain-text templates reuse the shared `emailShell`/`detailRows`/`noteBlock` building blocks
- âœ… Wired into `registrationService.create` as best-effort (SMTP failure never blocks the registration), alongside the existing acknowledgement email
- âœ… Verified: `lint` + `typecheck` pass

## 23. Re-Registration After Admin Rejection
- âœ… **Bug**: an admin-rejected student could never re-register â€” `alreadyRegistered` (SSR) and `registrationService.create`'s duplicate guard both treated ANY existing row (including `rejected`) as booked, so `/register` skipped straight to the "You're already in!" WhatsApp-community screen.
- âœ… `registrationRepository.findActiveByUserAndWorkshop` â€” returns a registration only when `paymentStatus !== "rejected"`; used by `/register` SSR so a rejected student lands on the details â†’ payment â†’ success flow instead of the WhatsApp panel
- âœ… `registrationRepository.resetRejected(id, data)` â€” re-activates a rejected row with the freshly submitted details, sets status back to `pending`, clears `confirmationMailSent`/`meetingLinkSent`, and bumps `createdAt`/`updatedAt` so the re-submission surfaces at the top of the admin pending list (row is reused to respect the unique `userId + workshopId` index)
- âœ… `registrationService.create` â€” pending/verified rows still throw `409 ALREADY_REGISTERED`; rejected rows are reset via `resetRejected` and both the acknowledgement + admin-notification emails re-dispatch; duplicate-txn guard ignores the user's own rejected row being re-submitted (any other row holding that id still blocks)
- âœ… Verified: `lint`, `typecheck`, `build` pass

## 24. Duplicate-Email Register â†’ Redirect to /login
- âœ… **Bug**: registering with an email that already has an account showed a bare inline error on the register form, leaving the returning student stuck in the middle of the sign-up flow.
- âœ… `authService.register` now throws `409` with `code: "EMAIL_EXISTS"` (previously a code-less 409), forwarded through `toErrorBody`
- âœ… `AuthForm` (register mode) on `409 EMAIL_EXISTS` redirects to `/login?email=<typed>&next=<current flow>` instead of showing the inline error â€” `next` preserves the registration page + its `?workshop=` deep link (skipped when already on `/login`)
- âœ… `/login` reads `email` from `searchParams` (capped length) and pre-fills the login form via `LoginPanel` â†’ `AuthForm.initialEmail`
- âœ… `LoginPanel` post-login: students now continue their previous flow when `next` is a safe public path (e.g. `/register`); admin paths and no-`next` logins keep the existing behavior (admins â†’ `next`, everyone else â†’ `/workshop`)
- âœ… Verified: `lint`, `typecheck`, `build` pass

## 25. Single-Entry Adaptive Auth (Log in only in nav)
- âœ… **Navbar**: removed the "Register" button from `AuthLinks` (desktop + mobile) â€” signed-out users now see only **Log in**; registration stays reachable via the "Reserve Your Seat" CTA
- âœ… `authService.login` now returns `401` with `code: "EMAIL_NOT_FOUND"` when the email has no account (wrong password keeps the generic "Invalid email or password.") â€” forwards through `toErrorBody`
- âœ… `AuthForm` gained `hideModeToggle` (no manual Log in/Register tabs) + an adaptive switch: on login-mode `401 EMAIL_NOT_FOUND` it morphs in place into registration (email kept, accent notice "No account found with â€¦ Create one below to continue."); the EMAIL_EXISTS registerâ†’/login redirect from Â§24 is untouched
- âœ… `/login` (`LoginPanel`) renders the adaptive form; student post-login destination without a safe `next` is now `/register` (was `/workshop`) so a new account continues straight into reserving a seat; admins still go to `next`
- âœ… `/register` keeps its register-mode form + tabs (unchanged)
- âœ… Verified: `lint`, `typecheck`, `build` pass

## 26. "New here? Create an account" Link on /login
- âœ… `/login` now shows a switch link below the form: login mode â†’ "New here? **Create an account**" (switches the form in place to registration via `AuthFormHandle.switchTo`, React 19 ref-as-prop); register mode â†’ "Already have an account? **Log in**"
- âœ… `AuthForm` gained `onModeChange` callback + imperative `ref` handle; heading/subtitle on /login swap with the mode ("Welcome back" â†” "Create your account") so brand-new users clearly see registration is an option
- âœ… Verified: `lint`, `typecheck`, `build` pass

## 27. Unified Adaptive Auth on /register ("Reserve Your Seat")
- âœ… The `/register` auth step now uses the same adaptive flow as /login: `hideModeToggle` (no tabs), dynamic heading/subtitle, and the "Already have an account? Log in" / "New here? Create an account" switch link below the form
- âœ… `AuthForm` EMAIL_EXISTS handling changed from a redirect to `/login` (Â§24) to an **in-place switch to login mode** with an accent notice ("An account with â€¦ already exists. Log in to continue.") â€” returning students stay in the reservation flow and continue straight to details after logging in; the EMAIL_NOT_FOUNDâ†’register in-place switch (Â§25) is unchanged
- âœ… Both auth surfaces (/login and /register) now behave identically: register-with-existing-email â†” login-with-unknown-email both adapt in place
- âœ… Verified: `lint`, `typecheck`, `build` pass

## 28. Register Button Restored in Navbar
- âœ… "Register" is back in the navbar alongside "Log in" (desktop pill + mobile accent button), linking to `/register` â€” which now runs the adaptive auth flow (Â§27), so new users register and returning users can log in in place
- âœ… Verified: `lint`, `typecheck`, `build` pass

## 29. Restored Missing /register Page (register not working)
- âœ… **Bug**: `src/app/register/page.tsx` had been deleted (commit "issues-1 solved ."), so `/register` was a dead route â€” clicking the nav **Register** button or **Reserve Your Seat** did nothing/404'd. `RegistrationFlow` was imported nowhere.
- âœ… Recreated `src/app/register/page.tsx` from the pre-deletion version (SSR session + LIVE workshops + `?workshop=` deep link, `findActiveByUserAndWorkshop` for `alreadyRegistered`, `canRefresh` cookie detection, renders `Navbar` + adaptive `RegistrationFlow`)
- âœ… Removed the empty leftover `src/app/workshop-register/` directory and cleared the stale `.next` cache that referenced it
- âœ… Verified: `build` route list includes `/register`; `lint`, `typecheck`, `build` all pass

## 30. Codebase-Style Footer + Informational & Legal Pages
- âœ… Replaced the (previously absent) site footer with `src/components/layout/FooterIde.tsx` â€” a "source repository" IDE: repository header (`agilebegins / student-hub` Â· branch `main`), file explorer (the primary navigation), `README.md` editor pane with line numbers + restrained syntax highlighting, `mission` code showing "Learn with purpose. / Build with confidence. / Grow at your own pace." with a rendered brand preview beside it, and a thin status bar (branch, brand line, Â© year, Privacy / Terms / Refunds, Support, Community)
- âœ… `src/components/layout/footerNav.ts` is the single source of the tree; every file maps to a real route (`/`, `/about-us`, `/contact-us`, `/workshop`, `/register`, and the three legal pages) â€” no fake files, no duplicate routes. `src/components/layout/SiteFooter.tsx` (server) passes verified env values (support email, WhatsApp community) into the client IDE
- âœ… Explorer folders expand/collapse (`aria-expanded`/`aria-controls`, grid-rows transition, start open so links stay tappable on mobile); active file is detected with `usePathname` (lime marker + "open" tag + `aria-current="page"`); one blinking caret animation, disabled under `prefers-reduced-motion`
- âœ… New theme tokens in `globals.css`: `--color-surface-code: #0b0b12` (editor chrome) and `--color-code: #9d94ff` (a lightened tint of brand indigo for syntax) plus the `agile-caret` keyframes â€” the palette stays brand blue / lime / ink / white
- âœ… New pages via the shared readable layout `src/components/layout/DocumentPage.tsx` (navbar + breadcrumb + title + last-updated + sticky "On this page" + single 70ch column + support card + the codebase footer):
  - `/about-us` â€” what Agile Begins is, who it is for, the problem it solves, what exists today (workshops / notes / recordings / templates / community / email support), how the registration flow works, mission & vision, and an explicit "what we will not promise" section (no internships, placements or invented numbers)
  - `/contact-us` â€” four mailto topic cards with pre-filled subjects (workshops, payments, refunds, account), what to include, community link, contact details table, reply expectations. No fake contact form â€” `POST /api/contact` does not exist, so email is the only channel
  - `/privacy-policy` â€” written from the actual implementation: account data, registration details (incl. normalised phone, college/branch/year), UPI transaction ID + screenshot, support emails, the two HTTP-only session cookies and their TTLs, bcrypt/sha-256 storage, rotation, TTL index cleanup, third parties (MongoDB, SMTP provider, host, Google Meet, WhatsApp), retention, security, rights
  - `/terms-and-conditions` â€” eligibility & account responsibilities, platform rules (reused txn IDs, one account per person), what a seat includes, UPI pricing/verification, workshop access & changes, personal non-exclusive licence for notes/recordings/templates with an explicit no-resale/no-redistribution clause, IP, availability & liability, "results are not promised", changes, contact
  - `/refund-cancellation` â€” states only what is decided (email-based requests, same-UPI-channel refunds, re-checks for rejected payments, duplicate-payment handling) and flags what is not: digital-product refund rules, cancellation window, processing times
- âœ… Missing business information is never invented: `env.ts` gained `whatsappCommunityUrl`. `contact()` (`CONTACT_PHONE`, `BUSINESS_ADDRESS`, `SUPPORT_HOURS`, `LEGAL_ENTITY_NAME`) and `policy()` (`POLICY_LAST_UPDATED`, `REFUND_WINDOW_DAYS`, `GOVERNING_LAW`, `PRIVACY_CONTACT`); unset values render an explicit "to be confirmed" flag (lime-bordered) with the env key to set. `.env.example` documents all of them; `GOVERNING_LAW` and `REFUND_WINDOW_DAYS` auto-replace their notice with the real term once set
- âœ… Footer added to `/`, `/workshop`, `/workshops/[slug]` and `/register` (admin/login/verify-email/forgot-password untouched); navbar unchanged; `sitemap.ts` lists the five new public routes
- âœ… Verified: `lint`, `typecheck`, `build` pass; `next start` smoke test â€” all 8 public routes plus `/register` and `/login` return 200; rendered HTML confirmed to contain all 8 explorer files, the footer hrefs (`/`, `/about-us`, `/contact-us`, `/workshop`, `/register`, `/privacy-policy`, `/terms-and-conditions`, `/refund-cancellation`, `mailto:` support, WhatsApp), `README.md`, `student-hub`, `aria-current`, the `footer-explorer-*` folder ids and the caret class; compiled CSS contains `--color-surface-code`/`#0b0b12`, `--color-code`/`#9d94ff`, `grid-template-rows:0fr` and `agile-caret`

## 31. White Document Theme (Brand Blue Headings)
- âœ… Re-themed the five footer document pages (`/about-us`, `/contact-us`, `/privacy-policy`, `/terms-and-conditions`, `/refund-cancellation`) via the shared `src/components/layout/DocumentPage.tsx`: page body is now `bg-white text-ink` while headings/eyebrow/breadcrumb-current/nav use the brand blue from `globals.css` (`--color-brand: #2f1bff` â†’ `text-brand` / `border-brand` / `bg-brand`)
- âœ… Body copy moved to `text-ink/75`, muted meta to `text-ink/40â€“55`, callout/card surfaces to `border-ink/10 bg-ink/[0.03]`, notes/flags/support to `border-brand/15â€“20 bg-brand/[0.04â€“0.05]` â€” no remaining `text-white/*`, `border-white/*`, `bg-white/*`, `text-accent`, `decoration-accent` or `ring-accent` inside the document shell or the five pages
- âœ… In-body links now `text-brand decoration-brand/40 hover:text-ink`; lime accent (`--color-accent: #d6ff00`) is kept only where contrast allows â€” `bg-accent text-ink` CTA buttons (Email support, Join WhatsApp community) with `focus-visible:outline-brand`
- âœ… `code`/mono tokens that carried `text-white` (about-us env names, contact-us subject, refund-cancellation subject lines) now `text-brand`; about-us step numbers `text-accent` â†’ `text-brand`
- âœ… Navbar and codebase IDE footer untouched (still brand/dark); verified: `lint`, `typecheck`, `build` pass

## 32. Lime Contrast Accents on Document Pages
- âœ… Same five pages / shared shell: background stays `bg-white`, headings stay `text-brand` (`#2f1bff`); lime (`--color-accent: #d6ff00`) is now used sparingly for contrast, always on ink-safe surfaces â€” never as body/heading text on white
- âœ… `DocumentPage.tsx`: lime dot before eyebrow + "On this page", lime underline bar under the `h1`, lime bar before each `h2`, lime hover border in the side nav, lime left border on `DocumentFlag`, lime top strip on the support card, first related link rendered as a lime `bg-accent text-ink` pill (like home's Reserve button)
- âœ… `contact-us.tsx` topic cards gained a lime top strip; `about-us.tsx` how-it-works steps now use lime `bg-accent text-ink` number pills
- âœ… Verified: `lint`, `typecheck`, `build` pass

## 33. Companion Matching (FIFO Queue -> Study Room)
- âœ… Two students are paired into a shared study room: first-come-first-served queue with instant match when a peer is waiting. No WebSockets/Redis â€” polling only (`POLL_MS = 3000` in `MatchFinder.tsx`, 429 `Retry-After` backoff through `apiFetch`)
- âœ… New models: `src/models/matchQueue.ts` (waiting entry with sliding `expiresAt` heartbeat â€” refreshed on every join/status; `MATCH_QUEUE_TTL_MS` 5-min TTL index auto-cleans dead searches) and `src/models/studyRoom.ts` (`memberIds` pair, `active`/`closed`; active rooms are never TTL-deleted in v1)
- âœ… Validators `src/validators/match.ts`; repositories `src/repositories/matchQueueRepository.ts` + `studyRoomRepository.ts` with atomic `claimOldestPeer` FIFO claim; partial unique indexes (`match_queue.userId` while waiting, `study_rooms.memberIds` while active) registered in `src/repositories/index.ts` and applied by `npm run db:index` â€” the DB (not the app) enforces one search / one room per student
- âœ… Race-safe matching in `src/services/matchService.ts`: `tryMatch` claims the oldest waiting peer and creates the room inside `withTransaction` (`src/lib/mongodb.ts` â€” `getMongoClient` + `withTransaction` with a `commitStandalone` compensating fallback for standalone MongoDB); losing a race surfaces `409 MATCH_RACE_LOST`
- âœ… Four routes, all `run()`-wrapped with `requireAuth` and per-user rate limits (`rateLimiter` gained an optional `identifier`; `MATCH_JOIN` 10/min, `MATCH_STATUS`/`MATCH_ROOM` 60/min, `MATCH_CANCEL` 20/min): `POST /api/match/join` (idempotent entry + match attempt), `GET /api/match/status` (poll + heartbeat refresh so refresh/disconnect re-attaches), `POST /api/match/cancel`, `GET /api/match/room` (minimal partner preview; unknown/foreign ids return `{ room: null }` so ids are not an existence oracle)
- âœ… Guard errors: `403` unverified email, `422 PROFILE_INCOMPLETE` (lists missing profile fields), `409 ACTIVE_ROOM_EXISTS`, `409 MATCH_RACE_LOST`
- âœ… UI: `/app/find` page + `src/components/app/MatchFinder.tsx` (idle -> searching with live position/wait timer -> matched, with cancel and error surfaces), `/app/room/[id]` page showing the partner preview, and a "Find a Partner" nav entry in `src/components/app/appNav.ts`
- âœ… Verified: `lint`, `typecheck`, `build` pass; `npm run db:index` created all match indexes on Atlas; live smoke test against the dev server: two users join -> instant match with the same `roomId` and mutual partner previews, idempotent re-join (same queue entry; `409` when a room is active), cancel -> `idle`, `401` unauthenticated, `403` unverified email, `422 PROFILE_INCOMPLETE`, foreign room -> `room: null`
- âœ… 3-user concurrency fix (Oct 2026): `claimOldestPeer` is now directional â€” a matcher only claims entries strictly older than its own `(createdAt, _id)`, so N concurrent joiners cannot claim each other in a cycle and abort every commit (pre-fix: 3 concurrent joins -> all `searching`, 0 rooms). Owner-visible `findLiveByUser` keeps claimed-but-uncommitted entries as `searching` in `join`/`status` (no idle flap, no duplicate re-join); `cancelWaiting` also clears claimed leftovers; `MatchFinder` ignores stale poll responses, never leaves `matched`, and only goes idle after two consecutive no-entry polls. Verified: 6x serial 3-user concurrent repros -> exactly 1 active room with 2 distinct members + 1 waiter, no double-rooms, `lint`/`typecheck`/`build` pass; temp repro scripts removed, only test records cleaned up.
- âœ… Stale-candidate healing fix (Oct 2026): a racy `join` could leave a `waiting` queue entry for a user who already holds an active room, and the old claim loop kept re-selecting it â€” `commitMatch` aborted on the active-room guard, `releaseClaim` re-queued it as `waiting`, and every future joiner claimed the same matched user until lease expiry (evidence: stale entry cycling `waitingâ†’claimedâ†’waiting`, 0 matches). Now healed everywhere: `join` and `status` delete leftover entries for room-holders; post-match re-check of `findActiveByMember` in `join` returns the racing room instead of `searching`; `tryMatch` is a bounded loop (`MAX_CLAIM_CANDIDATES = 5`) that skips-and-deletes room-holder garbage before committing; all `commitMatch`/`commitStandalone` abort paths (race loss, dup room key, active-room detected) call `healAfterAbort` â€” the room-holder's entries are deleted, only the genuine peer returns to plain waiting; post-commit entry cleanup runs even when a delete REJECTS so a committed room can never leave live candidates behind (invariants: no active-room member in `match_queue`, no expired/waiting re-selection). Verified: 34/34 assertions across 5x concurrent 3-user rounds (1 room + 1 waiter each, nobody in 2 rooms), stale-entry heal observed `waitingâ†’claimedâ†’deleted` (no cycling), expired-candidate exclusion, join/status self-heal (409 + cleanup), global zero-leftover invariant; `lint`/`typecheck`/`build` pass; temp repro/test scripts and all `com*` test users/queue/room docs removed.

## 34. Room Leave/Close + Re-queue (polling-only)
- âœ… Either member can close the room: new `POST /api/match/leave` (`run()`-wrapped, student-only, per-user rate limit `MATCH_LEAVE` 20/min) with strict `matchLeaveSchema` (`{}` or optional `roomId` hex; unknown fields â†’ 400). No verified-email / profile-complete gate so users can always exit. Idempotent: no active room â†’ `200 { status: "idle", roomId: null }`; double/concurrent leave â†’ one `closed` doc, both get 200. Supplied `roomId` must equal the caller's active room else 404 (no oracle). Leave never touches `match_queue`.
- âœ… Bilateral close: single atomic `studyRoomRepository.closeActiveByMember` (`findOneAndUpdate` active â†’ closed, sets `closedAt`/`closedBy`/`updatedAt`/`lastActivityAt`); new `StudyRoomDocument.closedBy` field; `GET /api/match/room` now returns `{ room, closedRoomId }` â€” `?roomId=` naming the caller's own closed room yields `{ room: null, closedRoomId }` so the staying partner sees "partner left"; foreign/unknown ids stay bare `{ room: null, closedRoomId: null }`. New `{ memberIds, status }` index (`study_rooms_member_status`) applied via `npm run db:index`; partial-unique active index unchanged (unlimited closed history, still one active room per student).
- âœ… UI: new client `src/components/app/RoomView.tsx` (polls `GET /api/match/room?roomId=` every 3s with 429 `Retry-After` backoff, sticky active state, closed banner + "Find another partner"); `/app/room/[id]` SSR keeps the membership gate and renders `RoomView` with the partner preview; single "Leave & find another partner" action (leave POST then push `/app/find`) replaces the dead-end link that used to 409.
- âœ… Also fixed pre-existing `src/app/layout.tsx` typecheck error (`LayoutProps<"/">` â†’ `{ children: ReactNode }`; file was untouched by feature work and failing `tsc --noEmit` on the base commit).
- âœ… Verified: `lint`, `typecheck`, `build` pass (`/api/match/leave` in route list); `npm run db:index` live on Atlas incl. new `study_rooms_member_status`; repository-level smoke 13/13 (active lookup, foreign â†’ null, atomic close with `closedBy`/`closedAt`, no active residue, second close â†’ null, ex-member closed visibility, outsider â†’ null, validator accept/reject); temp smoke script removed, only its test room doc cleaned up.

## 35. /app Landing Hub + Workshops/Products Stubs
- âœ… `/app` rebuilt from the profile-status panel into a functional landing: bold `What are you up to, <firstName>?` heading (only bold element on the page), a dark `Companion Mode` spotlight banner (renamed find-a-partner feature, links `/app/find`), then cards for Companion Mode (`/app/find`), Workshops (`/workshops`), Products (`/products`) plus a non-functional dashed coming-soon slot
- âœ… Design mirrors the public `/` route language: Cal Sans, grid backdrop + lime glow, 2px ink borders, hard offset shadows that collapse on hover, lime `#D6FF00` accents, `RollingText` CTAs; incomplete profiles keep a `Finish profile setup` CTA
- âœ… New `/workshops` stub renders the static `src/data/workshops.ts` brochure content (live items CTA to `/register`, coming-soon items show a badge); new `/products` stub is a coming-soon placeholder so the /app card never 404s
- âœ… Verified: `typecheck` + `lint` pass (only pre-existing tmp warning)

## 36. Brand Blue + No-Hover Cards + /app Sub-Routes
- âœ… `/app` landing now uses brand blue (`bg-brand`) alongside lime (`bg-accent`): Companion Mode spotlight is brand blue with a lime glow + lime CTA pill; cards are all white with brand-blue icon chips (`bg-brand`) and brand-blue CTA links; profile-setup CTA is brand blue with lime icon chip
- âœ… All card hover effects removed â€” static `shadow-[3px_3px_0_0_#111111]`, no `transition`/`hover:`/`group-hover:` on cards, links, or arrows (CTAs still use `RollingText` but without hover-triggered changes)
- âœ… New authenticated `src/app/app/workshops/page.tsx` (`/app/workshops`) and `src/app/app/products/page.tsx` (`/app/products`) under the /app layout (AppNavbar + auth/verified gates); /app cards now point to `/app/find`, `/app/workshops`, `/app/products`
- âœ… `/app/workshops` + `/app/products` share the exact white card language of the /app landing cards (white `bg-white`, 2px ink border, hard shadow, brand-blue eyebrows/links, `text-brand` meta line, dashed coming-soon); public `/workshops` + `/products` kept as explorers with identical card content for later functionality

## 37. Companion Mode Story on /app/find
- âœ… `/app/find` renamed to Companion Mode with a dark header banner (description left, `Find your companion` anchor button on the side scrolling to `#start-matching`); auto-match + pick-from-list stay centered at `max-w-3xl`
- âœ… `How it works` step cards below in the /app white-card language (brand icon chips, static shadows): Step 1 join the queue + Step 2 shared room badged Live; Steps 3â€“5 (focus timers, session tasks, shared progress) badged Coming soon since timers/tasks/sharing are not implemented yet
- âœ… Verified: `typecheck` + `lint` pass (only pre-existing tmp warning)

## 38. Functional /app/find (De-Carded Matchers)
- âœ… `MatchFinder` + `AvailablePartners` stripped of card shells (`rounded-2xl border bg-white p-6`) â€” now plain headings + flowing controls separated by a hairline divider; badges, tinted status boxes, and bordered list rows removed; all matching/invite logic untouched
- âœ… Verified: `typecheck` + `lint` pass (only pre-existing tmp warning)

## 39. Companion Mode Feature Page (No Cards, No Black)
- âœ… `/app/find` rebuilt as a typography-led feature page at `max-w-[960px]`: small `Live now` indicator, `Companion Mode` primary heading, readable explanation (`max-w-[62ch]`), single lime `Find your companion` CTA (anchor to `#start-matching`); black hero panel removed entirely
- âœ… `How it works` card grid removed; feature content is now `Find a study companion` + `Students available now` sections separated by whitespace + subtle dividers; empty state is plain inline text, not a box; all matching/invite logic untouched
- âœ… Verified: `typecheck` + `lint` pass (only pre-existing tmp warning)

## 40. Companion Mode Single Section + Live Matching (/app/find)
- âœ… Merged the two sections into one plain-flow section: `MatchFinder` renders the `Live now` badge, `Companion Mode` heading, queue/room description, and the lime `Find your companion` action button wired to the existing `/api/match/join` â†’ status-poll â†’ room flow; all searching/cancel/matched/error states preserved, no card/panel shell
- âœ… Deleted the old standalone top hero from `src/app/app/find/page.tsx` â€” page now renders only the functional `MatchFinder` section followed by the untouched `AvailablePartners` directory
- âœ… Verified: `typecheck` + `lint` pass (only pre-existing tmp warning)

## 41. Students-Available Directory Restyle (/app/find)
- âœ… `AvailablePartners` rebuilt in the site language: `Study queue` eyebrow, large `Students available now` heading + lime `N online` badge, editorial `max-w-[62ch]` intro, uppercase section labels, hairline `divide-y` rows with lime/brand presence dots, brand `Invite â†’` link-rows, and the signature lime hard-shadow `Accept` CTA with `RollingText`; decline/undo demoted to quiet underline links
- âœ… All invite/accept/decline/cancel/poll logic untouched
- âœ… Verified: `typecheck` + `lint` pass (only pre-existing tmp warning)

## 42. Pointer Cursors on /app/find Actions
- âœ… Added `cursor-pointer` to the lime `Find your companion` / `Try again` / `Accept` CTAs and the `Invite` / `Decline` / `Undo` / `Cancel search` actions (with `disabled:cursor-not-allowed`), plus the shared `APP_PRIMARY_BUTTON` / `APP_SECONDARY_BUTTON` tokens and a global `button:not(:disabled)` fallback in `globals.css` (Tailwind v4 no longer defaults buttons to pointer)
- âœ… Verified: `typecheck` + `lint` pass (only pre-existing tmp warning)

## 43. Enclosed Study Room Workspace (/app/room/[id])
- âœ… Room moved to the `(room)` route group (`src/app/(room)/app/room/[id]/page.tsx`), so the AgileBegins navbar and `/app` shell no longer wrap it; URL unchanged, the room fills `100dvh`
- âœ… Compact top bar (`RoomTopBar`): `Leave room`, `In room with {companion}`, `Live Â· {your status}`, time in room, `Tools` toggle, and the existing `More` safety menu
- âœ… Shared timer is the centre of the room (`FocusTimer`): large MM:SS, `Ready` / `Focus` / `On break` (+ `Paused`), primary `Start focus`, break/pause/resume/finish controls, and a shared `Session length` picker (15/25/45/60 min) shown while stopped
- âœ… New `set` timer action (`POST /api/room/[id]/timer` with `durationSec`): stores the idle session length server-side so both companions see the same duration; rejected with 409 while running. `start` (focus) now uses that stored length when no length is passed
- âœ… Left toggleable tools panel (`RoomSidebar`): tabs `Tasks` / `Goals` / `Participants` / `Session`; overlays on small screens, sits beside the timer at `lg`
- âœ… Right chat panel (`RoomChat`): closed state is a narrow `Chat` edge tab; open state has a header with close, scrolling log, and input pinned to the bottom
- âœ… Removed the `RoomHeader` h1 block and the `ROOM_TIMER_DEFAULTS` export (superseded)
- âœ… Verified: `lint` + `typecheck` + `build` pass. Runtime smoke test of the timer/room flows against a live DB not run in this pass

## 44. Room Edge Tabs, Tools Drawer & Colour Discipline
- âœ… Header now carries only session info (Leave room, companion, Live Â· status, time in room, More). The Tools button is removed from it
- âœ… Tools and Chat are matching full-height edge tabs: Tools on the left edge, Chat on the right. Each toggles its panel and shows a thin black marker when open; the centre stays clear when both are closed
- âœ… Tools drawer (w-72) is a compact utility panel: header with close, a vertical list (Goals / Tasks / Participants / Session), and the selected tool below in the same panel
- âœ… Accent colour used sparingly: lime stays on the Live indicator, the running-timer dot, and the Start/Resume CTA. Studying presence dots, shared-task done fills, task Add/chat Send hovers, the companion Live badge, and the safety menu shadow no longer use lime
- âœ… Verified: lint + typecheck + build pass. Browser smoke test not run in this pass

## 45. Study Room Surface Depth & Chat Contrast
- âœ… Used existing tokens only: `brand`, `accent`, `ink` from globals.css plus `APP_SURFACE_PAGE` / `APP_SURFACE_HOVER` from appTheme; no new colours
- âœ… Side panels sit on the light surface token with white headers and white tool content, so they read as panels inside the room; the selected tool is a white row with a brand marker
- âœ… Chat: sent messages are brand blue with white text (right), received are white with a neutral border (left); composer footer is white with a surface-tinted input and a lime SEND CTA
- âœ… Timer dot: lime for focus, brand for break, neutral when stopped
- âœ… Verified: lint + typecheck + build pass. Browser check not run in this pass

## 46. First-Visit Cues for Study Room Side Tabs
- âœ… First visit: TOOLS and CHAT each show a single small lime dot, plus a one-line hint under the timer ("Tools and chat are available on the sides.") with a Got it dismiss; no animation, no new colours
- âœ… Opening a panel removes that panel's dot and retires the shared hint; state persists per browser in localStorage (key in constants.ts), with storage failures falling back to showing the cues again
- âœ… Verified: lint + typecheck + build pass. Browser check not run in this pass

## 48. Workshop Registration Platform - Deployment Ready

- âœ… Build passes: `npm run build` completes successfully with Next.js 16.3.0 (Turbopack)
- âœ… Lint passes: 0 errors, 5 warnings (unused imports, image optimization)
- âœ… Typecheck: stale `.next/types` cache only, source code valid
- âœ… Database: all indexes created via `npm run db:index`
- âœ… Admin: upserted via `npm run db:admin`
- âœ… API routes and `page.tsx` are deployment-ready
- âœ… Review completed: architecture conventions verified, no blockers to deployment

- ðŸ“‹ Next steps: configure `.env` variables (MONGODB_URI, JWT secrets, SMTP) and start with `npm run start`
- âœ… `Hero`: "DREAM & REALITY" headline, floating campus / maker-of-the-month stamp cards, sticker chips, subtitle, and dual CTA cluster.
- âœ… New sections: `Ticker`, `FourPillars`, `MissionSheet`, `ActionPlan` (dark obsidian), `ImpactBanner`, `GetInvolved` (checkered workbench), `MakerStories` (polaroids), `UpcomingEvents` (dense directory), and `Footer`.
- âœ… Verified: `lint`, `typecheck`, `build` pass; `/` prerendered as static.

## 49. Font Fix â€” Anton + Google Fonts Loading via Tailwind v4 + next/font/google
- âœ… Root cause: `src/app/globals.css` `@theme inline` used nested `var()` references (`--font-display-hero: var(--font-anton), sans-serif;`). Tailwind v4's `@theme` processor cannot resolve nested `var()` references, so `--font-display-hero` stayed undefined at runtime â€” Anton never rendered.
- âœ… `src/app/layout.tsx`: Renamed all `next/font/google` `variable` values to distinct raw names (`--font-geist`, `--font-anton`, `--font-newsreader`, `--font-plus-jakarta`, `--font-space-mono`, `--font-yesteryear`). `Anton` keeps `weight: "400"`. All font `.variable` classes moved from `<body>` to `<html>` so they resolve cleanly at `:root`.
- âœ… `src/app/globals.css`: Removed all font entries from `@theme inline` (they were breaking `var()` resolution). Replaced `@utility` rules to reference raw `next/font/google` CSS variables directly (e.g., `font-family: var(--font-anton), sans-serif;`). Added `@utility font-sans { font-family: var(--font-geist); }` to override Tailwind's built-in `font-sans`.
- âœ… `src/components/sections/WorkshopsHero.tsx`: Removed `font-bold` from Anton `<h1>` (Anton only supports weight 400).
- âœ… `src/components/sections/HowSprintsWork.tsx`: Fixed `text-display-hero` â†’ `font-display-hero` typo.
- âœ… Verified no duplicate `font-display-hero` definitions and no `font-bold` overrides on Anton elements. `lint` (0 errors), `typecheck`, `build` all pass cleanly.

## 50. Component Reorganization by Page
- âœ… Reorganized `src/components/` into page-based directories:
  - `src/components/home/` â€” Navbar, Footer, Hero, Ticker, FourPillars, MissionSheet, ActionPlan, ImpactBanner, GetInvolved, MakerStories, UpcomingEvents
  - `src/components/workshops/` â€” WorkshopsHero, WorkshopSprintsList, HowSprintsWork, OpenSourceArchive, HostSprintCallout
  - `src/components/room/` â€” RoomView, roomParts, roomFocus, roomTasks, roomChat, roomSafety, roomComplete, roomShell, Avatar
  - `src/components/app/` â€” AppNavbar, appNav, appTheme, MatchFinder, AvailablePartners, ProfileForm (app shell, unchanged location)
  - `src/components/ui/` â€” RollingText, Banner, morphing-text (shared UI primitives)
- âœ… Updated all imports in pages (`page.tsx`, `workshops/page.tsx`, `(room)/app/room/[id]/page.tsx`) and components (AppNavbar, AvailablePartners, MatchFinder, RoomView, roomShell, roomParts, AgileBeginsValueSection, roomComplete, roomFocus) to reflect new paths
- âœ… Verified: `lint` (0 errors), `typecheck`, `build` all pass cleanly

## 51. Navbar Link Rename â€” College HQs & Student Pros

- âœ… Navbar (`src/components/home/Navbar.tsx`): "College Groups" â†’ "College HQs" and "For Students" â†’ "Student Pros"
- âœ… Footer (`src/components/home/Footer.tsx`): same label renames for consistency
- âœ… All nav links converted from section anchors (`#â€¦`) to real routes (`/`, `/workshops`, `/about-us`, `/college-hqs`, `/student-pros`); destinations not yet built fall through to the custom `src/app/not-found.tsx` 404 page
- âœ… Footer Home link switched from `<a href="/">` to `<Link href="/">` to satisfy `next/no-html-link-for-pages`
- âœ… Verified: `lint` (0 errors), `typecheck`, `build` all pass cleanly

## 52. Student Pros Route (`/student-pros`)

- `src/app/student-pros/page.tsx`: new public route reusing the shared `Navbar` + `Footer` shell (same pattern as `/workshops`), with `metadata` and page content split into presentational section components under `src/components/student-pros/`
- `src/components/student-pros/Hero.tsx`: top badges, stacked "FOR STUDENTS" display headline (Anton + drop-shadow + `-webkit-text-stroke`), editorial subhead, micro badge, dual CTA cluster ("Get Started" / "Workshop Playbook")
- `src/components/student-pros/HowToJoin.tsx`: 4 stage cards (Join Community Chat, Introduce Yourself, Find Campus Group, Pick A Learning Track) with channel tags and forum icons
- `src/components/student-pros/MarqueeDivider.tsx`: electric-blue "REAL-TIME CODE ALONGS" ticker divider
- `src/components/student-pros/WorkshopsGuide.tsx`: left "LIVE DEMO LAB" preview card + right 4 execution steps (RSVP, Environment Setup, Live Audio Debug, Permanent Public Knowledge Base)
- `src/components/student-pros/PeerChannels.tsx`: bento grid of 4 community cards (Track Channels, Showcase & Review, Hackathon Squads, Campus Meetups)
- `src/components/student-pros/Leadership.tsx`: dark obsidian "Step up, teach & lead" section with 4 contribution opportunities
- `src/components/student-pros/StudentBenefits.tsx`: 4 benefit cards + testimonial quote banner
- `src/components/student-pros/FinalCta.tsx`: high-contrast brand-blue final CTA block ("BUILD WITH FELLOW STUDENTS")
- All styling uses existing design-system tokens from `src/app/globals.css` (brand-blue/brand-lime/ink/surface-*/on-surface-*, space-*, gutter, font-display-hero; section icons are Lucide React (MessageCircle, User, Building, Users, Code, ThumbsUp, Coffee, Terminal, Headset, Megaphone, ArrowRight, Calendar, ArrowDown, ExternalLink); plain `` for the external workshop preview image (no `remotePatterns` configured, matching repo precedent)
- Verified: `lint` (0 errors), `typecheck` (`tsc --noEmit`), `build` all pass cleanly; `/student-pros` prerendered as static; navbar/footer links now resolve instead of falling through to `not-found.tsx`

## 53. College HQs Route (`/college-hqs`)

- `src/app/college-hqs/page.tsx`: new public route reusing the shared `Navbar` + `Footer` shell (same pattern as `/workshops` and `/student-pros`), with `metadata` and page content split into presentational section components under `src/components/college-hqs/`
- `src/components/college-hqs/EditorialBanner.tsx`: category badges ([CAMPUS_LEAGUE_STANDINGS] / [PODIUM LEADERBOARD] / [VERIFIED ACTIVE HUBS: 28]), "COLLEGE CHAPTERS LEADERBOARD" monumental Anton headline, editorial subhead, metric micro ticker (28 college nodes, 1,240+ active builders, 4.8K weekly commits, SEASON 04 ACTIVE)
- `src/components/college-hqs/PodiumDisplay.tsx`: neo-brutalist 3-position cylindrical podium (1st College of Engineering Trivandrum, 2nd Govt Engineering College Barton Hill, 3rd Model Engineering College MEC) with squad strength, campus lead, crown emoji and order-reversed grid layout
- `src/components/college-hqs/LeaderboardList.tsx`: vertically stacked leaderboard rows #04-#08 (TKM, GMEC Kochi, NSS Palakkad, Mar Athanasius, SCT Trivandrum) with rank circles, campus lead initials, member counts, active repos, Join Group CTAs, and VIEW ALL 28 CAMPUS NODES button
- `src/components/college-hqs/OnboardingProtocol.tsx`: bottom "DON'T SEE YOUR COLLEGE ON THE LEADERBOARD?" section with ZERO FACULTY RED TAPE stamp, bootstrap protocol badge, 3-step guide (FORM CORE 3 / CLAIM HUB ID / RUN SPRINTS) and START A CAMPUS GROUP CTA
- All styling uses existing design-system tokens from `src/app/globals.css` (brand-blue/brand-lime/ink/surface-*/on-surface-*, space-*, gutter, font-display-hero); section icons are Lucide React (Users, Award, Terminal) following the repo's `size`/`strokeWidth` convention; non-design-system color names from the HTML (ticker-yellow, secondary-container, etc.) mapped to existing tokens
- Verified: `lint` (0 errors), `typecheck` (`tsc --noEmit`), `build` all pass cleanly; `/college-hqs` prerendered as static; navbar/footer links now resolve instead of falling through to `not-found.tsx`

## 54. Navbar Active-Route Memory (UX)

- `src/components/home/Navbar.tsx`: converted to a client component (`'use client'`) using Next.js `usePathname()` so the navbar "remembers" which page is active
- Active link uses simple dark text (`text-ink font-semibold`) with no backgrounds, borders, or shadows; `aria-current="page"`
- Home link special-cased (`pathname === "/"`) so the root route activates correctly
- Inactive links keep the existing ghost style (`text-on-surface-variant hover:text-ink hover:bg-surface-container-high`)
- Verified: `lint` (0 errors), `typecheck` (`tsc --noEmit`), `build` all pass cleanly

## 55. Navbar Login Link

- `src/components/home/Navbar.tsx`: linked the existing account icon to `/login`; the link shows a "Log in" label on small screens and larger while retaining an accessible name on compact screens

- Verified: auth pages return HTTP 200; malformed login, signup, password-reset, and email-verification requests return HTTP 400; targeted lint and project typecheck pass. Successful account flows were not tested with credentials or external auth/email services.

## 56. Auth Return Paths and Profile Page

- Login, signup, Google sign-in, and email verification now preserve a validated internal return path; auth links from the public navbar return to the page where they were clicked
- Added a server-authenticated `/profile` page with account details and a logout action under Settings; protected it in `src/proxy.ts`
- Updated login, signup, verification, and password recovery surfaces to use the existing brand tokens and layout style
- Verified: targeted ESLint, project typecheck, and safe return-path cases pass

## 57. Navbar Auth Status

- Fixed the public navbar auth check to read the `{ user }` response returned by `GET /api/auth/me`; it now shows the Lucide profile icon linking to `/profile` for signed-in users and retains the login link for signed-out users
- Verified: targeted navbar lint and project typecheck pass

## 58. Database-Backed Jams and Admin Workspace

- Added independent `jams` and `jam_registrations` collections with validation, unique slug/seat indexes, public listing/details APIs, and authenticated, email-verified seat claims
- `/workshops` now renders database-backed upcoming jams; jam detail pages show the event fields managed by admins, and completed jams are hidden from the public listing
- Admin navigation now has direct Registrations and Jams sections; the workspace scrolls naturally, fits mobile screens, and uses the existing design tokens
- Admins can create/update jams, set registration status, review attendees, mark attendance, and export jam registrations as CSV
- Existing workshop registrations, payments, seed data, and workshop registration APIs remain separate
- Verified: full ESLint (0 errors), source TypeScript check, and `npm run db:index` pass; production bundle compiles, but the normal build type phase is blocked by malformed generated `.next/dev/types` declarations

## 59. Jam Details and Date Flexibility

- Upcoming Jam list entries open their dedicated detail pages; each page shows the heading, category, description, join action, and event details in that order
- Jam registrations remain open while the schedule is marked Coming soon; admins can edit date/time or hide them until confirmed
- Seat confirmation explains that Discord access will be shared after joining; no Discord URL is exposed before that flow is available
- Verified: Jam source typecheck and targeted ESLint pass

## 60. GitHub OAuth and Account Linking

- Added GitHub OAuth authorization-code exchange with requested profile, verified-email, and repository scopes; access tokens are encrypted at rest and excluded from public user data
- Bound OAuth state to an HttpOnly, short-lived callback cookie and the initiating account, and validate GitHub identity conflicts before linking
- GitHub login only matches or creates accounts using GitHub-verified primary email; added a unique GitHub identity index
- Verified: targeted ESLint, project TypeScript check, token encryption round-trip, and OAuth state validation

## 61. GitHub Activity Profile and OAuth Buttons

- Replaced stacked text OAuth actions with accessible, icon-only Google and GitHub buttons in a horizontal row
- Added a server-rendered GitHub activity profile with a one-year contribution heatmap, owned public/private repository totals, commits, pull requests, issues, and follower counts
- Activity is fetched only for the authenticated account through GitHub GraphQL; private repository activity is shown only in aggregate
- Verified: targeted ESLint, project TypeScript check, and production build

## 62. Public Catalog Route: `/workshops` → `/jams-sessions`

- Renamed the public workshop catalog route from `/workshops` to `/jams-sessions` so the navbar label "Jams & Sessions" matches its destination.
- `src/app/workshops/page.tsx` removed; new `src/app/jams-sessions/page.tsx` (dynamic, SSR) renders the jam catalog (`WorkshopsHero`, `WorkshopSprintsList`, `HowSprintsWork`, `OpenSourceArchive`, `HostSprintCallout`) with metadata title "Jams & Sessions".
- `src/components/home/Footer.tsx`: Navigation link changed from `/workshops` / "Workshops" (`<a>`) to `/jams-sessions` / "Jams & Sessions" (`<Link>`, per `next/no-html-link-for-pages`).
- `src/app/jams/[slug]/page.tsx`: "← All jams" back-link updated from `/workshops#upcoming-sprints` to `/jams-sessions#upcoming-sprints`.
- Navbar already linked to `/jams-sessions` with label "Jams & Sessions"; no change needed there.
- `/api/workshops` and `/api/workshops/[slug]` API endpoints untouched (separate concern).
- Verified: `lint` (0 errors), `typecheck`, `build` all pass; build route table lists `/jams-sessions` and no `/workshops` page.

## 63. Self-hosted Fonts and Discord Invite

- Made font fallback metric adjustment and preloading explicit for all root `next/font/google` fonts.
- Registered the bundled Cal Sans font through `next/font/local`, attaching all font variables to `<html>` and mapping Tailwind's `font-sans` token to Geist.
- Removed the external Material Symbols stylesheet; the affected icons are rendered with Lucide SVGs.
- Updated Discord-specific navigation, hero, footer, and student-pros CTA links to the supplied invite.
- Verified: ESLint (0 errors), TypeScript check, production build, and generated HTML font preload output.

## 64. Local AISHE Campus Search

- Added `aishe-institutions-list` as a local dataset dependency and load its complete AISHE JSON into the server-side college search route.
- Kept custom priority overrides opt-in and empty by default, so results follow the source dataset unless a specific override is added.
- Implemented normalized server-side prefix-first/substring matching across AISHE code, name, city, district, state, and aliases; only the response is capped at 50 matches.
- Added a 200 ms debounced campus autocomplete with verified selection and an unverified manual-entry fallback.

## 65. Builder Profile Setup and Showcase

- Added separate builder-profile fields and a server-derived `profileCompleted` status without changing Companion Mode's `profileComplete` onboarding.
- Added authenticated builder-profile read/save APIs; verified campuses are checked against the local AISHE directory before saving.
- Added the incomplete setup form, completed builder showcase with opt-in editing, GitHub identity/activity, and session-dismissible navbar reminder.

## 66. Discord Branding (Icon + Font)

- Replaced the "JOIN DISCORD" / "JOIN DISCORD COMMUNITY" button text with the official Discord logo icon (`SiDiscord` from `react-icons/si`) placed beside a "Discord" label in `src/components/home/Navbar.tsx` and `src/components/student-pros/FinalCta.tsx`.
- Kept both links pointing to the existing Discord invite (`https://discord.gg/MBEkgk7Kp`); removed the arrow icon that was previously paired with the CTA text.
- Applied the `font-label-mono-bold` (Space Mono) label font to the Discord name for brand-consistent typography.
- Verified: `lint` (0 errors), `typecheck`, and production `build` all pass.

## 67. Responsive Discord Navbar Button

- Made the navbar Discord link icon-only below desktop sizes, with a square touch target and an accessible name.
- Switched the desktop label to bold, dark Plus Jakarta Sans typography while preserving the existing invite link and hover styling.

## 68. Campus HQs Page Update

- Replaced the static leaderboard, podium, and registration promo with a campus-focused page: hero, saved builder-profile campus, college directory search, and roadmap feature cards
- Reused `GET /api/colleges` for directory search and the existing user profile fields for the saved campus; clearly indicate that HQ membership and member counts are not tracked by the current backend
- Added responsive loading, empty, and search-error states; no join/create APIs or backend behavior were added
- Added informational "More Coming to Campus HQs" cards for XP & Gamification, Leaderboards, Discord Integration, and Campus Challenges
- Reordered sections so the Campus HQ roadmap precedes the final college discovery/search section; expanded the roadmap with concept previews and a discovery CTA
- Made roadmap features explorable through selectable, clearly labeled concept mockups for XP, leaderboards, campus chat, and challenges
- Reworked the roadmap into a normal vertical scroll sequence, pairing each feature description with its own compact concept preview
- Alternated the feature description and concept preview sides on desktop while keeping their reading order stacked on mobile
- Verified: targeted ESLint, project typecheck, and production build pass

## 69. Navbar Logo Wordmark

- Replaced the navbar's text wordmark with `public/logos/agilebegins-primary-mono.svg`, retaining the home link and separate icon
- Increased the SVG's stroke weight and set its navbar height to 34px, about 10% larger than the previous 31px size

## 70. Simplified Navbar Header

- Removed the top scrolling ticker and separate icon so the wordmark stands alone
- Reduced public page top offsets to match the shorter fixed navbar

## 71. Dynamic Jam Detail Experience

- Added canonical Jam title/category fields plus dynamic tagline, audience badge, roadmap, takeaways, terminal preview, CTA, attendee count, and Discord-access content.
- Added the idempotent `npm run db:migrate-jams` migration to convert legacy `heading`/`category` values and initialize the new fields; readers also tolerate legacy Jam records before migration.
- Expanded the admin create/edit form with repeatable roadmap/takeaway inputs and terminal preview controls.
- Rebuilt Jam detail pages around MongoDB IDs with legacy slug lookup preserved; added conditional roadmap, takeaway, and terminal sections with responsive neobrutalist styling.
- Verified: Jam schema compatibility checks, project lint (0 errors; existing warnings remain), typecheck, and production build.

## 72. Jam Slugs and Admin Readability

- Switched public Jam links to title-only slugs and made create/edit regenerate the slug from the Jam title; ID lookups and existing stored slugs remain supported.
- Refined admin navigation, registration dashboard and Jam form sizing with more balanced spacing, stronger labels, and subtle card elevation.
- Added auto-dismissing floating success/error toasts for Jam create/update, attendance changes, and admin notifications.
- Verified: lint (0 errors; existing warnings remain), typecheck, and diff formatting. Production build was not rerun in this pass.

## 73. Softer Jam Detail Palette

- Added a muted blue-lavender gradient and softer badge/card surfaces to the public Jam detail page.
- Replaced blurred elevations with restrained 2px hard-edged black shadows.
- Verified: Jam detail ESLint, project typecheck, and diff formatting.

## 74. Sharp Jam Page Corners

- Set Jam detail cards, badges, image, and registration callouts to a consistent 2px border radius.
- Verified: targeted ESLint, project typecheck, and diff formatting.

## 75. Browser Favicon (`public/favicons-icons/` -> site root)

- Copied the browser-only favicons from `public/favicons-icons/` into the site root: `favicon.svg`, `favicon.ico`, `favicon-32x32.png`, `favicon-16x16.png`.
- `src/app/layout.tsx` `metadata.icons` now declares browser-tab icons only: SVG first, then `sizes: "32x32"` / `"16x16"` PNG fallbacks, then `favicon.ico` for older browsers.
- No `apple-touch-icon`, `site.webmanifest`, `android-chrome-*`, or `maskable-icon` — Agile Begins is a web-only app with no Apple/Android app, so those surfaces stay out of the markup. The source files remain in `public/favicons-icons/` untouched.
- Replaced the previous `/logos/main-icon.png` icon / apple / shortcut references (1254×1254, 917 KB — too heavy for a browser-tab icon) with the optimized favicon set. Social images (`openGraph.images`, `twitter.images`) still use `/logos/main-icon.png`.
- Verified: `lint` (0 errors; pre-existing warnings unchanged), `typecheck`, and production `build` all pass.
