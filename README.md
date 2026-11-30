# A M Pabel — Digital Marketing Strategist & Growth Architect | FramEmpire

Interactive growth portfolio & ROI simulator website for **A M Pabel** (Founder & CEO, **FramEmpire**), ready for GitHub and zero-config deployment on Vercel.

## Project Structure

```text
.
├── index.html      # Main landing page (responsive layout, telemetry widget, case studies, ROI calculator, booking modal)
├── favicon.svg     # Brand monogram favicon
├── vercel.json     # Vercel static hosting config (clean URLs & security headers)
├── .gitignore      # Git ignore rules
└── README.md       # Project documentation
```

## Local Preview

Run any static file server from the project root:

```bash
python3 -m http.server 3000
```

Then open `http://localhost:3000` in your browser.

## Deploy to Vercel via GitHub

1. Create a new repository on GitHub (e.g. `ampabel-framempire-portfolio`).
2. Push this project to your GitHub repository:

```bash
git remote add origin https://github.com/<your-username>/<your-repo>.git
git branch -M main
git push -u origin main
```

3. Go to [vercel.com/new](https://vercel.com/new), import the GitHub repository, keep the Framework Preset as **Other** (no build command or output directory override needed), and click **Deploy**.
