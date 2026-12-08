# GLUT Computer Training Centre: website and staff CMS

A responsive website for a computer training centre, plus a browser-based content management system (CMS) that lets staff publish blog posts and vacancies without editing code. Built by Llewellyn Ngwenya during in-service training at GLUT Computer Training Centre in 2026.

**All project files are in the [glut-training-centre-website](glut-training-centre-website) folder.**

## Features

| Part | What it does |
| --- | --- |
| Public website (`main/`) | Eight pages: Home, About, Gallery, Register, FAQ, Contact, Vacancies and Blog. Mobile menu, preloader, scroll effects, 3D-tilt cards, back-to-top button and a validated registration form. |
| Staff CMS (`admin/`) | Staff login with roles, staff and password management, create/edit/publish/delete blog posts and job or internship vacancies, and a dashboard. |
| Export | Generates ready-to-upload `blog.html` and `vacancies.html` pages from the saved content. |
| Storage and safety | Content is stored in the browser with localStorage; output is HTML-escaped to prevent script injection. |

## Run it

Open `glut-training-centre-website/index.html` in a browser. For the CMS, open `admin/login.html` and sign in with the demo account **admin / demo123**.

## Known limitations and next steps

The CMS login runs entirely in the browser, so it is a demo only, not real security. A production version would need a server-side login (for example Node.js or PHP with hashed passwords) and a database. The registration form shows a confirmation but does not send data yet. Contact details in this copy are placeholders.

## Tech

HTML5, CSS3, JavaScript (DOM, localStorage, sessionStorage, Blob downloads), Font Awesome

---
Built by [Llewellyn Ngwenya](https://www.linkedin.com/in/llewellyn-ngwenya/).
