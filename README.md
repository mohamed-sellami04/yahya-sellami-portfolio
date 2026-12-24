# Mohamed Yahya Sellami — Portfolio

A complete, editable React + Vite + Tailwind CSS portfolio focused on software development, embedded systems, IoT, and the real-world BlueBox Smart Irrigation System.

## Quick start

Install Node.js 22.12 or newer. Open a terminal inside this project, then run:

```bash
npm install
npm run dev
```

Open the local address printed by Vite, usually `http://localhost:5173`. Keep the terminal running. Stop the development server with `Ctrl+C`.

For a production build and a local production preview:

```bash
npm run build
npm run preview
```

The deployable website is generated in `dist/`. Do not open `index.html` by double-clicking it; use the development or preview server.

## Visual concept

A dark, technical design with teal and blue accents, a subtle grid background, and monospace labels. Dark is the default; the sun/moon button switches to a light theme, and the choice is remembered. All colours are theme variables at the top of `src/styles.css`, so both themes stay consistent.

Typography: **Space Grotesk** for headings, **Inter** for body copy, and **IBM Plex Mono** for technical labels. Fonts are bundled and served locally through `@fontsource`; no Google Fonts request is made when viewing the site.

Page order: Home, About, Projects, Experience, Skills, Education, Contact, Footer. Projects are shown as a card grid with domain filters (All, Web, Mobile, Embedded & IoT, AI); each card opens a full case study in an overlay. A case study can be linked directly, for example `#project-bluebox` or `#project-hand-led-wifi`. The navigation stays visible and adapts to smaller screens. Motion respects reduced-motion preferences, and Arabic is laid out right to left.

## Complete project structure

```text
yahya-sellami-portfolio/
  .env.example
  .gitignore
  index.html
  package.json
  package-lock.json
  vite.config.js
  README.md
  public/
    favicon.svg
    cv/
      Mohamed-Yahya-Sellami-CV.pdf
    images/
      README.md
      bluebox/
        .gitkeep
  src/
    main.jsx
    App.jsx
    styles.css
    data/
      portfolio.js
    hooks/
      useActiveSection.js
    lib/
      utils.js
    components/
      Navbar.jsx
      Hero.jsx
      About.jsx
      Projects.jsx
      ProjectModal.jsx
      BlueboxCaseStudy.jsx
      SecomeCaseStudy.jsx
      ProjectCaseStudy.jsx
      ProjectGallery.jsx
      Experience.jsx
      Skills.jsx
      Education.jsx
      Contact.jsx
      Footer.jsx
      SystemDiagram.jsx
      ui.jsx
```

The hosted editing checkout also has a Sites-managed `.openai/hosting.json`. It is intentionally excluded from the portable source ZIP. The ZIP does not need it to install, run, build, or deploy on a static host.

## Component architecture

| Component / file     | Responsibility                                                                  |
| -------------------- | ------------------------------------------------------------------------------- |
| `App.jsx`            | Semantic page structure and section order                                       |
| `Navbar.jsx`         | Sticky navigation, active section, language, theme toggle, mobile menu          |
| `Hero.jsx`           | Introduction, profile code card, stats, actions, contact icons                  |
| `About.jsx`          | Portrait, profile summary, three focus areas, availability                      |
| `Projects.jsx`       | Project cards with domain filter tabs; opens case studies                        |
| `ProjectModal.jsx`   | Case-study overlay (Escape / click outside to close, focus kept inside)          |
| `BlueboxCaseStudy.jsx` | BlueBox case study content, the featured cross-domain project                 |
| `SecomeCaseStudy.jsx` | SECOME commercial management case study content                                 |
| `ProjectCaseStudy.jsx` | Case study for each project in `additionalProjects` (video, images, gallery)  |
| `ProjectGallery.jsx` | Screenshot galleries and the full-screen image viewer                           |
| `Experience.jsx`     | Internships and community roles as a vertical timeline                          |
| `Skills.jsx`         | Skill categories without invented proficiency scores                            |
| `Education.jsx`      | Bachelor’s and current evening engineering studies                              |
| `Contact.jsx`        | Form validation, copying a draft, mailto mode, optional hosted form delivery    |
| `Footer.jsx`         | Identity, copyright, links, return to top                                       |
| `SystemDiagram.jsx`  | Interactive BlueBox architecture diagram (not currently placed on the page)     |
| `ui.jsx`             | Reusable buttons, icons, tags, social links, section headings, reveal animation |
| `data/portfolio.js`  | Personal details, skills, timeline, project content, image paths                |
| `styles.css`         | Theme variables (dark and light), component styles, responsive and RTL rules    |

## 1. Personal details and social links

Open `src/data/portfolio.js` and edit `profile`:

```js
export const profile = {
  name: "Mohamed Yahya Sellami",
  shortName: "Mohamed Yahya Sellami",
  title: "Junior Full-Stack & IoT Developer | Software Testing",
  location: "Sfax, Tunisia",
  availability: "Open to full-time opportunities",
  email: "sellamimohamedyahya4@gmail.com",
  phone: "+216 50339160",
  linkedin: "https://www.linkedin.com/in/mohamed-yahya-sellami-7b12562b7/",
  github: "https://github.com/mohamed-sellami04",
  photo: "images/profile.jpg",
  cv: "cv/Mohamed-Yahya-Sellami-CV.pdf",
  cvDownloadName: "Mohamed_Yahya_Sellami_CV.pdf",
};
```

The email, international phone number, LinkedIn URL, GitHub URL, and portrait are configured from the supplied CV and image. Update these fields in `profile` when your public contact details change.

The experience, education, project, language, and association details are based on the supplied CV. Review them for accuracy when updating your CV; no dates or project links should be added unless they are verified.

## 2. Current CV PDF

The CV is served from:

```text
public/cv/Mohamed-Yahya-Sellami-CV.pdf
```

All Download CV buttons link to this file and save it as `Mohamed_Yahya_Sellami_CV.pdf`. To use another file, update `profile.cv` and `profile.cvDownloadName` in `src/data/portfolio.js`.

The PDF is built from `cv/cv.html` (with the photo in `cv/photo.png` and the DejaVu Sans fonts in `cv/fonts/`). To change the CV, edit `cv/cv.html`, then run:

```bash
npm run cv
```

This prints the page to the PDF with Google Chrome (set `CHROME_PATH` if Chrome is installed somewhere unusual). Keep the CV on one A4 page: if text gets cut off at the bottom, lower `--k` at the top of `cv/cv.html` a little. The PDF is not regenerated when you edit the website itself.

## 3. Profile photo

The supplied portrait is stored at `public/images/profile.jpg` and is already configured. To replace it, overwrite that file or add another image under `public/images/` and update `profile.photo` in `src/data/portfolio.js`:

```js
photo: 'images/profile.jpg',
```

Use a sharp portrait of about 800 × 1000 pixels. WebP or a compressed JPEG is suitable. Set `profile.photo` to an empty string to show the designed MYS initials panel instead. To adjust the crop, edit `.profile-photo` in `src/styles.css`.

## 4. BlueBox project gallery

BlueBox overview images live in `public/images/bluebox/` and are listed in `bluebox.screenshots` in `src/data/portfolio.js`. System-flow diagrams use `bluebox.architectureDiagrams`; mobile app captures use `bluebox.mobileScreenshots`; embedded controller captures live in `public/images/bluebox/embedded/` and use `bluebox.embeddedScreenshots`. The mobile app and embedded screen albums expand below the overview gallery. Selecting a thumbnail opens the image viewer; use its arrows or the keyboard arrow keys to browse, and press Escape to close it. WebP is recommended for new screenshots to keep the gallery light. Write useful alt text and captions, and only add images that are safe to share. The page’s simple sprout icon is a category illustration, not a reproduction of the BlueBox logo; replace it with your genuine logo if desired.

## 5. Add a project

Projects are grouped by domain. The domains are listed in `projectDomains` in `src/data/portfolio.js` (`web`, `mobile`, `embedded`, `ai`); add an entry there to create a new group. Each project appears under its domain filter. BlueBox is the featured card because it covers all three domains.

Add a project to `additionalProjects` in `src/data/portfolio.js` and set its `domain`:

```js
{
  id: 'my-project',
  domain: 'web', // 'web', 'mobile', 'embedded', or 'ai' — or domains: ['embedded', 'ai']
  type: 'Full-stack development',
  title: 'Your real project title',
  description: 'The problem, what you built, and your contribution.',
  icon: 'PanelsTopLeft',
  status: 'project',
  technologies: ['React', 'Spring Boot', 'PostgreSQL'],
  url: 'https://YOUR_REAL_PROJECT_OR_REPOSITORY_URL',
  // Optional: videos: [{ src: 'vedio/demo.mp4', label: 'Demo video', caption: 'What the video shows', width: 1280, height: 720 }],
}
```

Optional fields for a fuller case study (see the `rivo` entry for an example): `status: 'in-progress'` shows an "In progress" badge; `steps` (How it works), `features`, `stack` (groups of `{ label, items }`), `challenges` (`{ title, text }`), `testing`, `learned`, and `nextSteps`. Each section appears only when its field is set. A `cover` can also have a `srcLight` image for the light theme.

Cards appear in the order of the `projects` list in `src/components/Projects.jsx` (BlueBox, SECOME, then `additionalProjects` in file order). The card cover is the first image or screenshot; for a video, add a `poster` image. New text is shown in English until you add French and Arabic entries in `src/i18n.jsx`.

Keep `status: 'placeholder'` until you have real work to present. No fake projects are presented as completed.

## 6. Contact form delivery

On the deployed Netlify site, the contact form submits to Netlify Forms. The project includes the static form markup Netlify needs to detect this React form. To receive each submission by email:

1. In the Netlify site dashboard, open **Forms** and enable form detection.
2. Deploy or redeploy the site so Netlify can detect the `contact` form.
3. Open **Forms → Submission notifications**, add an email notification, and set its recipient to the address in `profile.email` in `src/data/portfolio.js`.

The submitted `email` field is included as the reply-to address. Configure the notification in Netlify; the site code cannot access your account or inbox settings. Test the live form after setup. During local development, the form opens a prefilled email draft instead of sending a Netlify submission.

For a different hosting provider or delivery service, set the optional `VITE_CONTACT_FORM_ENDPOINT` in `.env.local` and in the deployment build environment. It must accept JSON fields `name`, `email`, `subject`, `message`, and `_gotcha`. Never put API secrets in `VITE_` variables because Vite exposes them in browser code.

## 7. Deploy the portfolio

This is a static frontend. It does not require a Node.js process on your production server.

### Static hosts, including Netlify, Vercel, and Cloudflare Pages

1. Put the project in your Git repository, or choose your provider’s supported static upload workflow.
2. Select the Vite/static-site preset when available.
3. Use `npm run build` as the build command.
4. Use `dist` as the output directory.
5. Use Node.js 22.12 or newer in the build environment.
6. For Netlify Forms, enable form detection and configure an email notification as described above. Set `VITE_CONTACT_FORM_ENDPOINT` only if using a separate delivery service.
7. Deploy and verify the CV download, images, contact method, and social URLs on the deployed page.

For a manual upload, run `npm run build` locally and upload the **contents** of `dist/`. Do not upload `src/` or `node_modules/` as the public website.

### OVH / Nginx

Run `npm run build`, then copy the contents of `dist/` to a **separate portfolio directory or container** on your VPS and point the portfolio domain/subdomain to it. Keep this separate from the existing BlueBox company website.

Example Nginx configuration (replace the domain and root with your own values):

```nginx
server {
    listen 80;
    server_name portfolio.your-domain.com;
    root /var/www/yahya-portfolio;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

Configure HTTPS using your usual hosting setup. This single-page site uses section anchors rather than client-side routes, so a route fallback is unnecessary. The Vite config uses relative asset paths (`base: './'`), and the configured CV/images use `BASE_URL`, allowing deployment under a subfolder as well.

### GitHub Pages

Use the GitHub Pages GitHub Actions workflow described in the official Vite deployment guide below. Its artifact must contain `dist/`. Relative assets are already configured, and navigation uses same-page anchors.

## Accessibility, performance, and SEO

- Semantic header, navigation, main, sections, headings, and footer.
- One descriptive H1 and a logical heading hierarchy.
- Skip link, visible focus indicators, labeled fields, and keyboard-operable diagram and navigation.
- Native email/required-field validation, message length limits, and live form feedback.
- Reduced-motion support; page content remains visible if IntersectionObserver is unavailable.
- Responsive CSS at desktop, tablet, and mobile widths; no heavy animation library.
- Local fonts, tree-shaken icon imports, and lazy-loaded project images.
- A custom favicon and meaningful title, description, and text Open Graph metadata.

This is a client-rendered React application. Search engines that execute JavaScript can inspect the content; metadata is present in the initial HTML. If server-rendered content is a future requirement, add prerendering. No unprovided canonical domain or social preview image has been invented.

## Official references

- [Vite: getting started and Node.js requirements](https://vite.dev/guide/)
- [Vite: static deployment, including GitHub Pages](https://vite.dev/guide/static-deploy)
- [Formspree: submitting with JavaScript](https://help.formspree.io/articles/working-with-react/building-a-form-with-javascript)

All application source files and the dependency lockfile are included. No private credentials or paid assets are required to run the project.
