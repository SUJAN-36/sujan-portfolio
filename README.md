# Sujan Devadiga — Personal Portfolio

My portfolio brings together software development and UI/UX design. It includes project walkthroughs, an Event Hub case study, and my résumé.

## Explore the portfolio

- **Hero** introduces the relationship between design and code with split typography.
- **About Me** covers my background, education, and UI/UX internship.
- **Selected Work** presents FindIt and Evenza with project overviews and source links.
- **Design Gallery** follows the Event Hub booking flow from discovery to ticket confirmation.
- **Skills & Tools** groups languages, frameworks, design skills, and development tools.
- **Contact & Footer** provides email, GitHub, LinkedIn, résumé, and back-to-top links.

Built with React, TypeScript, Vite, Tailwind CSS, and Motion. Cormorant Garamond and Manrope are bundled locally through Fontsource. Their license notices are in [public/licenses](public/licenses).

## Run locally

Use Node.js 24.x and npm. The project was tested with Node.js 24.13.1 and npm 11.8.0. From the repository root, install the locked dependencies and start Vite.

```powershell
npm ci
npm run dev
```

Open the URL Vite prints in the terminal.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Check the source with Oxlint |
| `npm run build` | Type-check and build the site into `dist/` |
| `npm run preview` | Serve the latest production build locally |

## Performance and accessibility

The site uses lossless WebP images, a smaller responsive Evenza image, lazy loading, and five local WOFF2 font faces. Project cards and dialogs share image resources. Motion loads only the animation features the site uses.

Keyboard users can skip navigation, see which control has focus, and close project dialogs with Escape. Dialogs contain focus while open and return it to the trigger on close. The site respects reduced-motion preferences.

Phase 9.7.4 recorded median Lighthouse scores of **100/100** for Performance, Accessibility, Best Practices, and SEO across three mobile laboratory runs on a local production preview. Performance ranged from 99 to 100. These measurements do not establish real-world performance or full WCAG conformance.

## Vercel deployment

The planned deployment uses Vercel's GitHub integration with the following project settings.

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Root directory | Repository root (`.`) |
| Node.js | 24.x |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |

Once the public HTTPS address is confirmed, set the canonical link and `og:url` in `index.html`. Set `og:image` and `twitter:image` to the absolute URL of `social-preview.jpg` (1200 × 630) and add image alt text. Use the homepage URL for the JSON-LD Person's `url` and any domain-based `@id`.
