# GLUT Computer Training Centre: website and staff CMS

A responsive website for a computer training centre, plus a browser-based content management system (CMS) that lets staff publish blog posts and vacancies without editing code. I built it during my in-service training at GLUT Computer Training Centre in 2026.

## Features

**Public website (`main/`)**
- Eight pages: Home, About, Gallery, Register, FAQ, Contact, Vacancies and Blog.
- Responsive navigation with a mobile menu, a preloader, scroll effects, 3D-tilt cards and a back-to-top button.
- A student registration form with validation.

**Staff CMS (`admin/`)**
- Staff login with roles, plus pages to add staff and change passwords.
- Create, edit, publish and delete **blog posts** and **job or internship vacancies**.
- A dashboard with counts and recent items.
- **Export:** generates ready-to-upload `blog.html` and `vacancies.html` pages from the saved content.
- All content is stored in the browser with `localStorage`; output is HTML-escaped to prevent script injection.

## Run it

Open `index.html` (or `main/index.html`) in a browser. For the CMS, open `admin/login.html` and sign in with the demo account **admin / demo123**.

## Known limitations and next steps

- The CMS login runs entirely in the browser, so it is a **demo only, not real security**. A production version would need a server-side login (for example Node.js or PHP with hashed passwords) and a database.
- The registration form shows a confirmation but does not send data yet. Next step: connect it to email or a database.
- Contact details in this copy are placeholders.

## Tech

HTML5 · CSS3 · JavaScript (DOM, localStorage, sessionStorage, Blob downloads) · Font Awesome

---
Built by [Llewellyn Ngwenya](https://www.linkedin.com/in/llewellyn-ngwenya/).
