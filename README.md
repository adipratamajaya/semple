# CV Maker ATS-Friendly

A simple web-based CV builder designed to generate ATS-friendly resumes and export them as a clean PDF.

## Features

- Live resume preview while editing
- ATS-friendly resume layout with bold headings, structured work experience, education, and skills
- White A4 PDF export with black text and clean section separators
- Dark-themed editor interface with blue accent styling
- Dynamic experience blocks and customizable contact details

## Files

- `index.html` — main application page and resume preview layout
- `style/style.css` — UI styling for the editor and the PDF-ready resume
- `js/program.js` — interaction logic, preview rendering, and PDF export
- `img/` — image assets used by the page

## Usage

1. Open `index.html` in a browser.
2. Fill in your personal information, summary, work experience, education, and skills.
3. Review the preview pane to confirm formatting.
4. Click the `Download ATS PDF Resume` button to export the resume as a PDF.

## Notes

- The resume export uses `html2pdf.js`.
- The design focuses on a white PDF background and black text for ATS compatibility.
- Work experience details should be entered using dash-prefixed bullet points (e.g. `- Managed inventory...`).

## Customization

- Update the default text values in `index.html`.
- Modify the PDF styling in `style/style.css` under `#cv-render-area` and `.ats-section` classes.
- Adjust export behavior via `js/program.js`.
