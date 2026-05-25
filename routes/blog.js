const express = require('express');
const blog = require('../lib/blog');

const router = express.Router();

router.get('/', (req, res) => {
  const baseUrl = req.app.locals.baseUrl;
  const posts = blog.all();
  const categories = blog.categories();
  res.render('blog/index', {
    title: 'The KeyDog Blog — Key & Door Management for Campus Facilities',
    description: 'Field notes, product releases, customer stories, and industry analysis from the team building KeyDog — key and door management for campus facilities teams.',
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
    title: `${match} — The KeyDog Blog`,
    description: `${match} posts from the KeyDog team — key and door management for campus facilities.`,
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
    title: `${author.name} — The KeyDog Blog`,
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
    title: `${post.title} — KeyDog`,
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
