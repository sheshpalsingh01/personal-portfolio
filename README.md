# Sheshpal Singh — Personal Engineering Portfolio

A static AI/ML and Generative AI portfolio. The homepage links project experience and technical skills to six source-backed engineering case studies. Each study links to the reviewed implementation.

## Local preview

From the repository root, run `python3 -m http.server 8000` and open http://localhost:8000/. The site uses HTML, CSS, vanilla JavaScript and local assets. No package installation or build step is required.

## Updating content

- Edit `assets/data/portfolio-data.js` for contact details, project records, technical skills, experience, education and notes. Each project specifies a repository, commit, source path, architecture stages and case-study sections. Optional fields include `liveDemoUrl`, `demoVideoUrl` and `verifiedResults`.
- Add verified employment and education records to their profile arrays using `title` and `details`. Add dated outcomes only when supported by evidence.
- Place the actual résumé at `assets/resume/Sheshpal_Singh_Resume.pdf` and set `profile.resume.enabled` to true. The homepage checks the PDF signature before displaying the download.
- Update `sitemap.xml` when adding case studies or notes. Each reader uses the project ID in its query string.
- The shared layout styles live in `assets/css/styles.css`. Navigation, theme switching and the content readers use `assets/js/site.js`. The pending content checklist is in [CONTENT_TODO.md](CONTENT_TODO.md).

## Deploy to GitHub Pages

1. Commit the site files and push them to the repository’s `main` branch.
2. Open **Settings → Pages → Build and deployment**.
3. Select **Deploy from a branch**, choose **main** and **/ (root)**, then save.
4. After the Pages deployment completes, open https://sheshpalsingh01.github.io/personal-portfolio/ and check a case study and its source link.

The root contains a .nojekyll file for direct static publishing. If the domain or repository path changes, update the canonical and Open Graph URLs in the HTML pages along with robots.txt and sitemap.xml.
