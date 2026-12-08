# Maitri Thakkar — Developer Portfolio

A responsive, accessible, production-ready developer portfolio built with **ReactJS**, **Vite**, **HTML5**, **CSS3**, **JavaScript (ES6+)**, **React Router**, and **Lucide React**.

## Highlights

- **Dark & Light Theme** with `localStorage` persistence and smooth transitions
- **Hero Section** with typing role animation, social links, resume actions, and animated avatar frame
- **Centralized Data Architecture** in `src/data/` for effortless updates
- **Skills Matrix** with category tabs and qualitative proficiency indicators (`Working Knowledge`, `Familiar`, `Learning`)
- **Featured Projects & Upcoming Roadmap** with category filters, 3D desktop card hover tilt, and project detail modals
- **Experience Timeline**, **Certifications Gallery** (with full-screen preview modal + planned placeholder slots), **Education Card**, and **Animated Statistics**
- **Resume Viewer & Downloader** (`public/resume/Maitri_Thakkar_Resume.pdf`) with graceful fallback verification
- **Contact Section** with full form validation, honest mailto handoff (ready for Formspree/EmailJS), and Anand, Gujarat location card
- **Developer Terminal** and **Command Palette (`Ctrl + K`)**

---

## Local Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Easy Content Customization

### 1. Personal Details & Bio
Edit `src/data/personalInfo.js` to update your headline, bio paragraphs, learning focus, or contact links.

### 2. Replace Profile Photo
1. Save your photograph in `src/assets/images/profile.jpg`.
2. Import it at the top of `src/data/personalInfo.js` and assign `profileImage: profileImg`.

### 3. Replace Resume PDF
Replace `public/resume/Maitri_Thakkar_Resume.pdf` with your latest PDF (keeping the exact filename, or update `personalInfo.resume.path` in `src/data/personalInfo.js`).

### 4. Replace Certificate Images
1. Add certificate images inside `src/assets/certificates/`.
2. Update the image import and set `hasActualImage: true` in `src/data/certifications.js`.

### 5. Update Projects & Statistics
- Projects: `src/data/projects.js`
- Statistics: `src/data/statistics.js`
- Skills: `src/data/skills.js`
- Experience: `src/data/experience.js`
- Education: `src/data/education.js`

### 6. Enable Live Contact Form Delivery (Optional)
Create a `.env` file in the project root and set:
```env
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
```
`src/utils/contactService.js` will automatically submit validated inquiries to that endpoint.

---

## Deployment

`vite.config.js` is configured with `base: './'` so static assets and the Resume PDF resolve reliably across all hosting providers:

- **Netlify**: Preconfigured via `netlify.toml` (`npm run build`, publish `dist`).
- **Vercel**: Preconfigured via `vercel.json`.
- **GitHub Pages (Automated via GitHub Actions)**:
  1. Push this project to a GitHub repository (e.g., `https://github.com/Thakkar1810/maitri-thakkar-portfolio`) on the `main` branch.
  2. On GitHub, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
  3. `.github/workflows/deploy.yml` will automatically build and publish `dist/` to `https://thakkar1810.github.io/maitri-thakkar-portfolio/`.
