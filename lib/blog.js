const fs   = require('fs');
const path = require('path');
const matter = require('gray-matter');
const { marked } = require('marked');

const POSTS_DIR = path.join(__dirname, '..', 'content', 'posts');

marked.setOptions({ gfm: true, breaks: false, mangle: false, headerIds: true });

const AUTHORS = {
  'connor-fiatal': {
    slug:  'connor-fiatal',
    name:  'Connor Fiatal',
    title: 'Co-Founder · Director of Operations, GoodDog Labs',
    bio:   "Connor spent a decade designing and operating complex physical systems (semiconductor fabs, manufacturing lines, capital projects) before turning to software. He leads product development and software architecture for KeyDog.",
    short: 'Leads product and architecture at GoodDog Labs.',
    initials: 'CF',
    photo: '/img/authors/connor.jpg',
  },
  'chad-reynolds': {
    slug:  'chad-reynolds',
    name:  'Chad Reynolds',
    title: 'Co-Founder · Global Director of Sales, GoodDog Labs',
    bio:   "Chad's career spans precision industrial components, life safety systems for hospitals and federal clients, and commercial real estate operations. He leads sales for KeyDog.",
    short: 'Heads sales at GoodDog Labs.',
    initials: 'CR',
    photo: '/img/authors/chad.jpg',
  },
  'diego-guisande': {
    slug:  'diego-guisande',
    name:  'Diego Guisande',
    title: 'Co-Founder · Director of Technology and Product, GoodDog Labs',
    bio:   "Diego is a Linux and VMware administrator for the State of California. He builds the infrastructure KeyDog runs on.",
    short: 'Runs technology and product at GoodDog Labs.',
    initials: 'DG',
    photo: '/img/authors/diego.jpg',
  },
};

function loadPosts() {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const files = fs.readdirSync(POSTS_DIR).filter(f => f.endsWith('.md'));
  const posts = files.map(file => {
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), 'utf8');
    const { data, content } = matter(raw);
    const slug = data.slug || file.replace(/\.md$/, '');
    const author = AUTHORS[data.author] || null;
    const html = marked.parse(content);
    const wordCount = content.split(/\s+/).filter(Boolean).length;
    const readingMinutes = Math.max(1, Math.round(wordCount / 220));
    return {
      slug,
      title: data.title,
      description: data.description,
      date: data.date,
      updated: data.updated || null,
      dateObj: new Date(data.date),
      category: data.category || 'Article',
      tags: data.tags || [],
      hero: data.hero || null,
      heroAlt: data.heroAlt || data.title || '',
      author,
      authorSlug: data.author,
      html,
      readingMinutes,
      excerpt: data.excerpt || stripParagraph(content),
    };
  });
  posts.sort((a, b) => b.dateObj - a.dateObj);
  return posts;
}

function stripParagraph(md) {
  const first = md.trim().split(/\n\s*\n/)[0] || '';
  return first.replace(/[#>*_`]/g, '').replace(/\s+/g, ' ').trim().slice(0, 220);
}

// Front-matter dates parse as UTC midnight; format in UTC so they don't slip a day.
function formatDate(d, month = 'long') {
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month, day: 'numeric', timeZone: 'UTC' });
}

function isoDate(d) {
  return new Date(d).toISOString().slice(0, 10);
}

let _cache = null;
function all() {
  if (!_cache || process.env.NODE_ENV !== 'production') _cache = loadPosts();
  return _cache;
}

module.exports = {
  AUTHORS,
  authors: () => Object.values(AUTHORS),
  author:  (slug) => AUTHORS[slug] || null,
  all,
  bySlug:  (slug) => all().find(p => p.slug === slug),
  byAuthor: (slug) => all().filter(p => p.authorSlug === slug),
  byCategory: (cat) => all().filter(p => p.category.toLowerCase() === cat.toLowerCase()),
  categories: () => [...new Set(all().map(p => p.category))],
  formatDate,
  isoDate,
};
