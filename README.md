# LSSC – Industry Demand Registration Portal

A Next.js 15 web portal for the **Leather Sector Skill Council (LSSC)** that replaces the
paper *Manpower Requirement Form (MRF)*.

- **Public users** get only the landing page and the 7-step registration wizard.
- **The analytics dashboard is admin-only**, protected by a login and route middleware.
- **Registrations are stored in a Google Form** (a Zoho Forms variant is documented below),
  so you don't need to run a database.

---

## 1. Quick start

```bash
# 1. Install dependencies
npm install

# 2. Create your environment file
cp .env.local.example .env.local
#    then edit .env.local (see sections 2 & 3)

# 3. Run in development
npm run dev
# open http://localhost:3000

# Build for production
npm run build && npm start
```

### Pages

| Path                 | Access  | Purpose                                   |
|----------------------|---------|-------------------------------------------|
| `/`                  | Public  | Landing page                              |
| `/register`          | Public  | 7-step manpower requirement wizard        |
| `/admin/login`       | Public  | Admin sign-in                             |
| `/admin/dashboard`   | **Admin only** | Analytics dashboard (charts, tables) |

Anyone visiting `/admin/dashboard` without a valid session is redirected to `/admin/login`
by `src/middleware.js`.

---

## 2. Admin login

Set these in `.env.local`:

```
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your-strong-password
ADMIN_SESSION_TOKEN=some-long-random-string
```

- The login API (`/api/admin/login`) checks the username/password and, on success, sets an
  `httpOnly` cookie whose value equals `ADMIN_SESSION_TOKEN`.
- The middleware validates that cookie for every `/admin/dashboard` request.
- Logout (`/api/admin/logout`) clears the cookie.

> This is a lightweight single-admin gate suitable for an internal tool. For multiple admins,
> password reset, or higher security, swap it for a real auth provider (e.g. NextAuth / Auth.js,
> Clerk, or Supabase Auth). The seams are small — only the two API routes and the middleware.

---

## 3. Where registrations are stored (Google Form)

The wizard POSTs to `/api/submit`, which forwards the data **server-side** to your Google Form.
Because it runs on the server, there are no CORS issues and your entry IDs stay private.

### Set it up

1. Create a **Google Form** with one field per portal field you want to keep
   (Company, State, Contact, Mobile, Email, GST, Total Required, a long-answer field for the
   Manpower table, etc.). Link it to a Google Sheet ("Responses" → green Sheets icon).

2. Get the **form ID** from the form's URL:
   `https://docs.google.com/forms/d/e/FORM_ID/viewform` → copy `FORM_ID` into `GOOGLE_FORM_ID`.

3. Get each field's **entry ID**:
   - Open the live form → **⋮ menu → Get pre-filled link**.
   - Fill dummy values, click **Get link**, copy it.
   - The link contains `entry.1234567=...` pairs — each number is a field's entry ID.

4. Put the mapping in `GOOGLE_FORM_ENTRIES` as **single-line JSON**, keys = portal field names,
   values = `entry.XXXX`:

   ```
   GOOGLE_FORM_ENTRIES={"company":"entry.111","state":"entry.222","contact":"entry.333","mobile":"entry.444","email":"entry.555","gst":"entry.666","totalRequired":"entry.777","manpower":"entry.888","benefits":"entry.999","accommodation":"entry.1010","submittedAt":"entry.1111"}
   ```

   Portal field names available to map: `company, unit, state, district, industryType,
   factorySize, gst, registration, address, contact, designation, mobile, email, website,
   manpower, totalRequired, deploymentDate, employmentNature, qualifications, provides,
   trainingDuration, languages, certification, skillRequirements, salaryUnskilled, salarySemi,
   salarySkilled, benefits, accommodation, welfare, workingHours, shift, weeklyOff, leavePolicy,
   conditions, welfarePrograms, submittedAt`.

   The `manpower` table (a repeating list) is flattened to a readable multi-line string, and any
   multi-select array (benefits, qualifications, …) is joined with commas — map each to a
   **long-answer** Google Form question.

> **No form configured yet?** If `GOOGLE_FORM_ID` is empty, `/api/submit` still returns success
> and logs the submission to the server console, so you can develop the UI before wiring the form.

### Using Zoho Forms instead

Two options:

- **Simplest:** in your Zoho Form, use **Share → Embed** and drop the Zoho iframe into
  `src/components/Wizard.jsx` (replace the wizard steps), or link out to the hosted Zoho form.
- **Keep this wizard:** in `src/app/api/submit/route.js`, replace the Google `fetch` with a POST
  to your Zoho form's public submission URL (Zoho **Integrations → WebHook**, or the form's
  `formperma` action URL) and map fields to Zoho's field link-names instead of `entry.XXXX`.
  The rest of the app is unchanged.

---

## 4. Project structure

```
src/
├── app/
│   ├── layout.jsx                # root layout + fonts
│   ├── globals.css
│   ├── page.jsx                  # /            (public landing)
│   ├── register/page.jsx         # /register    (public wizard)
│   ├── admin/
│   │   ├── login/page.jsx        # /admin/login
│   │   └── dashboard/page.jsx    # /admin/dashboard  (gated)
│   └── api/
│       ├── submit/route.js       # forwards registrations to Google/Zoho
│       └── admin/
│           ├── login/route.js
│           └── logout/route.js
├── components/
│   ├── ui.jsx                    # shared design-system atoms
│   ├── Nav.jsx  Footer.jsx
│   ├── Landing.jsx
│   ├── Wizard.jsx  ManpowerTable.jsx
│   ├── LoginForm.jsx
│   └── DashboardView.jsx
├── lib/
│   ├── theme.js                  # brand colours / shared styles
│   └── constants.js              # job roles, steps, demo chart data
└── middleware.js                 # protects /admin/dashboard
```

## 5. Notes

- Dashboard figures are demo data in `src/lib/constants.js`. To show real numbers, read your
  Google Sheet (via the Google Sheets API or a published-CSV fetch) inside
  `src/app/admin/dashboard/page.jsx` and pass the data to `DashboardView`.
- Brand palette: primary `#005BAC`, accent `#F58220`. Change once in `src/lib/theme.js`.
- Fonts (Plus Jakarta Sans + Inter) load from Google Fonts in `globals.css`.

© 2026 Leather Sector Skill Council (LSSC).
