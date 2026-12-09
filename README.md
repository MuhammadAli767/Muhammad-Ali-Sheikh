# Muhammad Ali Sheikh portfolio

## Local development

Use Node.js 22.12+ and pnpm. From this folder, run:

```powershell
pnpm install
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173) or the `Local` URL Vite prints. Press `Ctrl+C` to stop the server. If PowerShell cannot find pnpm and npm is available, run `npm install -g pnpm` once, then reopen PowerShell.

Run `pnpm build` for a production build. Deploy the `dist` folder to a static host, or run `pnpm preview` to check it locally.

## Contact and CV

The GitHub Pages and Netlify versions both submit to `netlify/functions/contact.mjs` on the production Netlify site. That function validates the request and forwards it to the Netlify Forms definition in `public/contact-form.html`. Netlify sends email notifications for verified `portfolio-contact` submissions. Keep form detection enabled, keep the notification recipient configured, and include the `netlify/functions` directory when deploying to Netlify. The send endpoint accepts requests from the two production origins.

`netlify/functions/submission-created.mjs` sends a confirmation email to the submitter after Netlify verifies the submission. Set `CONTACT_GMAIL_APP_PASSWORD` in Netlify as a secret available to production Functions. Use a Gmail App Password for the portfolio sender account. Netlify Blobs records submission IDs to avoid sending the same confirmation twice.

The Download CV button serves `public/Muhammad Ali Sheikh CV.pdf`. To update the CV, replace that PDF using the same filename and rebuild. For a different filename, update the CV URL in `src/data.ts` or set `VITE_CV_PATH` in `.env.local`.

Keep browser-facing files in `public/`, including the PDF, `mark.svg`, and `artwork/`. Keep the React code in `src/` and the package, lockfile, and TypeScript configuration in the project root. The build generates `dist/`, and the package manager creates `node_modules/`.

Set `VITE_SITE_URL` at build time to give the Open Graph preview an absolute origin.

## Visual assets

The supplied portrait is served as WebP at two widths. The seven project images in `public/artwork` were created with built-in ImageGen. They are light interface mockups based on the project descriptions.

### Shared ImageGen prompt

> Landscape 3:2 editorial software product mockup for a light-mode professional portfolio. One clearly recognizable front-facing product scene centered within safe margins, balanced composition and high clarity. Matte solid pale cool-gray-blue background (#e4eaf3), warm white (#fcfbf7) main interface surfaces, deep navy ink (#182b4a) and quiet denim-blue (#41648f) details. Clean modern enterprise software UI with subtle borders, avoid ornamental decorations. Small simplified text strokes and short generic UI elements only, no giant titles, no names, no logos. No perspective tilt, no black surfaces, no gradient, no glow, no violet, no green, no cyan, no teal, no gold. This is an illustrative software concept, not a real product screenshot.

The subject appended to each prompt was:

- **chase** — An enterprise operations web app showing a sidebar, a large task schedule board with clean blue task bars and pale gray rows, alongside an inspection checklist.
- **server** — A developer console with a short code pane, two understated execution controls, and a tidy tabular results pane with subtle blue row highlights.
- **assistant** — An enterprise assistant app with alternating conversation blocks, two compact document source cards and a restrained input field.
- **sharepoint** — A document and image workspace with a navigation sidebar, two rows of compact file cards and a few light neutral architecture photos embedded as thumbnails.
- **analytics** — A business intelligence application with a restrained navy and denim bar chart, thin dark-blue trend line, pale white comparison table and a few summary cards.
- **web** — A desktop browser and a small tablet showing a refined responsive website with cream content blocks, a deep navy hero panel and white navigation.
- **mobile** — Two modern phone frames with white interface screens, one with a workflow list view, another with a compact metrics and detail view.
