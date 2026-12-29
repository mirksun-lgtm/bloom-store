const CART_KEY = 'bloom-cart';

const state = {
  config: null,
  cart: [],
  catalog: { category: 'all', query: '', sort: 'popular' },
  productPage: null
};

const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[ch]));

const money = (value) => `${value} ${state.config?.currency || 'BYN'}`;

const isDemo = () => Boolean(state.config?.demo?.enabled);

const demoBadge = () => esc(state.config?.demo?.badge || 'ДЕМО');

const renderDemoBar = () => {
  if (!isDemo()) return;
  const bar = document.createElement('div');
  bar.className = 'demo-bar';
  bar.setAttribute('role', 'note');
  bar.innerHTML = `
    <span class="demo-bar__badge">${demoBadge()}</span>
    <span>${esc(state.config.demo.notice || 'Демо-сайт для портфолио — не действующий магазин.')}</span>`;
  document.body.prepend(bar);
};

const icons = {
  flower: '<path d="M12 12c0-4 2-6 4-6s2 3-1 5c3-1 5 1 4 3s-4 2-5-1c1 3-1 5-2 5s-3-2-2-5c-1 3-4 3-5 1s1-4 4-3c-3-2-1-5 1-5s2 2 2 6Z"/><circle cx="12" cy="15" r="1.2"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/>',
  chat: '<path d="M4 5h16v11H9l-5 4V5Z"/><path d="M8 9h8M8 12h5"/>',
  truck: '<path d="M3 6h11v10H3zM14 9h4l3 4v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>'
};

const featureIcon = (name) => `
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    ${icons[name] || icons.flower}
  </svg>`;

const loadCart = () => {
  try {
    const value = JSON.parse(localStorage.getItem(CART_KEY));
    if (!Array.isArray(value)) return [];
    return value
      .filter((item) => item && item.id && Number(item.qty) > 0)
      .map((item) => ({
        id: item.id,
        size: typeof item.size === 'string' && item.size ? item.size : null,
        qty: Math.min(99, Math.max(1, Number(item.qty) || 1))
      }));
  } catch {
    return [];
  }
};

const saveCart = () => {
  localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
};

const findProduct = (id) => state.config?.products?.find((p) => p.id === id);

const categoryName = (id) => state.config?.categories?.find((c) => c.id === id)?.name || '';

const sizePrice = (product, size) => {
  if (!size) return product.price;
  if (typeof size.price === 'number') return size.price;
  return Math.round(product.price * (Number(size.multiplier) || 1));
};

const variantPrice = (product, sizeName) => {
  if (!sizeName) return product.price;
  const size = product.sizes?.find((s) => s.name === sizeName);
  return size ? sizePrice(product, size) : product.price;
};

const cartKey = (id, size) => `${id}|${size || ''}`;

const parseCartKey = (key) => {
  const index = key.indexOf('|');
  return { id: key.slice(0, index), size: key.slice(index + 1) || null };
};

const cartCount = () => state.cart.reduce((sum, item) => sum + item.qty, 0);

const updateCartBadge = () => {
  const badge = document.querySelector('.cart-btn__badge');
  if (!badge) return;
  const count = cartCount();
  badge.textContent = String(count);
  badge.hidden = count === 0;
};

const applyTheme = (theme = {}) => {
  const map = {
    background: '--bg', primary: '--primary', sage: '--sage',
    rose: '--rose', sand: '--sand', text: '--text',
    muted: '--muted', surface: '--surface'
  };
  for (const [key, cssVar] of Object.entries(map)) {
    if (theme[key]) document.documentElement.style.setProperty(cssVar, theme[key]);
  }
};

const renderHeader = (config) => {
  const nav = (config.nav || []).map((item) =>
    `<a href="${esc(item.href)}">${esc(item.label)}</a>`
  ).join('');

  const logo = config.logo
    ? `<img src="${esc(config.logo)}" alt="" width="40" height="40" />`
    : '';

  document.getElementById('site-header').innerHTML = `
    <div class="container site-header__inner">
      <a class="brand" href="./" aria-label="${esc(config.businessName)}">
        ${logo}<span class="brand__name">${esc(config.businessName)}</span>${isDemo() ? `<span class="demo-badge">${demoBadge()}</span>` : ''}
      </a>
      <nav class="nav" id="site-nav" aria-label="Основная навигация">${nav}</nav>
      <div class="header-actions">
        <button class="icon-btn cart-btn" type="button" data-cart-open aria-label="Открыть корзину">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.4a1 1 0 0 0 1-.8L20 7H6"/>
            <circle cx="9.5" cy="20" r="1.3"/><circle cx="17.5" cy="20" r="1.3"/>
          </svg>
          <span class="cart-btn__badge" hidden>0</span>
        </button>
        <button class="btn btn--primary header-cta" type="button" data-cart-open>Заказать</button>
        <button class="icon-btn burger" id="burger" type="button" aria-label="Меню" aria-expanded="false" aria-controls="site-nav">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16"/>
          </svg>
        </button>
      </div>
    </div>`;

  const burger = document.getElementById('burger');
  const siteNav = document.getElementById('site-nav');
  burger.addEventListener('click', () => {
    const open = siteNav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
  });
  siteNav.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      siteNav.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });
};

const renderHero = (hero = {}) => `
  <section class="hero" id="top" aria-labelledby="hero-title">
    <div class="container hero__inner">
      <div class="hero__content">
        ${isDemo() ? `<p class="demo-chip">${demoBadge()} · проект для портфолио</p>` : ''}
        <p class="hero__eyebrow">${esc(hero.eyebrow || '')}</p>
        <h1 class="hero__title" id="hero-title">${esc(hero.title)}</h1>
        <p class="hero__subtitle">${esc(hero.subtitle)}</p>
        <a class="btn btn--primary" href="${esc(hero.buttonHref || 'catalog.html')}">${esc(hero.button || 'Выбрать букет')}</a>
      </div>
      <figure class="hero__media">
        <img src="${esc(hero.image)}" alt="${esc(hero.imageAlt || hero.title)}" fetchpriority="high" width="1200" height="900" />
      </figure>
    </div>
  </section>`;

const renderCategories = (config) => {
  const categories = config.categories || [];
  if (!categories.length) return '';
  const title = config.sections?.categories?.title || 'Популярные категории';
  return `
    <section class="section categories" aria-labelledby="categories-title">
      <div class="container">
        <div class="section-head section-head--center">
          <h2 id="categories-title">${esc(title)}</h2>
        </div>
        <div class="categories-grid">
          ${categories.map((cat) => `
            <a class="category-card" href="catalog.html?category=${encodeURIComponent(cat.id)}">
              <span class="category-card__media">
                <img src="${esc(cat.image)}" alt="${esc(cat.name)}" loading="lazy" width="700" height="700" />
              </span>
              <span class="category-card__body">
                <span class="category-card__name">${esc(cat.name)}</span>
                ${cat.note ? `<span class="category-card__note">${esc(cat.note)}</span>` : ''}
              </span>
            </a>`).join('')}
        </div>
      </div>
    </section>`;
};

const productCard = (product) => {
  const href = `product.html?id=${encodeURIComponent(product.id)}`;
  return `
    <article class="product-card">
      <a class="product-card__media" href="${href}" aria-label="${esc(product.name)}">
        <img src="${esc(product.image)}" alt="${esc(product.name)}" loading="lazy" width="700" height="700" />
      </a>
      <div class="product-card__body">
        <h3 class="product-card__name"><a href="${href}">${esc(product.name)}</a></h3>
        <p class="product-card__price">${money(product.price)}</p>
        <p class="product-card__desc">${esc(product.description)}</p>
        <div class="product-card__actions">
          <a class="btn btn--outline btn--sm" href="${href}">Подробнее</a>
          <button class="btn btn--primary btn--sm" type="button" data-add-to-cart="${esc(product.id)}">В корзину</button>
        </div>
      </div>
    </article>`;
};

const renderProductsSection = (config) => {
  const section = config.sections?.products || {};
  return `
    <section class="section products" id="popular" aria-labelledby="products-title">
      <div class="container">
        <div class="section-head">
          <div>
            <h2 id="products-title">${esc(section.title || 'Популярные букеты')}</h2>
            ${section.note ? `<p class="section-head__note">${esc(section.note)}</p>` : ''}
          </div>
          <a class="text-link" href="catalog.html">Весь каталог →</a>
        </div>
        <div class="products-grid" id="products-grid"></div>
      </div>
    </section>`;
};

const renderProductsGrid = () => {
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  const featured = (state.config.products || []).filter((product) => product.featured);
  grid.innerHTML = featured.map(productCard).join('');
};

const renderDelivery = (config) => {
  const delivery = config.sections?.delivery;
  if (!delivery) return '';
  const details = (delivery.details || []).map((item) => `<li>${esc(item)}</li>`).join('');
  return `
    <section class="section delivery" id="delivery" aria-labelledby="delivery-title">
      <div class="container">
        <div class="delivery-banner">
          <div class="delivery-banner__content">
            <p class="delivery-banner__eyebrow">Доставка по ${esc(config.city || 'Минску')}</p>
            <h2 id="delivery-title">${esc(delivery.title)}</h2>
            <p>${esc(delivery.text)}</p>
          </div>
          ${details ? `
            <button class="btn btn--outline" type="button" data-delivery-toggle aria-expanded="false" aria-controls="delivery-details">
              ${esc(delivery.button || 'Узнать больше')}
            </button>` : ''}
        </div>
        ${details ? `<ul class="delivery-details" id="delivery-details" hidden>${details}</ul>` : ''}
      </div>
    </section>`;
};

const renderFeatures = (config) => {
  const features = config.sections?.features;
  if (!features?.items?.length) return '';
  return `
    <section class="section features" id="about" aria-labelledby="features-title">
      <div class="container">
        <div class="section-head">
          <div>
            <h2 id="features-title">${esc(features.title)}</h2>
            ${features.text ? `<p class="section-head__text">${esc(features.text)}</p>` : ''}
          </div>
        </div>
        <ul class="features-grid">
          ${features.items.map((item) => `
            <li class="feature">
              <span class="feature__icon">${featureIcon(item.icon)}</span>
              <span class="feature__title">${esc(item.title)}</span>
              <span class="feature__text">${esc(item.text)}</span>
            </li>`).join('')}
        </ul>
      </div>
    </section>`;
};

const renderReviews = (config) => {
  if (config.showReviews === false) return '';
  const reviews = config.reviews || [];
  if (!reviews.length) return '';
  const section = config.sections?.reviews || {};
  return `
    <section class="section reviews" aria-labelledby="reviews-title">
      <div class="container">
        <div class="section-head">
          <div>
            <h2 id="reviews-title">${esc(section.title || 'Отзывы')}${isDemo() ? ` <span class="demo-badge">${demoBadge()}</span>` : ''}</h2>
            ${section.note ? `<p class="section-head__note">${esc(section.note)}</p>` : ''}
          </div>
        </div>
        <div class="reviews-grid">
          ${reviews.map((review) => `
            <article class="review-card">
              <p class="review-card__stars" aria-label="Оценка ${Number(review.rating) || 5} из 5">${'★'.repeat(Number(review.rating) || 5)}</p>
              <blockquote>«${esc(review.text)}»</blockquote>
              <footer class="review-card__author">
                <span class="review-card__avatar" aria-hidden="true">${esc(String(review.name || '?').trim().charAt(0))}</span>
                <span>${esc(review.name)}</span>
              </footer>
            </article>`).join('')}
        </div>
      </div>
    </section>`;
};

const renderGallery = (config) => {
  if (config.showGallery === false) return '';
  const gallery = config.gallery || [];
  if (!gallery.length) return '';
  const section = config.sections?.gallery || {};
  return `
    <section class="section gallery" aria-labelledby="gallery-title">
      <div class="container">
        <div class="section-head">
          <div>
            <h2 id="gallery-title">${esc(section.title || 'Галерея')}</h2>
            ${section.note ? `<p class="section-head__note">${esc(section.note)}</p>` : ''}
          </div>
        </div>
        <div class="gallery-grid">
          ${gallery.map((item) => `
            <figure class="gallery-item">
              <img src="${esc(item.image)}" alt="${esc(item.alt || '')}" loading="lazy" width="800" height="800" />
            </figure>`).join('')}
        </div>
      </div>
    </section>`;
};

const contactHref = (type, value) => {
  if (!value) return '';
  if (/^https?:\/\//i.test(value)) return value;
  if (type === 'telegram') return `https://t.me/${value.replace(/^@/, '')}`;
  if (type === 'whatsapp') return `https://wa.me/${value.replace(/\D/g, '')}`;
  if (type === 'phone') return `tel:${value.replace(/\s/g, '')}`;
  return value;
};

const hasMessenger = (type) => Boolean(String(state.config?.[type] || '').trim());

const orderUrl = (type, text) => {
  const raw = String(state.config?.[type] || '').trim();
  if (!raw) return '';
  try {
    let url;
    if (/^https?:\/\//i.test(raw)) url = new URL(raw);
    else if (type === 'telegram') url = new URL(`https://t.me/${raw.replace(/^@/, '')}`);
    else if (type === 'whatsapp') url = new URL(`https://wa.me/${raw.replace(/\D/g, '')}`);
    else return '';
    url.searchParams.set('text', text);
    return url.toString();
  } catch {
    return '';
  }
};

const formatOrderText = (items) => {
  const lines = items.map((item, index) => {
    const variant = item.size ? `, размер: ${item.size}` : '';
    return `${index + 1}. ${item.product.name}${variant} — ${item.qty} шт., ${money(item.price)} × ${item.qty} = ${money(item.price * item.qty)}`;
  });
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  return `Здравствуйте! Хочу оформить заказ в ${state.config.businessName}:\n${lines.join('\n')}\nИтого: ${money(total)}\n\nПодтвердите, пожалуйста, наличие и условия доставки.`;
};

const renderOrderActions = (items) => {
  if (!items.length) return '';
  const text = formatOrderText(items);
  const links = [];
  if (hasMessenger('telegram')) links.push({ label: 'Заказать в Telegram', href: orderUrl('telegram', text) });
  if (hasMessenger('whatsapp')) links.push({ label: 'Заказать в WhatsApp', href: orderUrl('whatsapp', text) });
  const buttons = links
    .filter((link) => link.href)
    .map((link, index) => `<a class="btn ${index === 0 ? 'btn--primary' : 'btn--outline'} btn--full" href="${esc(link.href)}" target="_blank" rel="noopener noreferrer">${esc(link.label)}</a>`);

  if (!buttons.length) {
    return `<div class="order-demo">
      <strong>Демо-режим</strong>
      <p>Онлайн-заказ не подключён: укажите <code>telegram</code> или <code>whatsapp</code> в <code>config/store.json</code>. Корзина хранится только в вашем браузере, оплата не проводится.</p>
    </div>`;
  }
  return `<div class="order-actions">${buttons.join('')}</div>
    <p class="order-note">Откроется мессенджер с готовым сообщением — останется его отправить. Оплата на сайте не проводится.</p>`;
};

const renderFooter = (config) => {
  const nav = (config.nav || []).map((item) =>
    `<li><a href="${esc(item.href)}">${esc(item.label)}</a></li>`
  ).join('');

  const contactRows = [
    config.phone && `<li><span class="footer__label">Телефон</span><a href="${esc(contactHref('phone', config.phone))}">${esc(config.phone)}</a></li>`,
    config.address && `<li><span class="footer__label">Адрес</span><span>${esc(config.address)}</span></li>`,
    config.workingHours && `<li><span class="footer__label">График работы</span><span>${esc(config.workingHours)}</span></li>`,
    config.telegram && `<li><span class="footer__label">Telegram</span><a href="${esc(contactHref('telegram', config.telegram))}" target="_blank" rel="noopener">${esc(config.telegram)}</a></li>`,
    config.whatsapp && `<li><span class="footer__label">WhatsApp</span><a href="${esc(contactHref('whatsapp', config.whatsapp))}" target="_blank" rel="noopener">${esc(config.whatsapp)}</a></li>`
  ].filter(Boolean).join('');

  const logo = config.logoLight
    ? `<img class="footer__logo" src="${esc(config.logoLight)}" alt="" width="36" height="36" />`
    : config.logo
      ? `<img class="footer__logo footer__logo--invert" src="${esc(config.logo)}" alt="" width="36" height="36" />`
      : '';

  document.getElementById('site-footer').innerHTML = `
    <div class="container footer__inner" id="contacts">
      <div class="footer__col footer__brand">
        <a class="brand brand--footer" href="./">
          ${logo}<span class="brand__name">${esc(config.businessName)}</span>
        </a>
        <p class="footer__tagline">${esc(config.tagline || '')}</p>
        ${isDemo() ? `
          <p class="footer__demo-notice">
            <span class="demo-badge">${demoBadge()}</span>
            <span>Демо-сайт для портфолио. Не является действующим магазином; цены, контакты и отзывы — примеры.</span>
          </p>` : ''}
      </div>
      <div class="footer__col">
        <h2 class="footer__title">Навигация</h2>
        <ul class="footer__list">${nav}</ul>
      </div>
      <div class="footer__col">
        <h2 class="footer__title">Контакты</h2>
        ${contactRows
          ? `<ul class="footer__list footer__contacts">${contactRows}</ul>`
          : `<p class="footer__demo">Контакты не настроены${isDemo() ? ' — демо-режим' : ''}. Заполните поля phone, address и workingHours в config/store.json.</p>`}
      </div>
      <div class="footer__col">
        <h2 class="footer__title">Информация</h2>
        <p class="footer__text">${esc(config.deliveryDescription || 'Условия доставки настраиваются в конфигурации.')}</p>
        <ul class="footer__list">
          <li><a href="legal.html#privacy">Политика обработки персональных данных</a></li>
          <li><a href="legal.html#delivery-payment">Условия доставки и оплаты</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container footer-bottom__inner">
        <span>© ${new Date().getFullYear()} ${esc(config.businessName)}</span>
        <span>Реквизиты продавца и УНП заполняются владельцем бизнеса перед запуском.</span>
      </div>
    </div>`;
};

const renderMain = (config) => {
  document.getElementById('app').innerHTML = [
    renderHero(config.hero),
    config.showCategories === false ? '' : renderCategories(config),
    config.showProducts === false ? '' : renderProductsSection(config),
    config.showDelivery === false ? '' : renderDelivery(config),
    config.showFeatures === false ? '' : renderFeatures(config),
    config.showReviews === false ? '' : renderReviews(config),
    config.showGallery === false ? '' : renderGallery(config)
  ].join('');
  if (config.showProducts !== false) renderProductsGrid();
};

/* Catalog */
const initCatalogState = (config) => {
  const params = new URLSearchParams(location.search);
  const category = params.get('category');
  const validCategory = (config.categories || []).some((c) => c.id === category);
  state.catalog.category = validCategory ? category : 'all';
  state.catalog.query = params.get('q') || '';
  const sort = params.get('sort');
  state.catalog.sort = ['popular', 'price-asc', 'price-desc'].includes(sort) ? sort : 'popular';
};

const renderCatalog = (config) => {
  const info = config.sections?.catalog || {};
  const categories = config.categories || [];
  document.getElementById('app').innerHTML = `
    <section class="catalog-page">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Хлебные крошки">
          <a href="./">Главная</a><span aria-hidden="true">/</span><span>Каталог</span>
        </nav>
        <h1 class="catalog-page__title">${esc(info.title || 'Каталог букетов')}</h1>
        <p class="catalog-page__subtitle">${esc(info.subtitle || '')}</p>
        ${isDemo() ? '<p class="demo-inline"><strong>Демо-каталог:</strong> цены, наличие и состав — примеры.</p>' : ''}
        <div class="catalog-controls">
          <label class="catalog-search">
            <span class="visually-hidden">Поиск по названию букета</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            <input type="search" id="catalog-search" placeholder="${esc(info.searchPlaceholder || 'Поиск по букетам...')}" value="${esc(state.catalog.query)}" autocomplete="off" />
          </label>
          <label class="catalog-sort">
            <span>Сортировка</span>
            <select id="catalog-sort">
              <option value="popular" ${state.catalog.sort === 'popular' ? 'selected' : ''}>По популярности</option>
              <option value="price-asc" ${state.catalog.sort === 'price-asc' ? 'selected' : ''}>Сначала дешевле</option>
              <option value="price-desc" ${state.catalog.sort === 'price-desc' ? 'selected' : ''}>Сначала дороже</option>
            </select>
          </label>
        </div>
        <div class="catalog-filters" role="group" aria-label="Категории букетов">
          <button class="filter-chip" type="button" data-catalog-category="all">Все букеты</button>
          ${categories.map((cat) => `<button class="filter-chip" type="button" data-catalog-category="${esc(cat.id)}">${esc(cat.name)}</button>`).join('')}
        </div>
        <p class="catalog-count" id="catalog-count" aria-live="polite"></p>
        <div class="products-grid" id="catalog-grid"></div>
      </div>
    </section>`;
  renderCatalogGrid();
};

const renderCatalogGrid = () => {
  const grid = document.getElementById('catalog-grid');
  if (!grid) return;
  const config = state.config;
  const { category, query, sort } = state.catalog;

  let list = (config.products || []).map((product, index) => ({ product, index }));
  if (category !== 'all') list = list.filter(({ product }) => product.category === category);
  const q = query.trim().toLowerCase();
  if (q) list = list.filter(({ product }) => product.name.toLowerCase().includes(q));

  list.sort((a, b) => {
    if (sort === 'price-asc') return a.product.price - b.product.price;
    if (sort === 'price-desc') return b.product.price - a.product.price;
    return (Number(b.product.featured) - Number(a.product.featured)) || (a.index - b.index);
  });

  grid.innerHTML = list.length
    ? list.map(({ product }) => productCard(product)).join('')
    : `<div class="catalog-empty">
         <p>По вашему запросу ничего не нашлось.</p>
         <button class="btn btn--outline" type="button" data-catalog-reset>Сбросить фильтры</button>
       </div>`;

  const count = document.getElementById('catalog-count');
  if (count) count.textContent = `Найдено: ${list.length}`;

  document.querySelectorAll('[data-catalog-category]').forEach((btn) => {
    const active = btn.dataset.catalogCategory === category;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  const params = new URLSearchParams();
  if (category !== 'all') params.set('category', category);
  if (q) params.set('q', query.trim());
  if (sort !== 'popular') params.set('sort', sort);
  const qs = params.toString();
  history.replaceState(null, '', `${location.pathname}${qs ? `?${qs}` : ''}`);
};

/* Product page */
const renderProductPage = (product, config) => {
  const app = document.getElementById('app');
  if (!product) {
    state.productPage = null;
    app.innerHTML = `
      <section class="section">
        <div class="container product-missing">
          <h1>Букет не найден</h1>
          <p>Возможно, он был убран из каталога или ссылка устарела.</p>
          <a class="btn btn--primary" href="catalog.html">Перейти в каталог</a>
        </div>
      </section>`;
    return;
  }

  state.productPage = { product, sizeIndex: 0, qty: 1 };
  const sizes = product.sizes || [];
  const currentPrice = sizePrice(product, sizes[0]);
  const related = (config.products || [])
    .filter((p) => p.id !== product.id)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 4);

  app.innerHTML = `
    <section class="product-page">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Хлебные крошки">
          <a href="./">Главная</a><span aria-hidden="true">/</span>
          <a href="catalog.html">Каталог</a><span aria-hidden="true">/</span>
          <span>${esc(product.name)}</span>
        </nav>
        <div class="product-page__grid">
          <figure class="product-page__media">
            <img src="${esc(product.image)}" alt="${esc(product.name)}" width="700" height="700" fetchpriority="high" />
          </figure>
          <div class="product-page__info">
            <p class="product-page__eyebrow">${esc(categoryName(product.category))}</p>
            <h1 class="product-page__title">${esc(product.name)}</h1>
            <p class="product-page__price" id="product-page-price">${money(currentPrice)}</p>
            ${isDemo() ? '<p class="demo-inline"><strong>Демо-товар:</strong> цена и наличие — примеры, заказ не оформляется.</p>' : ''}
            <p class="product-page__desc">${esc(product.description)}</p>
            <div class="product-page__meta">
              <div class="product-page__meta-row"><span>Состав букета</span><span>${esc(product.composition)}</span></div>
              <div class="product-page__meta-row"><span>Доставка</span><span>${esc(config.deliveryDescription || 'Условия доставки уточняются у магазина.')}</span></div>
            </div>
            ${sizes.length ? `
              <p class="product-page__label">Размер</p>
              <div class="size-options" role="group" aria-label="Размер букета">
                ${sizes.map((size, index) => `
                  <button class="size-chip${index === 0 ? ' is-active' : ''}" type="button" data-size-index="${index}" aria-pressed="${index === 0}">${esc(size.name)}</button>`).join('')}
              </div>` : ''}
            <div class="product-page__actions">
              <div class="qty-control" role="group" aria-label="Количество">
                <button type="button" data-product-qty="-1" aria-label="Уменьшить количество">−</button>
                <span id="product-qty">1</span>
                <button type="button" data-product-qty="1" aria-label="Увеличить количество">+</button>
              </div>
              <button class="btn btn--primary product-page__add" type="button" data-product-add>В корзину</button>
            </div>
            <div class="product-page__order" id="product-order-links">
              ${renderOrderActions([productOrderItem(state.productPage)])}
            </div>
            <p class="product-page__note">Цвета на фото могут немного отличаться. Демонстрационный каталог Bloom Store.</p>
          </div>
        </div>
        ${related.length ? `
          <section class="related" aria-labelledby="related-title">
            <h2 id="related-title">Похожие букеты</h2>
            <div class="products-grid">${related.map(productCard).join('')}</div>
          </section>` : ''}
      </div>
    </section>`;
};

const productOrderItem = (ctx) => {
  const { product, sizeIndex, qty } = ctx;
  const size = product.sizes?.[sizeIndex];
  return {
    product,
    size: size?.name ?? null,
    qty,
    price: sizePrice(product, size)
  };
};

const updateProductPage = () => {
  const ctx = state.productPage;
  if (!ctx) return;
  const { product, sizeIndex, qty } = ctx;
  const priceEl = document.getElementById('product-page-price');
  if (priceEl) priceEl.textContent = money(sizePrice(product, product.sizes?.[sizeIndex]));
  document.querySelectorAll('[data-size-index]').forEach((btn) => {
    const active = Number(btn.dataset.sizeIndex) === sizeIndex;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  const qtyEl = document.getElementById('product-qty');
  if (qtyEl) qtyEl.textContent = String(qty);
  const orderBox = document.getElementById('product-order-links');
  if (orderBox) orderBox.innerHTML = renderOrderActions([productOrderItem(ctx)]);
};

/* Cart */
const renderCartDrawer = () => {
  const body = document.getElementById('cart-body');
  if (!body) return;
  const items = state.cart
    .map((item) => {
      const product = findProduct(item.id);
      return product ? { ...item, product, price: variantPrice(product, item.size) } : null;
    })
    .filter(Boolean);

  if (!items.length) {
    body.innerHTML = `
      ${isDemo() ? '<p class="demo-cart-note">Демо-корзина: заказ не отправляется, оплата не проводится.</p>' : ''}
      <div class="cart-empty">
        <p>Корзина пока пуста.</p>
        <p class="cart-empty__note">${hasMessenger('telegram') || hasMessenger('whatsapp')
          ? 'Выберите букет в каталоге — мы сохраним его здесь.'
          : 'Онлайн-заказ не подключён. Выберите букет в каталоге — корзина сохранится в браузере.'}</p>
        <button class="btn btn--outline btn--full" type="button" data-cart-close>К покупкам</button>
      </div>`;
    return;
  }

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  body.innerHTML = `
    ${isDemo() ? '<p class="demo-cart-note">Демо-корзина: заказ не отправляется, оплата не проводится.</p>' : ''}
    <ul class="cart-items">
      ${items.map((item) => {
        const key = cartKey(item.id, item.size);
        return `
        <li class="cart-item">
          <img class="cart-item__img" src="${esc(item.product.image)}" alt="" width="64" height="64" loading="lazy" />
          <div class="cart-item__info">
            <p class="cart-item__name">${esc(item.product.name)}</p>
            ${item.size ? `<p class="cart-item__variant">Размер: ${esc(item.size)}</p>` : ''}
            <p class="cart-item__price">${money(item.price)}</p>
          </div>
          <div class="cart-item__qty" aria-label="Количество">
            <button type="button" data-cart-dec="${esc(key)}" aria-label="Уменьшить количество">−</button>
            <span>${item.qty}</span>
            <button type="button" data-cart-inc="${esc(key)}" aria-label="Увеличить количество">+</button>
          </div>
          <button class="cart-item__remove" type="button" data-cart-remove="${esc(key)}" aria-label="Удалить ${esc(item.product.name)}">✕</button>
        </li>`;
      }).join('')}
    </ul>
    <div class="cart-summary">
      <span>Итого</span>
      <strong>${money(total)}</strong>
    </div>
    <div class="cart-order">
      ${renderOrderActions(items)}
    </div>
    <button class="btn btn--outline btn--full" type="button" data-cart-close>Продолжить покупки</button>`;
};

let lastFocusBeforeCart = null;

const openCart = () => {
  if (document.getElementById('cart-drawer').hidden) lastFocusBeforeCart = document.activeElement;
  renderCartDrawer();
  document.getElementById('cart-drawer').hidden = false;
  document.getElementById('cart-backdrop').hidden = false;
  document.body.classList.add('no-scroll');
  document.getElementById('cart-close').focus();
};

const closeCart = () => {
  document.getElementById('cart-drawer').hidden = true;
  document.getElementById('cart-backdrop').hidden = true;
  document.body.classList.remove('no-scroll');
  if (lastFocusBeforeCart?.focus && document.contains(lastFocusBeforeCart)) lastFocusBeforeCart.focus();
};

const addToCart = (id, size = null, qty = 1) => {
  const product = findProduct(id);
  if (!product) return;
  const sizeName = product.sizes?.length ? (size || product.sizes[0].name) : null;
  const existing = state.cart.find((item) => item.id === id && (item.size || null) === sizeName);
  if (existing) existing.qty = Math.min(99, existing.qty + qty);
  else state.cart.push({ id, size: sizeName, qty: Math.min(99, Math.max(1, qty)) });
  saveCart();
  updateCartBadge();
  renderCartDrawer();
};

const bindEvents = () => {
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-cart-open]')) { openCart(); return; }
    if (e.target.closest('[data-cart-close]')) { closeCart(); return; }

    const addBtn = e.target.closest('[data-add-to-cart]');
    if (addBtn) {
      addToCart(addBtn.dataset.addToCart);
      const original = addBtn.textContent;
      addBtn.textContent = 'Добавлено';
      addBtn.disabled = true;
      setTimeout(() => { addBtn.textContent = original; addBtn.disabled = false; }, 900);
      return;
    }

    const addProduct = e.target.closest('[data-product-add]');
    if (addProduct && state.productPage) {
      const item = productOrderItem(state.productPage);
      addToCart(item.product.id, item.size, item.qty);
      const original = addProduct.textContent;
      addProduct.textContent = 'Добавлено';
      addProduct.disabled = true;
      setTimeout(() => { addProduct.textContent = original; addProduct.disabled = false; }, 900);
      return;
    }

    const sizeBtn = e.target.closest('[data-size-index]');
    if (sizeBtn && state.productPage) {
      state.productPage.sizeIndex = Number(sizeBtn.dataset.sizeIndex);
      updateProductPage();
      return;
    }

    const qtyBtn = e.target.closest('[data-product-qty]');
    if (qtyBtn && state.productPage) {
      const next = state.productPage.qty + Number(qtyBtn.dataset.productQty);
      state.productPage.qty = Math.min(99, Math.max(1, next));
      updateProductPage();
      return;
    }

    const filterBtn = e.target.closest('[data-catalog-category]');
    if (filterBtn) {
      state.catalog.category = filterBtn.dataset.catalogCategory;
      renderCatalogGrid();
      return;
    }

    if (e.target.closest('[data-catalog-reset]')) {
      state.catalog = { category: 'all', query: '', sort: 'popular' };
      const search = document.getElementById('catalog-search');
      if (search) search.value = '';
      const sort = document.getElementById('catalog-sort');
      if (sort) sort.value = 'popular';
      renderCatalogGrid();
      return;
    }

    const deliveryToggle = e.target.closest('[data-delivery-toggle]');
    if (deliveryToggle) {
      const details = document.getElementById('delivery-details');
      const open = details.hidden;
      details.hidden = !open;
      deliveryToggle.setAttribute('aria-expanded', String(open));
      deliveryToggle.textContent = open ? 'Свернуть' : 'Узнать больше';
      return;
    }

    const inc = e.target.closest('[data-cart-inc]');
    if (inc) {
      const item = state.cart.find((i) => cartKey(i.id, i.size) === inc.dataset.cartInc);
      if (item) item.qty = Math.min(99, item.qty + 1);
      saveCart(); updateCartBadge(); renderCartDrawer();
      return;
    }

    const dec = e.target.closest('[data-cart-dec]');
    if (dec) {
      const key = dec.dataset.cartDec;
      const item = state.cart.find((i) => cartKey(i.id, i.size) === key);
      if (item) {
        if (item.qty <= 1) state.cart = state.cart.filter((i) => cartKey(i.id, i.size) !== key);
        else item.qty -= 1;
      }
      saveCart(); updateCartBadge(); renderCartDrawer();
      return;
    }

    const remove = e.target.closest('[data-cart-remove]');
    if (remove) {
      const key = remove.dataset.cartRemove;
      state.cart = state.cart.filter((i) => cartKey(i.id, i.size) !== key);
      saveCart(); updateCartBadge(); renderCartDrawer();
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'catalog-search') {
      state.catalog.query = e.target.value;
      renderCatalogGrid();
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'catalog-sort') {
      state.catalog.sort = e.target.value;
      renderCatalogGrid();
    }
  });

  document.getElementById('cart-close').addEventListener('click', closeCart);
  document.getElementById('cart-backdrop').addEventListener('click', closeCart);

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!document.getElementById('cart-drawer').hidden) {
      closeCart();
      return;
    }
    const nav = document.getElementById('site-nav');
    const burger = document.getElementById('burger');
    if (nav?.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      burger?.setAttribute('aria-expanded', 'false');
      burger?.focus();
    }
  });
};

const init = async () => {
  try {
    const res = await fetch('config/store.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const config = await res.json();
    state.config = config;
    state.cart = loadCart().filter((item) => config.products?.some((p) => p.id === item.id));

    applyTheme(config.theme);
    renderDemoBar();
    const desc = document.querySelector('meta[name="description"]');
    const favicon = document.querySelector('link[rel="icon"]');
    if (favicon && config.logo) favicon.setAttribute('href', config.logo);
    const page = document.body.dataset.page || 'home';

    renderHeader(config);
    if (page === 'catalog') {
      initCatalogState(config);
      document.title = `${config.sections?.catalog?.title || 'Каталог'} — ${config.businessName}`;
      if (desc && config.sections?.catalog?.subtitle) desc.content = config.sections.catalog.subtitle;
      renderCatalog(config);
    } else if (page === 'product') {
      const id = new URLSearchParams(location.search).get('id');
      const product = findProduct(id);
      document.title = product
        ? `${product.name} — ${config.businessName}`
        : `Букет не найден — ${config.businessName}`;
      if (desc && product?.description) desc.content = product.description;
      renderProductPage(product, config);
    } else {
      document.title = `${config.businessName} — ${config.tagline || 'цветочный магазин'}`;
      if (desc && config.hero?.subtitle) desc.content = config.hero.subtitle;
      renderMain(config);
    }

    renderFooter(config);
    updateCartBadge();
    bindEvents();
  } catch (error) {
    document.getElementById('app').innerHTML =
      '<div class="container"><p>Не удалось загрузить конфигурацию сайта. Проверьте файл config/store.json.</p></div>';
    console.error('Bloom Store config error:', error);
  }
};

init();
