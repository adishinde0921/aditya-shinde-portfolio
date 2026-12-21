# Aditya Shinde — Portfolio

React + Vite + Tailwind CSS + Motion. This is the updated source for the existing portfolio, not a separate website.

- Live portfolio: https://aditya-shinde-portfolio-omega.vercel.app/
- Existing repository: https://github.com/adishinde0921/aditya-shinde-portfolio

## Local development (Windows PowerShell / macOS / Linux)

Use Node.js 22.12+ (or Node.js 24 LTS) and npm.

```sh
npm ci
npm run dev
```

Open the URL displayed by Vite.

## Activate real contact form delivery (one-time owner setup)

The form uses Formspree; it sends asynchronously and does not require a custom domain, separate database or Gmail compose window. **Email delivery requires a real Formspree form ID and a verified destination email.** No credentials or fake endpoint ID are bundled.

1. Go to https://formspree.io/ and sign in/create an account as the owner.
2. Verify `adishinde0921@gmail.com` in your account.
3. Create a form named **Portfolio Contact**. In its Workflow, add/confirm the Email action and select the verified address `adishinde0921@gmail.com`.
4. Copy the form ID from the endpoint, e.g. in `https://formspree.io/f/FORM_ID` the ID is the final segment. Use your real ID only.
5. For local testing, copy `.env.example` to `.env.local`, put your real ID after `VITE_FORMSPREE_FORM_ID=`, and restart Vite.
6. In the existing Vercel project: Settings → Environment Variables → add `VITE_FORMSPREE_FORM_ID` with the real ID as its value. Select Production and Preview if you will use preview deployments.
7. Deploy again; Vite embeds this public form ID at build time. Do not set any private API key in a variable prefixed with `VITE_`.
8. Send one genuine test message from the preview, verify it appears in Formspree submissions, and confirm the owner receives the notification. Check spam if necessary. Verify Reply goes to the actual sender. Do not use a fake ID in production.

Provider-side spam filtering and a honeypot are used; check Formspree settings/limits and enable additional restrictions as appropriate. The visitor's name, email, subject and message are processed by Formspree. If the provider is not configured or rejects a submission, the site does not falsely report success and offers an explicit email-client alternative. There is no guarantee of email delivery until owner activation and a successful real test.

Official help:
- https://help.formspree.io/articles/working-with-react/building-a-form-with-javascript/
- https://help.formspree.io/articles/form-and-project-settings/changing-a-form-email-address/
- https://help.formspree.io/articles/building-your-form/honeypot-spam-filtering/
- https://vercel.com/docs/environment-variables/managing-environment-variables

## Verify

```sh
npm run lint
npm test
npm run build
npm run preview
```

Automated tests use a mocked provider; no email is sent by tests.

## Update the existing GitHub project safely

The ZIP contains only source code and necessary public assets, not `.git`, `node_modules`, `dist` or real environment files. **Do not initialize a new Git repository or create a second Vercel site.**

1. Back up your current local project or use a fresh clone:
   ```powershell
   git clone https://github.com/adishinde0921/aditya-shinde-portfolio.git
   cd aditya-shinde-portfolio
   git status
   git switch -c portfolio-improvements
   ```
2. Extract the updated ZIP into a separate folder. Copy the **contents** of its `aditya-portfolio` folder into this clone (overwrite matching files, including hidden config files). Do NOT copy over/remove the clone's `.git` folder. The update contains all original public images and resume.
3. Configure local Formspree ID as described above, then run `npm ci`, `npm test`, `npm run lint`, `npm run build`; use `npm run dev` to review on your laptop.
4. Inspect changes:
   ```powershell
   git status
   git diff --stat
   git diff -- .gitignore
   ```
5. Commit and push the preview branch:
   ```powershell
   git add .
   git status
   git commit -m "Fix contact form and mobile portfolio responsiveness"
   git push -u origin portfolio-improvements
   ```
6. In Vercel, confirm this repository is still connected and that the preview deployment succeeds. Open preview on your phone and desktop; test contact email delivery and CV download.
7. In GitHub, open a Pull Request from `portfolio-improvements` into `main`, inspect changes, and merge only after testing. If Vercel is configured to deploy `main` as production, this will update the existing live domain automatically.
8. Check the existing URL and the production deployment status. If needed, use Vercel's available rollback options or revert the merged commit via GitHub. Do not force-push.

Do not commit `.env.local`, any API keys, account passwords, or build outputs. The public Formspree ID is not a secret, but store it as project configuration as above.

## Design decision

The original black/bronze theme, personal copy, portraits, projects and links remain. No star rating or public like counter was added: an unverified/fake or browser-only aggregate would not give recruiters meaningful information, and a durable counter would require a backend and abuse prevention. No external GitHub/Vercel project has been altered by this update.
