/* Static portfolio: zero-fetch, zero-animation tab navigation. */
const PAGE_META = {"index": {"title": "Niru Shakya | Water Resources & Hydraulic Engineer, Nepal", "description": "Portfolio of Niru Shakya, civil engineer in Nepal specialising in hydrology, hydraulic modelling, structural design and flood risk research using remote sensing and machine learning.", "canonical": "https://nirushakya.com.np/"}, "about": {"title": "About | Niru Shakya, Water Resources Engineer", "description": "Career timeline, education and research interests of Niru Shakya: Water Resources Engineer at ShadowFlux, former hydraulic modeller at Prixa Consultancy, Master’s in Water Resources Engineering (Pulchowk Campus).", "canonical": "https://nirushakya.com.np/about.html"}, "projects": {"title": "Projects | Niru Shakya, Hydrology, Water Supply & Structures", "description": "Selected projects by Niru Shakya: HEC-RAS flood modelling, check dam design, water supply network modelling, flood early-warning for hydropower, structural design and flood mapping with machine learning.", "canonical": "https://nirushakya.com.np/projects.html"}, "research": {"title": "Research | Flood Mapping with Remote Sensing & Machine Learning, Koshi Basin", "description": "Master’s thesis by Niru Shakya: spatiotemporal mapping of flood occurrence in the Koshi River Basin using remote sensing, Google Earth Engine, Random Forest and XGBoost, validated against ICIMOD flood maps.", "canonical": "https://nirushakya.com.np/research.html"}, "skills": {"title": "Skills | HEC-RAS, WaterGEMS, ETABS, GIS & Python | Niru Shakya", "description": "Technical skills of Niru Shakya by application: hydrology and flood modelling, water supply networks, structural analysis, GIS and remote sensing, and engineering software training.", "canonical": "https://nirushakya.com.np/skills.html"}, "contact": {"title": "Contact | Niru Shakya", "description": "Contact Niru Shakya, civil engineer in Patan, Lalitpur, Nepal, for research collaboration, hydrology and hydraulic modelling work, structural design or software training.", "canonical": "https://nirushakya.com.np/contact.html"}};
(function () {
  'use strict';
  var main = document.getElementById('main');
  var nav = document.getElementById('site-nav');
  var menu = document.querySelector('.menu-btn');
  var local = location.protocol === 'file:';
  var pages = Object.keys(PAGE_META);
  var panels = new Map();
  var active = null;
  var currentRoute = null;
  var savedScroll = new Map();
  var entryId = null;
  var sequence = 0;
  var filePath = location.pathname;
  var directory = location.pathname.replace(/[^/]*$/, '');
  var filters, projects, count;
  var selectedFilter = 'all';
  var pendingScroll = false;

  function closeMenu() {
    if (!nav || !menu) return;
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }
  if (menu && nav) {
    menu.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
    window.addEventListener('resize', function () { if (window.innerWidth > 860) closeMenu(); });
  }
  var year = document.getElementById('yr');
  if (year) year.textContent = new Date().getFullYear();
  if (!main) return;
  main.querySelectorAll('[data-view]').forEach(function (p) { panels.set(p.dataset.view, p); });
  if (panels.size !== pages.length) return; // 404 uses native navigation.

  filters = Array.from(panels.get('projects').querySelectorAll('.filters button'));
  projects = Array.from(panels.get('projects').querySelectorAll('.proj'));
  count = panels.get('projects').querySelector('#count');
  function validFilter(cat) { return filters.some(function (b) { return b.dataset.filter === cat; }); }
  function applyFilter(cat) {
    selectedFilter = validFilter(cat) ? cat : 'all';
    var shown = 0;
    projects.forEach(function (p) {
      var visible = selectedFilter === 'all' || (p.dataset.cat || '').split(/\s+/).includes(selectedFilter);
      p.hidden = !visible;
      if (visible) shown++;
    });
    filters.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.filter === selectedFilter)); });
    if (count) count.textContent = shown + (shown === 1 ? ' project' : ' projects');
  }

  function decode(text) { try { return decodeURIComponent(text); } catch (_) { return text; } }
  function pageFromPath(path) {
    var name = path.split('/').pop() || 'index.html';
    name = name.replace(/\.html$/, '');
    return panels.has(name) ? name : null;
  }
  function readRoute() {
    var hash = location.hash.slice(1);
    if (hash.indexOf('view=') === 0) {
      var params = new URLSearchParams(hash);
      var view = params.get('view');
      if (panels.has(view)) return { page: view, section: params.get('section') || '' };
    }
    return { page: pageFromPath(location.pathname) || main.dataset.initialView || 'index', section: decode(hash) };
  }
  function routeURL(r) {
    var url = new URL(location.href);
    if (local) {
      // Same document and file path on every tab, including local preview.
      var params = new URLSearchParams({ view: r.page });
      if (r.section) params.set('section', r.section);
      url.hash = params.toString();
    } else {
      // Preserve normal, shareable URLs for the hosted .com.np website.
      url.pathname = directory + (r.page === 'index' ? (filePath.endsWith('/') ? '' : 'index.html') : r.page + '.html');
      url.search = '';
      url.hash = r.section || '';
    }
    return url.href;
  }
  function sameRoute(a, b) { return a && b && a.page === b.page && a.section === b.section; }

  function id() { return Date.now().toString(36) + '-' + (++sequence); }
  function remember() {
    if (!pendingScroll && entryId) savedScroll.set(entryId, { x: window.scrollX, y: window.scrollY });
  }
  function saveHistory(r, mode) {
    if (mode === 'push') {
      entryId = id();
      try { history.pushState({ portfolioEntry: entryId }, '', routeURL(r)); }
      catch (_) { location.hash = new URL(routeURL(r)).hash; }
    } else if (mode === 'replace') {
      try { history.replaceState({ portfolioEntry: entryId }, '', routeURL(r)); }
      catch (_) { location.replace(routeURL(r)); }
    }
  }
  function setMetadata(page) {
    var info = PAGE_META[page];
    document.title = info.title;
    ['meta[name="description"]','meta[property="og:description"]','meta[name="twitter:description"]'].forEach(function (s) {
      var e = document.querySelector(s); if (e) e.content = info.description;
    });
    ['meta[property="og:title"]','meta[name="twitter:title"]'].forEach(function (s) {
      var e = document.querySelector(s); if (e) e.content = info.title;
    });
    var canonical = document.querySelector('link[rel="canonical"]');
    var ogUrl = document.querySelector('meta[property="og:url"]');
    if (canonical) canonical.href = info.canonical;
    if (ogUrl) ogUrl.content = info.canonical;
  }

  function setActiveNav(page) {
    if (!nav) return;
    nav.querySelectorAll('a').forEach(function (a) {
      var selected = pageFromPath(new URL(a.getAttribute('href'), location.href).pathname) === page;
      if (selected) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
  }
  function jumpTo(r, restored) {
    if (restored) { window.scrollTo(restored.x, restored.y); return; }
    var panel = panels.get(r.page);
    var target = r.section && document.getElementById(r.section);
    if (target && panel.contains(target) && !target.hidden) target.scrollIntoView({block:'start', behavior:'instant'});
    else window.scrollTo(0,0);
  }
  function render(r, options) {
    options = options || {};
    if (!panels.has(r.page)) return;
    var changed = active !== r.page;
    pendingScroll = true;
    // No animation, opacity changes, fetching, or DOM replacement.
    // Changing visibility and scroll in the same JS task prevents intermediate frames.
    document.documentElement.classList.add('is-swapping');
    if (changed && active !== null) window.scrollTo(0,0);
    panels.forEach(function (p,k) { p.hidden = k !== r.page; });
    if (r.page === 'projects') applyFilter(r.section);
    active = r.page;
    currentRoute = r;
    setMetadata(active);
    setActiveNav(active);
    closeMenu();
    if (options.focus && changed) {
      main.setAttribute('tabindex','-1');
      main.focus({preventScroll:true});
    }
    if (!options.keepScroll) jumpTo(r, options.restored);
    document.documentElement.classList.remove('is-swapping');
    pendingScroll = false;
    remember();
  }
  function go(r, mode, options) {
    options = options || {};
    remember();
    if (mode && !sameRoute(currentRoute,r)) saveHistory(r,mode);
    render(r,options);
  }

  // Prevent full page navigation from the header, footer and project cards.
  document.addEventListener('click',function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    var a = e.target.closest && e.target.closest('a');
    if (!a || a.hasAttribute('download') || (a.target && a.target !== '_self')) return;
    var href = a.getAttribute('href') || '';
    if (href[0] === '#') return; // skip link/within-view anchors
    var u; try { u = new URL(a.href, location.href); } catch (_) { return; }
    if (u.protocol !== location.protocol || u.host !== location.host ||
        u.pathname.replace(/[^/]*$/, '') !== directory) return;
    var dest = pageFromPath(u.pathname);
    if (!dest) return;
    e.preventDefault();
    go({page:dest,section:decode(u.hash.slice(1))}, 'push', {focus:e.detail===0});
  });

  filters.forEach(function (b) {
    b.addEventListener('click',function () {
      var cat=b.dataset.filter;
      go({page:'projects',section:cat==='all'?'':cat},'replace',{keepScroll:true});
    });
  });

  // Restore the correct tab and optional scroll position on Back/Forward.
  function historyChanged(e) {
    var route=readRoute();
    if (sameRoute(currentRoute,route)) return;
    var state = (e && e.state) || history.state || {};
    entryId = state.portfolioEntry || id();
    render(route,{restored:savedScroll.get(entryId)});
  }
  window.addEventListener('popstate',historyChanged);
  window.addEventListener('hashchange',historyChanged);
  window.addEventListener('scroll',remember,{passive:true});
  if ('scrollRestoration' in history) history.scrollRestoration='manual';
  entryId=(history.state && history.state.portfolioEntry) || id();
  try { history.replaceState({portfolioEntry:entryId},'',location.href); } catch (_) {}
  render(readRoute(),{});

  // Decode locally loaded images once, asynchronously, without gating any tab.
  var decodeImages = function () {
    main.querySelectorAll('img').forEach(function (img) {
      if (img.decode) img.decode().catch(function () {});
    });
  };
  if ('requestIdleCallback' in window) requestIdleCallback(decodeImages,{timeout:1000});
  else setTimeout(decodeImages,100);
})();
