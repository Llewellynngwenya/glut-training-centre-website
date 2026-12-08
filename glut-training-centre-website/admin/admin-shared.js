/* ── Glut CMS Shared JS ── */

// Auth guard - call on every protected page
function requireAuth() {
  const session = sessionStorage.getItem('glut_session');
  if (!session) { window.location.href = 'login.html'; return null; }
  return JSON.parse(session);
}

function logout() {
  sessionStorage.removeItem('glut_session');
  window.location.href = 'login.html';
}

// ── Blog Storage ──
function getBlogs() {
  return JSON.parse(localStorage.getItem('glut_blogs') || '[]');
}
function saveBlogs(blogs) {
  localStorage.setItem('glut_blogs', JSON.stringify(blogs));
}
function addBlog(post) {
  const blogs = getBlogs();
  post.id = Date.now();
  post.created = new Date().toLocaleDateString('en-ZA', { year:'numeric', month:'long', day:'numeric' });
  blogs.unshift(post);
  saveBlogs(blogs);
  return post;
}
function updateBlog(id, data) {
  const blogs = getBlogs().map(b => b.id === id ? { ...b, ...data } : b);
  saveBlogs(blogs);
}
function deleteBlog(id) {
  saveBlogs(getBlogs().filter(b => b.id !== id));
}

// ── Vacancy Storage ──
function getVacancies() {
  return JSON.parse(localStorage.getItem('glut_vacancies') || '[]');
}
function saveVacancies(v) {
  localStorage.setItem('glut_vacancies', JSON.stringify(v));
}
function addVacancy(vacancy) {
  const vacancies = getVacancies();
  vacancy.id = Date.now();
  vacancy.created = new Date().toLocaleDateString('en-ZA', { year:'numeric', month:'long', day:'numeric' });
  vacancies.unshift(vacancy);
  saveVacancies(vacancies);
  return vacancy;
}
function updateVacancy(id, data) {
  const v = getVacancies().map(v => v.id === id ? { ...v, ...data } : v);
  saveVacancies(v);
}
function deleteVacancy(id) {
  saveVacancies(getVacancies().filter(v => v.id !== id));
}

// ── Staff Storage ──
function getStaff() {
  return JSON.parse(localStorage.getItem('glut_staff') || '[]');
}

// ── Export blog.html ──
function exportBlog() {
  const posts = getBlogs().filter(b => b.published);
  let cards = '';
  if (posts.length === 0) {
    cards = '<p style="text-align:center;color:#607D8B;padding:60px 20px;">No blog posts published yet. Check back soon!</p>';
  } else {
    posts.forEach(p => {
      const imgTag = p.image
        ? `<img src="${escHtml(p.image)}" alt="${escHtml(p.title)}">`
        : `<img src="../img/training.jpeg" alt="Blog">`;
      const excerpt = p.body.replace(/<[^>]+>/g, '').substring(0, 160) + '...';
      cards += `
<article class="blog-card">
${imgTag}
<div class="blog-content">
<h3>${escHtml(p.title)}</h3>
<p>${escHtml(excerpt)}</p>
<p class="blog-date">${escHtml(p.created)} &bull; By ${escHtml(p.author || 'Staff')}</p>
<a href="#" class="read-btn">Read More</a>
</div>
</article>`;
    });
  }

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Blog | Glut Computer Training Centre</title>
<link rel="stylesheet" href="style.css">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
</head>
<body>
<div id="preloader"></div>
<header>
<h1>The Glut Computer Training Centre</h1>
<p>News &amp; Learning Blog</p>
<nav>
<ul>
<li><a href="index.html">Home</a></li>
<li><a href="about.html">About Us</a></li>
<li><a href="gallery.html">Gallery</a></li>
<li><a href="register.html">Register</a></li>
<li><a href="faq.html">FAQ</a></li>
<li><a href="contact.html">Contact</a></li>
<li><a href="vacancies.html">Vacancies</a></li>
<li><a href="blog.html" class="active">Blog</a></li>
</ul>
</nav>
</header>
<section class="blog-intro">
<h2 class="section-title">Latest News &amp; Learning Resources</h2>
<p class="blog-intro-text">Welcome to the Glut Computer Training Centre blog where we share computer tips, training updates, and digital learning resources.</p>
</section>
<section class="blog-posts">
<div class="blog-grid">
${cards}
</div>
</section>
<footer><p>&copy; ${new Date().getFullYear()} Glut Computer Training Centre. All Rights Reserved.</p></footer>
<script src="script.js"><\/script>
</body>
</html>`;

  downloadFile('blog.html', html);
}

// ── Export vacancies.html ──
function exportVacancies() {
  const all = getVacancies().filter(v => v.active);
  const jobs    = all.filter(v => v.type === 'Job');
  const interns = all.filter(v => v.type === 'Internship');
  const others  = all.filter(v => v.type !== 'Job' && v.type !== 'Internship');

  function buildCards(items, emptyMsg) {
    if (!items.length) return `<p style="text-align:center;color:#607D8B;padding:30px;">${emptyMsg}</p>`;
    return items.map(v => {
      const reqs = v.requirements
        ? '<h4>Requirements</h4><ul>' + v.requirements.split('\n').filter(Boolean).map(r => `<li>${escHtml(r.trim())}</li>`).join('') + '</ul>'
        : '';
      const duration = v.duration ? `<p><strong>Duration:</strong> ${escHtml(v.duration)}</p>` : '';
      return `
<article class="job-card">
<h3>${escHtml(v.title)}</h3>
<p class="job-location">📍 ${escHtml(v.location || 'Limpopo')}</p>
<p>${escHtml(v.description)}</p>
${reqs}
${duration}
<a href="mailto:${escHtml(v.email || 'info@gluttraining.co.za')}" class="apply-btn">Apply Now</a>
</article>`;
    }).join('\n');
  }

  const othersSection = others.length ? `
<section class="job-vacancies">
<h2 class="sub-title">Other Opportunities</h2>
<div class="jobs-grid">${buildCards(others,'')}</div>
</section>` : '';

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Vacancies | Glut Computer Training Centre</title>
<link rel="stylesheet" href="style.css">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
</head>
<body>
<div id="preloader"></div>
<header>
<h1>The Glut Computer Training Centre</h1>
<p>Job Vacancies &amp; Internship Opportunities</p>
<nav>
<ul>
<li><a href="index.html">Home</a></li>
<li><a href="about.html">About Us</a></li>
<li><a href="gallery.html">Gallery</a></li>
<li><a href="register.html">Register</a></li>
<li><a href="faq.html">FAQ</a></li>
<li><a href="contact.html">Contact</a></li>
<li><a href="vacancies.html" class="active">Vacancies</a></li>
<li><a href="blog.html">Blog</a></li>
</ul>
</nav>
</header>
<section class="careers-intro">
<h2 class="section-title">Career Opportunities</h2>
<p class="careers-intro-text">Glut Computer Training Centre offers opportunities for individuals passionate about technology, education, and digital skills training.</p>
</section>
<section class="job-vacancies">
<h2 class="sub-title">Current Job Vacancies</h2>
<div class="jobs-grid">${buildCards(jobs, 'No job vacancies at the moment. Check back soon!')}</div>
</section>
<section class="internships">
<h2 class="sub-title">Internship Programs</h2>
<div class="jobs-grid">${buildCards(interns, 'No internship programmes at the moment.')}</div>
</section>
${othersSection}
<section class="future-opportunities">
<h2 class="sub-title">Future Opportunities</h2>
<p>As Glut Computer Training Centre expands, more job and internship opportunities will become available. Stay connected for future announcements.</p>
</section>
<footer><p>&copy; ${new Date().getFullYear()} Glut Computer Training Centre. All Rights Reserved.</p></footer>
<script src="script.js"><\/script>
</body>
</html>`;

  downloadFile('vacancies.html', html);
}

// ── Helpers ──
function escHtml(str) {
  return String(str || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function downloadFile(filename, content) {
  const blob = new Blob([content], { type: 'text/html' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

function showToast(msg, type='success') {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.className = 'toast ' + type;
  toast.style.opacity = '1';
  setTimeout(() => { toast.style.opacity = '0'; }, 3000);
}
