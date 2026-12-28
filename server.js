require('dotenv').config();
const express = require('express');
const path = require('path');

const webhookRoutes  = require('./routes/webhook');
const checkoutRoutes = require('./routes/checkout');
const blogRoutes     = require('./routes/blog');
const { notifyInquiry } = require('./lib/notify');
const blog = require('./lib/blog');

const app  = express();
const PORT = process.env.PORT || 3100;
const BASE_URL = (process.env.BASE_URL || 'https://keydog.io').replace(/\/$/, '');

app.set('trust proxy', 1);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.locals.baseUrl = BASE_URL;
app.locals.formatDate = blog.formatDate;
app.locals.isoDate = blog.isoDate;

// Lets the nav mark the current section.
app.use((req, res, next) => { res.locals.path = req.path; next(); });

// Stripe webhook requires raw body · must mount before any body parsers
app.use('/webhook', webhookRoutes);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// KeyDog MAX subscription checkout; the webhook provisions the instance.
app.use('/checkout', checkoutRoutes);

app.get('/', (_req, res) =>
  res.render('index', {
    title: 'KeyDog · Master Key Systems, Pinning & Key Control',
    description: 'Windows software for master key system design, pinning, recovery and key control. Built for locksmiths and the facilities teams they serve.',
    canonical: BASE_URL,
  }));

app.get('/features', (_req, res) =>
  res.render('features', {
    title: 'Features · Master Key Design, Pinning & Key Control · KeyDog',
    description: 'Master key system design, cross-key analysis, pinning sheets, recovery of inherited systems, key issuance and custody, and a tamper-evident audit log.',
    canonical: `${BASE_URL}/features`,
  }));

app.get('/pricing', (_req, res) =>
  res.render('pricing', {
    title: 'Editions & Pricing · KeyDog',
    description: 'KeyDog editions: Desktop for one PC, Self Hosted on your own server, and KeyDog MAX, run by us. Pricing is quoted per customer.',
    canonical: `${BASE_URL}/pricing`,
  }));

app.get('/signup', (_req, res) => res.redirect(301, '/sales'));

app.get('/support', (_req, res) =>
  res.render('support', {
    title: 'Support · KeyDog',
    description: 'Need help with KeyDog? Email support@keydog.io and our team will respond within one business day.',
    canonical: `${BASE_URL}/support`,
  }));

app.get('/sales', (_req, res) =>
  res.render('sales', {
    title: 'Talk to Sales · KeyDog',
    description: 'Talk to the KeyDog team about master key systems and key control for your shop or campus. Request pricing.',
    canonical: `${BASE_URL}/sales`,
  }));

app.post('/sales', async (req, res) => {
  const { name, email, org, size, message } = req.body;
  await notifyInquiry({ source: 'sales', name, email, org, size, message });
  res.redirect('/success');
});

app.get('/contact', (_req, res) =>
  res.render('contact', {
    title: 'Contact Sales · KeyDog',
    description: 'Contact the KeyDog team about editions and pricing for locksmith shops and institutional facilities.',
    canonical: `${BASE_URL}/contact`,
  }));

app.post('/contact', async (req, res) => {
  const { name, email, institution, buildings, message } = req.body;
  await notifyInquiry({ source: 'contact', name, email, institution, buildings, message });
  res.redirect('/success');
});

app.get('/success', (_req, res) =>
  res.render('success', {
    title: 'Request Received · KeyDog',
    description: 'Your request has been received. The KeyDog team will be in touch within one business day.',
    canonical: `${BASE_URL}/success`,
    noindex: true,
  }));

app.get('/cancel', (_req, res) => res.redirect(301, '/sales'));

app.get('/terms', (_req, res) =>
  res.render('terms', {
    title: 'Terms of Service · KeyDog',
    description: 'Read the KeyDog Terms of Service.',
    canonical: `${BASE_URL}/terms`,
  }));

app.get('/privacy', (_req, res) =>
  res.render('privacy', {
    title: 'Privacy Policy · KeyDog',
    description: 'KeyDog Privacy Policy · how we collect, store, and protect your data.',
    canonical: `${BASE_URL}/privacy`,
  }));

app.use('/blog', blogRoutes);

app.get('/company', (_req, res) =>
  res.render('company', {
    title: 'About GoodDog Labs · KeyDog',
    description: 'KeyDog is built by GoodDog Labs, a software studio focused on operational tools for locksmiths and facilities teams.',
    canonical: `${BASE_URL}/company`,
  }));

app.get('/robots.txt', (_req, res) => {
  res.type('text/plain');
  res.send([
    'User-agent: *',
    'Allow: /',
    'Disallow: /success',
    'Disallow: /webhook',
    '',
    `Sitemap: ${BASE_URL}/sitemap.xml`,
  ].join('\n'));
});

app.get('/sitemap.xml', (_req, res) => {
  const pages = [
    { path: '',          priority: '1.0', changefreq: 'weekly'  },
    { path: '/features', priority: '0.9', changefreq: 'monthly' },
    { path: '/pricing',  priority: '0.9', changefreq: 'monthly' },
    { path: '/sales',    priority: '0.8', changefreq: 'monthly' },
    { path: '/contact',  priority: '0.7', changefreq: 'monthly' },
    { path: '/company',  priority: '0.6', changefreq: 'monthly' },
    { path: '/support',  priority: '0.5', changefreq: 'monthly' },
    { path: '/blog',     priority: '0.8', changefreq: 'weekly'  },
    { path: '/terms',    priority: '0.3', changefreq: 'yearly'  },
    { path: '/privacy',  priority: '0.3', changefreq: 'yearly'  },
  ];
  const today = new Date().toISOString().slice(0, 10);
  const staticUrls = pages.map(p =>
    `  <url>\n    <loc>${BASE_URL}${p.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n  </url>`
  ).join('\n');
  const postUrls = blog.all().map(p =>
    `  <url>\n    <loc>${BASE_URL}/blog/${p.slug}</loc>\n    <lastmod>${blog.isoDate(p.date)}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>`
  ).join('\n');
  const authorUrls = blog.authors().map(a =>
    `  <url>\n    <loc>${BASE_URL}/blog/author/${a.slug}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.5</priority>\n  </url>`
  ).join('\n');
  const urls = [staticUrls, postUrls, authorUrls].filter(Boolean).join('\n');
  res.type('application/xml');
  res.send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
});

app.use((_req, res) => res.status(404).render('404', {
  title: 'Page Not Found · KeyDog',
  description: 'The page you were looking for could not be found.',
  canonical: BASE_URL,
  noindex: true,
}));

app.listen(PORT, () => console.log(`KeyDog site → http://localhost:${PORT}`));
