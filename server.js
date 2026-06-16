const express = require('express');
const path = require('path');
const app = express();

// Working hours middleware (Monday-Friday, 9:00-17:00)
function workingHoursMiddleware(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0=Sun, 1=Mon, ..., 6=Sat
  const hour = now.getHours();
  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next();
  } else {
    res.status(503).send(renderPage('Service Unavailable', `
      <h2>Service Unavailable</h2>
      <p>This web application is only available during working hours:</p>
      <p><strong>Monday to Friday, 9:00 AM - 5:00 PM</strong></p>
    `));
  }
}

app.use(workingHoursMiddleware);
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.send(renderPage('Home', `
    <h2>Welcome to Our Website</h2>
    <p>We are glad to have you here. Explore our services and don't hesitate to contact us.</p>
    <p>We provide top-quality solutions tailored to your needs.</p>
  `));
});

app.get('/services', (req, res) => {
  res.send(renderPage('Our Services', `
    <h2>Our Services</h2>
    <ul>
      <li>Web Development</li>
      <li>Mobile Applications</li>
      <li>Cloud Solutions</li>
      <li>Technical Consulting</li>
    </ul>
  `));
});

app.get('/contact', (req, res) => {
  res.send(renderPage('Contact Us', `
    <h2>Contact Us</h2>
    <p>Email: contact@example.com</p>
    <p>Phone: +1 (555) 123-4567</p>
    <p>Address: 123 Main Street, City, Country</p>
  `));
});

function renderPage(title, content) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <nav>
    <div class="nav-brand">MyWebApp</div>
    <ul class="nav-links">
      <li><a href="/">Home</a></li>
      <li><a href="/services">Our Services</a></li>
      <li><a href="/contact">Contact Us</a></li>
    </ul>
  </nav>
  <main class="container">${content}</main>
  <footer><p>&copy; 2026 MyWebApp. Available Monday-Friday, 9AM-5PM.</p></footer>
</body>
</html>`;
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
