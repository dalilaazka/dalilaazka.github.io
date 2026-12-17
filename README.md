# Geospatial Portfolio Website

A responsive, multi-page static portfolio website prepared for GitHub Pages.

## 1. Publish to GitHub Pages

Your repository should be named:

`dalilaazka.github.io`

1. Download and extract this ZIP.
2. Open your GitHub repository.
3. Upload **the contents inside this folder** to the repository root (not the containing folder).
4. Commit the files to the `main` branch.
5. In GitHub, open **Settings → Pages**.
6. Under Build and deployment, select **Deploy from a branch**.
7. Select branch `main` and folder `/ (root)`, then Save.
8. Wait for GitHub Pages to publish the site at `https://dalilaazka.github.io`.

## 2. Files and structure

- `index.html` — homepage
- `about.html` — About Me and education
- `projects.html` — six professional and two academic project cards
- `project.html?id=...` — reusable project case-study template
- `research.html` — Research Interests
- `experience.html` — professional and other experience
- `skills.html` — grouped technical skills
- `contact.html` — CV download and contact links
- `assets/css/style.css` — design system and responsive styling
- `assets/js/projects.js` — project content data
- `assets/js/site.js` — shared navigation and UI helpers
- `assets/images/` — replaceable image assets

## 3. Add your images

The site includes image placeholders. Add optimized images to `assets/images/` using these exact filenames:

- `home-hero-ancol.webp`
- `lidar-lod2.webp`
- `rspi-indonesia.webp`
- `natural-hazards.webp`
- `historical-flood.webp`
- `illegal-mining.webp`
- `illegal-palm.webp`
- `capstone-dashboard.webp`
- `mbkm-cimahi.webp`

You can also change the image paths in `assets/js/projects.js`.

Recommended:
- Hero: WebP, about 1600 px wide, ideally below 500 KB.
- Project thumbnails: WebP, 900–1200 px wide.
- Detail images: WebP, 1200–1600 px wide.
- Use descriptive alt text and do not publish confidential workplace data without permission.

## 4. Add your CV

Create `assets/files/` and put your final Europass PDF there with this exact filename:

`CV_Europass.pdf`

## 5. Before publishing

Replace:
- `YOUR_EMAIL@example.com`
- `YOUR-LINKEDIN`
- the CV placeholder file
- all image placeholders with the selected, optimized project images
- 

Review the project data in `assets/js/projects.js` before publishing. In particular:
- confirm the RSPI final index calculation and weights;
- confirm which natural hazard themes were included in the final deliverables;
- confirm the oil-palm concession data source;
- check all project dates and any numerical scenario results against source reports;
- ensure you have permission to publish workplace project outputs.

## 6. Local preview

You can open `index.html` directly in a browser for a quick preview. For a more reliable local preview, run a simple static server from this folder, for example:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Design direction

Contemporary Technical:
- White background
- Charcoal `#202B35`
- Deep teal `#3E7180`
- Sage grey `#A8B7B5`
- Silver `#D9DDE0`
- Space Grotesk headings
- Inter body text

The site is intentionally built without a framework or build step, so it can be hosted directly by GitHub Pages.

## 7. Experience content
The Experience page includes professional roles, MBKM and PUPR experience, IMG-ITB leadership (10 staff), LaSII conference coordination, hydrographic field training, and Kemah Kerja 2023. Add selected photos later under `assets/images/experience/`.
