# Daniyal Siddiquie portfolio

Static React and Vite site for [https://danisid8002.github.io/](https://danisid8002.github.io/).

Text and project data live in [`src/content.js`](src/content.js). Layout code does not need to change when a project description, date, or image caption changes.

## Local development

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Update content

1. Edit `src/content.js`.
2. Put compressed images in `public/images/`.
3. Reference each image as `images/filename.jpg`.

Do not add a phone number. The current resume PDF still includes a phone number, so it is not published on this site. Add a phone-free resume later and link it from the Home and Contact pages.

## Deploy from GitHub Pages

The live site is a GitHub user site. The repository name must be `DaniSid8002.github.io`, and the repository must be public for GitHub Pages on a free account.

1. Create a public GitHub repository named `DaniSid8002.github.io`.
2. Push this project to the `main` branch of that repository.
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **GitHub Actions**.
5. Push to `main`, or run the **Deploy static content to Pages** workflow from the Actions tab.

The workflow installs dependencies with `npm ci`, builds the site, copies `index.html` to `404.html` so project URLs work on refresh, and publishes the `dist` folder. The site URL is `https://danisid8002.github.io/`.

The portfolio PDF uses the same repair photo for both "Into the Deep robot (team)" and "Repairing the robot between matches." The site keeps both captions and shows that one photo twice.

Vite `base` is `/` because this is a user site at the domain root.

## Before publishing

- Ask teammates before posting photos or CAD that include their work or faces.
- Ask the UCF mentor what research details can be public.
- Check ME 1670 rules on posting coursework.
- Remove the phone number from any downloadable resume.
- Click every link and test on a phone.

## Role wording

Where the resume and portfolio differ, this site uses the narrower portfolio wording.

- FTC: mechanical building, fabrication, wiring, and subsystem integration, with some CAD and brainstorming. The resume says designing, fabricating, and integrating drivetrains and mechanisms.
- Casio-inspired sunglasses: drawings of the case, strap, and strap adjuster, plus assembly and exploded views. Surface modeling, rendering, and GD&T are listed as contributions.
