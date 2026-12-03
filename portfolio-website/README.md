# Chennakesava Reddy — Portfolio

A responsive, multi-page React and Vite portfolio built around the supplied neon-dark visual reference.

## Routes

- `/` — Home
- `/about` — About and education
- `/skills` — Categorized technical skills
- `/projects` — Project list
- `/projects/:slug` — Individual project details
- `/certifications` — Certifications and CSI membership
- `/resume` — Embedded resume preview and PDF actions
- `/contact` — Verified email and GitHub contact links

Vercel SPA rewrites are configured in `vercel.json`.

## Development

```sh
npm install
npm run dev
```

Run `npm run lint` and `npm run build` to validate the application.

## Personal assets

- The supplied profile photo is `public/profile.png`.
- Genuine project screenshots are stored in `public/assets/projects/`; unavailable views are identified in the project details.
- The resume page previews and downloads the phone-redacted public copy at `public/assets/resume.pdf`. The unredacted source is preserved in the ignored `private-assets/` directory and is not included in the production build.
- Contact email: `kesavakunchala7@gmail.com`.
- Project descriptions and features use the supplied resume and local project documentation. Missing screenshots and undocumented project details are labeled rather than inferred.
