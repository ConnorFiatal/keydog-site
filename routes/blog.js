const express = require('express');
const blog = require('../lib/blog');

const router = express.Router();

// Old addresses from the previous web product.
const MOVED = {
  '/customer-story-boarding-school-onboarding': '/worked-example-loading-1200-keys',
  '/customer-story-community-college-lost-keys': '/worked-example-lost-master-key',
  '/customer-story-school-district-consolidation': '/worked-example-three-key-lists',
  '/floor-plans-from-pdf-to-live-access-map': '/floor-plans',
  '/higher-ed-soc2-2026': '/key-control-vendor-security-questions',
  '/key-agreements-pdf-workflows': '/key-control-agreements',
  '/one-instance-per-customer': '/where-keydog-keeps-your-records',
  '/release-notes-2-3-kiosks-bulk-imports': '/importing-keys-and-doors',
  '/release-notes-2-4-permissions-engine': '/key-requests-roles-reports',
  '/category/customer-story': '/category/worked-example',
  '/category/release-notes': '/category/feature',
  '/category/product': '/category/feature',
};
router.get(Object.keys(MOVED), (req, res) => res.redirect(301, `/blog${MOVED[req.path.toLowerCase().replace(/\/$/, '')]}`));

router.get('/', (req, res) => {
  const baseUrl = req.app.locals.baseUrl;
  const posts = blog.all();
  const categories = blog.categories();
  res.render('blog/index', {
    title: 'The KeyDog Blog · Master Key Systems & Key Control',
    description: 'Articles on master key system design, pinning, recovery and key control.',
    canonical: `${baseUrl}/blog`,
    posts,
    categories,
    featured: posts[0],
    rest: posts.slice(1),
    activeCategory: null,
  });
});

router.get('/category/:cat', (req, res, next) => {
  const baseUrl = req.app.locals.baseUrl;
  const all = blog.all();
  const cat = req.params.cat;
  const match = blog.categories().find(c => c.toLowerCase().replace(/\s+/g, '-') === cat);
  if (!match) return next();
  const posts = all.filter(p => p.category === match);
  res.render('blog/index', {
    title: `${match} · The KeyDog Blog`,
    description: `${match} posts on master key systems and key control.`,
    canonical: `${baseUrl}/blog/category/${cat}`,
    posts,
    categories: blog.categories(),
    featured: posts[0],
    rest: posts.slice(1),
    activeCategory: match,
  });
});

router.get('/author/:slug', (req, res, next) => {
  const baseUrl = req.app.locals.baseUrl;
  const author = blog.author(req.params.slug);
  if (!author) return next();
  const posts = blog.byAuthor(req.params.slug);
  res.render('blog/author', {
    title: `${author.name} · The KeyDog Blog`,
    description: `${author.name}, ${author.title}. ${author.short}`,
    canonical: `${baseUrl}/blog/author/${author.slug}`,
    author,
    posts,
  });
});

router.get('/:slug', (req, res, next) => {
  const baseUrl = req.app.locals.baseUrl;
  const post = blog.bySlug(req.params.slug);
  if (!post) return next();
  const all = blog.all();
  const idx = all.findIndex(p => p.slug === post.slug);
  const related = all
    .filter(p => p.slug !== post.slug && (p.category === post.category || p.authorSlug === post.authorSlug))
    .slice(0, 3);
  res.render('blog/post', {
    title: `${post.title} · KeyDog`,
    description: post.description,
    canonical: `${baseUrl}/blog/${post.slug}`,
    post,
    related,
    next: all[idx - 1] || null,
    prev: all[idx + 1] || null,
    formatDate: blog.formatDate,
  });
});

module.exports = router;
