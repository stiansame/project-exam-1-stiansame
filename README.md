# 🍺 Beer, Bikes & Boobs

Blog site for the Noroff *Project Exam 1* assignment. The posts are written in a headless WordPress and fetched with its REST API, while the site itself is plain HTML, CSS and JavaScript. The theme is a notebook: ruled pages, post-it notes, washi tape and polaroid photos.

For *Portfolio 2* the project was improved based on the examiner's feedback, and got a visual upgrade on top. The graded version is kept as it was, so both can be compared.

| Before | After |
| ------ | ----- |
| ![Post page before the visual upgrade](readme/before-post.jpg) | ![Post page after the visual upgrade](readme/after-post.jpg) |

| Version              | Live site                                                                                        | Code                                                                              |
| -------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| Improved (`main`)    | [pe1-stianrostad-beer-bikes-boobs-v2](https://pe1-stianrostad-beer-bikes-boobs-v2.netlify.app/) | [main](https://github.com/stiansame/project-exam-1-stiansame)                     |
| Graded (`innlevert`) | [beerbikesnboobs](https://beerbikesnboobs.netlify.app/)                                          | [innlevert](https://github.com/stiansame/project-exam-1-stiansame/tree/innlevert) |

[All changes since grading](https://github.com/stiansame/project-exam-1-stiansame/compare/innlevert...main) · [Brief](https://github.com/Noroff-FEU-Assignments/project-exam-1-ta1itha)

## 🛠️ Stack

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![WordPress](https://img.shields.io/badge/WordPress_REST_API-21759B?style=for-the-badge&logo=wordpress&logoColor=white)](https://developer.wordpress.org/rest-api/)
[![Hotjar](https://img.shields.io/badge/Hotjar-FF3C00?style=for-the-badge&logo=hotjar&logoColor=white)](https://www.hotjar.com/)
[![Netlify](https://img.shields.io/badge/Netlify-0F172A?style=for-the-badge&logo=netlify&logoColor=00C7B7)](https://www.netlify.com/)

No build step and no framework. The JavaScript is split into ES modules (`js/api`, `js/handlers`, `js/ui`, `js/utils`), and the CSS into small files. Hosted on Netlify.

## 🚀 Run locally

```sh
git clone https://github.com/stiansame/project-exam-1-stiansame.git
cd project-exam-1-stiansame
```

Open the folder with a local server, for example the Live Server extension in VS Code. The pages use ES modules, so opening `index.html` straight from the file system will not work.

The API calls go to `https://stianrostad.no/wordpress/wp-json/wp/v2` (see `js/constants/apiUrls.js`). Change that if you use your own WordPress. The image modal relies on the class names of the WordPress 2024 theme (`wp-block-image`).

## 🌐 Deployment

Netlify publishes the repository root. The improved site builds from `main`, and the graded site builds from the `innlevert-live` branch, which points to the graded commit (tag `innlevert`).

## ✨ Features

**Pages**

- [x] Home page with a "Latest posts" carousel, showing 4 posts at a time on desktop, with arrows.
- [x] About page in the blog theme.
- [x] Blog list with the first 10 posts and a "Load more" button.
- [x] Post page built from a query string, with the page title set from the post.
- [x] Contact page with JavaScript validation: name over 5 characters, valid e-mail, subject over 15 and message over 25.

**Dynamic functionality**

- [x] Clicking a post image opens it in a modal, and clicking outside closes it.
- [x] At least 12 posts with headings and images, fetched from the WordPress REST API.
- [x] Filter posts by category.
- [x] Comments on posts, posted to WordPress.

**Process**

- [x] Prototype, WordPress setup, GitHub and Netlify.
- [x] Hotjar installed, and changes made from user testing and Hotjar insights.
- [x] Project report as PDF.

## 📝 Feedback and improvements

The examiner marked every requirement as achieved, and liked the theme with the post-it notes and notebook pages. The additional feedback pointed to the contact form, semantics, font loading, CSS structure and error handling. Each row has the problem, what I did and a link to the change.

| Improvement | Feedback or reason | What I did | Commit |
| ----------- | ------------------ | ---------- | ------ |
| **1.** Contact form: show every error, in red, and confirm the send | <sub>Submitting an invalid form showed only the browser's pop-up for the e-mail field. The other rules only appeared after fixing that one, the warnings were not red, and after a valid send the fields just cleared with no message.</sub> | <sub>The form has `novalidate`, so the JavaScript checks all four fields on submit and shows every error at once, under its field. Errors are a contrast-checked red (`#b00020`) and linked to the field with `aria-invalid` and `aria-describedby`. A valid send shows a success message with `role="status"`. I also fixed a bug where the success message was removed right after it appeared.</sub> | [68647a8](https://github.com/stiansame/project-exam-1-stiansame/commit/68647a8) |
| **2.** Missing form labels and other WAVE errors | <sub>The contact page had form fields without labels.</sub> | <sub>The contact form got visible labels, and the comment and reply forms got screen reader labels. WAVE also found icon links, the "back to top" link and the menu toggle without text, so they got an `aria-label` or hidden text. Before the fix WAVE found 7 errors on the home page, 11 on a post and 13 on contact. See the measurements below.</sub> | [e1934d0](https://github.com/stiansame/project-exam-1-stiansame/commit/e1934d0) |
| **3.** Semantic HTML inside `<main>` | <sub>Use `<section>`, `<article>` and `<aside>` inside `<main>` for better semantics.</sub> | <sub>Five pages now use `<section>` for page parts, `<article>` for each post and comment and `<aside>` for the sidebar. The JavaScript that builds posts also creates `<article>` elements.</sub> | [8c6c8a8](https://github.com/stiansame/project-exam-1-stiansame/commit/8c6c8a8) |
| **4.** Load fonts from CSS, not from links in `<head>` | <sub>Import the font family through CSS for fewer links in `<head>`.</sub> | <sub>I went one step further and self-host the fonts. The 8 woff2 files are in `/fonts` and loaded with `@font-face` in `css/fonts.css`, so there are no Google Fonts links and no requests to a third party. The licences are in `fonts/LICENSES.txt`.</sub> | [eb4a6dc](https://github.com/stiansame/project-exam-1-stiansame/commit/eb4a6dc) |
| **5.** CSS variables in their own file | <sub>Move the CSS variables into their own `variables.css`.</sub> | <sub>All shared colours and sizes are in `css/variables.css`, loaded with its own link tag before the other stylesheets on every page. The accent colour and the new error and success colours use the variables.</sub> | [c8b9529](https://github.com/stiansame/project-exam-1-stiansame/commit/c8b9529) |
| **6.** One utility for API errors | <sub>Show errors for `fetchSingle.js` too, and make a utility that takes `error.message` and builds the HTML.</sub> | <sub>`renderError(container, error, intro)` in `js/ui/message.js` shows a friendly first line plus the error message. It is built with DOM methods, so the message is shown as text and never parsed as HTML. It is used at all 7 places where an API call can fail, including `fetchSingle.js`. Every fetch now also checks `response.ok`, and two bugs found on the way were fixed.</sub> | [feedc68](https://github.com/stiansame/project-exam-1-stiansame/commit/feedc68) |
| **7.** Visual upgrade: notebook pages and polaroids | <sub>*Not from the feedback.* The post text was small and did not sit on the ruled lines, so the notebook effect was lost.</sub> | <sub>One line unit drives the line height, the ruled lines and all vertical spacing, so the 14 px text sits on the lines on every screen size. Titles are handwritten (Just Another Hand), the category is a strip of pink washi tape, and the meta line (author, date and reading time) sits under the title. Post images and list images are polaroids with a white frame, a slight tilt and tape. The blog list and the post page share the look in `css/notebook.css`.</sub> | [4d5df84](https://github.com/stiansame/project-exam-1-stiansame/commit/4d5df84)<br>[494e966](https://github.com/stiansame/project-exam-1-stiansame/commit/494e966)<br>[5ce7c50](https://github.com/stiansame/project-exam-1-stiansame/commit/5ce7c50) |
| **8.** Step between images in the modal | <sub>*Not from the feedback.* To see the next image, the reader had to close the modal and click a new one.</sub> | <sub>The modal has previous and next buttons, arrow key support, swipe on touch screens and a counter such as "3 / 6". They are only shown when the post has more than one image. The modal shows the full-size file and has dialog semantics.</sub> | [c5b16f0](https://github.com/stiansame/project-exam-1-stiansame/commit/c5b16f0)<br>[c66c573](https://github.com/stiansame/project-exam-1-stiansame/commit/c66c573)<br>[f0a0b22](https://github.com/stiansame/project-exam-1-stiansame/commit/f0a0b22) |
| **9.** Faster pages: no render-blocking icons, imports or layout shift | <sub>*Not from the feedback.* After the other improvements, Lighthouse still gave the home page only 67 for performance. The Font Awesome kit blocked rendering, the stylesheets loaded each other through a chain of `@import`, the post page jumped when the post loaded, and the images were larger than they are shown.</sub> | <sub>The icons are one SVG sprite used with `<use>` instead of the Font Awesome kit. Every stylesheet has its own link tag, Hotjar loads after the page, the images are WebP with `sizes` and lazy loading, and `_headers` lets the browser cache fonts, icons and images. The header logo and the post keep their space while they load, so nothing shifts. Compared with the graded site, performance went from 68 to 96 on the home page, 70 to 90 on a post and 76 to 97 on contact.</sub> | [6de5e00](https://github.com/stiansame/project-exam-1-stiansame/commit/6de5e00) |
| Bug fix: no blog list fetch on the post page | – | <sub>`script.js` also runs on the post page, where it fetched 10 posts it never showed and then failed on the missing list. It now stops before fetching when there is no list.</sub> | [b7900ac](https://github.com/stiansame/project-exam-1-stiansame/commit/b7900ac) |

## 📊 Measurements

Lighthouse (mobile, median of 3 runs) and WAVE, on the graded site and on the improved site. P = performance, A = accessibility, BP = best practices. After was measured on 8 December 2026.

| Page    | Before: P / A / BP / SEO | Before: WAVE errors | After: P / A / BP / SEO | After: WAVE errors |
| ------- | ------------------------ | ------------------- | ----------------------- | ------------------ |
| Home    | 68 / 87 / 77 / 100       | 7                   | 96 / 100 / 81 / 100     | 0                  |
| Post    | 70 / 71 / 77 / 91        | 11                  | 90 / 100 / 81 / 100     | 0                  |
| Contact | 76 / 79 / 81 / 100       | 13                  | 97 / 100 / 81 / 100     | 0                  |

## 🤝 Contributing

Personal school project, so contributions are not wanted. Feel free to clone the repo, but please work in your own branch and do not merge into this one.


