# var U = "CodeX" — Interactive Website

This folder contains the complete GitHub Pages website package. It preserves the current course information, admission form, payment instructions, instructor profile, certificate-record disclaimer and contact information, and adds an interactive Earth entrance.

## Upload to GitHub Pages
1. Download and extract this ZIP.
2. Open the existing `var_u_codex-training` repository on GitHub.
3. Choose **Add file → Upload files**.
4. Upload the contents of this folder to the repository root (not the enclosing folder). Allow the new `space.js`, `sitemap.xml` and `robots.txt` files to be added.
5. Replace `index.html` and `styles.css` with the supplied versions. Keep `assets/` and its two existing image files. Keep `script.js`, `config.js` and `google-apps-script.gs` from this package.
6. Commit directly to `main`, then wait for GitHub Pages to deploy.

## Interactive Earth
The 3D globe uses Three.js from jsDelivr and a public Earth texture. If WebGL or the CDN is unavailable, a CSS Earth fallback remains visible. The entrance can be skipped, is shown once per browser session and can be replayed from the footer. The rest of the website remains standard HTML/CSS and works on mobile.

## Important
- Keep the `assets` folder path unchanged; the site expects `assets/codex-hero.png` and `assets/instructor-sibaji.jpg`.
- The certificate register is still not connected. The page clearly states this; do not issue or advertise public verification until the register is configured.
- Course fees remain ₹1,000 per month.
- Student admission form: https://forms.gle/5FwZUkMJnGCf7vWj6
- Contact: varucodex@gmail.com
- The site is an independent training initiative; no institutional accreditation is claimed.
