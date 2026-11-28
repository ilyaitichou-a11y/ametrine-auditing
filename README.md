# Ametrine Auditing website (virtual firm, TAMK learning project)

Run locally:
    npm install
    npm run dev        # opens a local preview (usually http://localhost:5173)
    npm run build      # checks types and builds to dist/
    npm run todos      # lists every open [[TODO: ...]]

All copy is in src/content/en.ts. Logo and favicons are in public/.

Deploy: push to the "main" branch of a GitHub repository. The workflow in
.github/workflows/deploy.yml builds the site and publishes it with GitHub Pages
(in the repository: Settings > Pages > Source = "GitHub Actions").
