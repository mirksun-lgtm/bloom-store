(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&a(l)}).observe(document,{childList:!0,subtree:!0});function s(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(n){if(n.ep)return;n.ep=!0;const o=s(n);fetch(n.href,o)}})();const T="bloom-cart",c={config:null,cart:[],catalog:{category:"all",query:"",sort:"popular"},productPage:null},r=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),m=t=>`${t} ${c.config?.currency||"BYN"}`,g=()=>!!c.config?.demo?.enabled,_=()=>r(c.config?.demo?.badge||"ДЕМО"),j=()=>{if(!g())return;const t=document.createElement("div");t.className="demo-bar",t.setAttribute("role","note"),t.innerHTML=`
    <span class="demo-bar__badge">${_()}</span>
    <span>${r(c.config.demo.notice||"Демо-сайт для портфолио — не действующий магазин.")}</span>`,document.body.prepend(t)},P={flower:'<path d="M12 12c0-4 2-6 4-6s2 3-1 5c3-1 5 1 4 3s-4 2-5-1c1 3-1 5-2 5s-3-2-2-5c-1 3-4 3-5 1s1-4 4-3c-3-2-1-5 1-5s2 2 2 6Z"/><circle cx="12" cy="15" r="1.2"/>',sparkle:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/>',chat:'<path d="M4 5h16v11H9l-5 4V5Z"/><path d="M8 9h8M8 12h5"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 4v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>'},H=t=>`
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    ${P[t]||P.flower}
  </svg>`,A=()=>{try{const t=JSON.parse(localStorage.getItem(T));return Array.isArray(t)?t.filter(e=>e&&e.id&&Number(e.qty)>0).map(e=>({id:e.id,size:typeof e.size=="string"&&e.size?e.size:null,qty:Math.min(99,Math.max(1,Number(e.qty)||1))})):[]}catch{return[]}},x=()=>{localStorage.setItem(T,JSON.stringify(c.cart))},z=t=>c.config?.products?.find(e=>e.id===t),R=t=>c.config?.categories?.find(e=>e.id===t)?.name||"",B=(t,e)=>e?typeof e.price=="number"?e.price:Math.round(t.price*(Number(e.multiplier)||1)):t.price,O=(t,e)=>{if(!e)return t.price;const s=t.sizes?.find(a=>a.name===e);return s?B(t,s):t.price},f=(t,e)=>`${t}|${e||""}`,D=()=>c.cart.reduce((t,e)=>t+e.qty,0),v=()=>{const t=document.querySelector(".cart-btn__badge");if(!t)return;const e=D();t.textContent=String(e),t.hidden=e===0},U=(t={})=>{const e={background:"--bg",primary:"--primary",sage:"--sage",rose:"--rose",sand:"--sand",text:"--text",muted:"--muted",surface:"--surface"};for(const[s,a]of Object.entries(e))t[s]&&document.documentElement.style.setProperty(a,t[s])},F=t=>{const e=(t.nav||[]).map(o=>`<a href="${r(o.href)}">${r(o.label)}</a>`).join(""),s=t.logo?`<img src="${r(t.logo)}" alt="" width="40" height="40" />`:"";document.getElementById("site-header").innerHTML=`
    <div class="container site-header__inner">
      <a class="brand" href="./" aria-label="${r(t.businessName)}">
        ${s}<span class="brand__name">${r(t.businessName)}</span>${g()?`<span class="demo-badge">${_()}</span>`:""}
      </a>
      <nav class="nav" id="site-nav" aria-label="Основная навигация">${e}</nav>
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
    </div>`;const a=document.getElementById("burger"),n=document.getElementById("site-nav");a.addEventListener("click",()=>{const o=n.classList.toggle("is-open");a.setAttribute("aria-expanded",String(o))}),n.addEventListener("click",o=>{o.target.closest("a")&&(n.classList.remove("is-open"),a.setAttribute("aria-expanded","false"))})},G=(t={})=>`
  <section class="hero" id="top" aria-labelledby="hero-title">
    <div class="container hero__inner">
      <div class="hero__content">
        ${g()?`<p class="demo-chip">${_()} · проект для портфолио</p>`:""}
        <p class="hero__eyebrow">${r(t.eyebrow||"")}</p>
        <h1 class="hero__title" id="hero-title">${r(t.title)}</h1>
        <p class="hero__subtitle">${r(t.subtitle)}</p>
        <a class="btn btn--primary" href="${r(t.buttonHref||"catalog.html")}">${r(t.button||"Выбрать букет")}</a>
      </div>
      <figure class="hero__media">
        <img src="${r(t.image)}" alt="${r(t.imageAlt||t.title)}" fetchpriority="high" width="1200" height="900" />
      </figure>
    </div>
  </section>`,Z=t=>{const e=t.categories||[];if(!e.length)return"";const s=t.sections?.categories?.title||"Популярные категории";return`
    <section class="section categories" aria-labelledby="categories-title">
      <div class="container">
        <div class="section-head section-head--center">
          <h2 id="categories-title">${r(s)}</h2>
        </div>
        <div class="categories-grid">
          ${e.map(a=>`
            <a class="category-card" href="catalog.html?category=${encodeURIComponent(a.id)}">
              <span class="category-card__media">
                <img src="${r(a.image)}" alt="${r(a.name)}" loading="lazy" width="700" height="700" />
              </span>
              <span class="category-card__body">
                <span class="category-card__name">${r(a.name)}</span>
                ${a.note?`<span class="category-card__note">${r(a.note)}</span>`:""}
              </span>
            </a>`).join("")}
        </div>
      </div>
    </section>`},I=t=>{const e=`product.html?id=${encodeURIComponent(t.id)}`;return`
    <article class="product-card">
      <a class="product-card__media" href="${e}" aria-label="${r(t.name)}">
        <img src="${r(t.image)}" alt="${r(t.name)}" loading="lazy" width="700" height="700" />
      </a>
      <div class="product-card__body">
        <h3 class="product-card__name"><a href="${e}">${r(t.name)}</a></h3>
        <p class="product-card__price">${m(t.price)}</p>
        <p class="product-card__desc">${r(t.description)}</p>
        <div class="product-card__actions">
          <a class="btn btn--outline btn--sm" href="${e}">Подробнее</a>
          <button class="btn btn--primary btn--sm" type="button" data-add-to-cart="${r(t.id)}">В корзину</button>
        </div>
      </div>
    </article>`},K=t=>{const e=t.sections?.products||{};return`
    <section class="section products" id="popular" aria-labelledby="products-title">
      <div class="container">
        <div class="section-head">
          <div>
            <h2 id="products-title">${r(e.title||"Популярные букеты")}</h2>
            ${e.note?`<p class="section-head__note">${r(e.note)}</p>`:""}
          </div>
          <a class="text-link" href="catalog.html">Весь каталог →</a>
        </div>
        <div class="products-grid" id="products-grid"></div>
      </div>
    </section>`},Y=()=>{const t=document.getElementById("products-grid");if(!t)return;const e=(c.config.products||[]).filter(s=>s.featured);t.innerHTML=e.map(I).join("")},J=t=>{const e=t.sections?.delivery;if(!e)return"";const s=(e.details||[]).map(a=>`<li>${r(a)}</li>`).join("");return`
    <section class="section delivery" id="delivery" aria-labelledby="delivery-title">
      <div class="container">
        <div class="delivery-banner">
          <div class="delivery-banner__content">
            <p class="delivery-banner__eyebrow">Доставка по ${r(t.city||"Минску")}</p>
            <h2 id="delivery-title">${r(e.title)}</h2>
            <p>${r(e.text)}</p>
          </div>
          ${s?`
            <button class="btn btn--outline" type="button" data-delivery-toggle aria-expanded="false" aria-controls="delivery-details">
              ${r(e.button||"Узнать больше")}
            </button>`:""}
        </div>
        ${s?`<ul class="delivery-details" id="delivery-details" hidden>${s}</ul>`:""}
      </div>
    </section>`},V=t=>{const e=t.sections?.features;return e?.items?.length?`
    <section class="section features" id="about" aria-labelledby="features-title">
      <div class="container">
        <div class="section-head">
          <div>
            <h2 id="features-title">${r(e.title)}</h2>
            ${e.text?`<p class="section-head__text">${r(e.text)}</p>`:""}
          </div>
        </div>
        <ul class="features-grid">
          ${e.items.map(s=>`
            <li class="feature">
              <span class="feature__icon">${H(s.icon)}</span>
              <span class="feature__title">${r(s.title)}</span>
              <span class="feature__text">${r(s.text)}</span>
            </li>`).join("")}
        </ul>
      </div>
    </section>`:""},W=t=>{if(t.showReviews===!1)return"";const e=t.reviews||[];if(!e.length)return"";const s=t.sections?.reviews||{};return`
    <section class="section reviews" aria-labelledby="reviews-title">
      <div class="container">
        <div class="section-head">
          <div>
            <h2 id="reviews-title">${r(s.title||"Отзывы")}${g()?` <span class="demo-badge">${_()}</span>`:""}</h2>
            ${s.note?`<p class="section-head__note">${r(s.note)}</p>`:""}
          </div>
        </div>
        <div class="reviews-grid">
          ${e.map(a=>`
            <article class="review-card">
              <p class="review-card__stars" aria-label="Оценка ${Number(a.rating)||5} из 5">${"★".repeat(Number(a.rating)||5)}</p>
              <blockquote>«${r(a.text)}»</blockquote>
              <footer class="review-card__author">
                <span class="review-card__avatar" aria-hidden="true">${r(String(a.name||"?").trim().charAt(0))}</span>
                <span>${r(a.name)}</span>
              </footer>
            </article>`).join("")}
        </div>
      </div>
    </section>`},Q=t=>{if(t.showGallery===!1)return"";const e=t.gallery||[];if(!e.length)return"";const s=t.sections?.gallery||{};return`
    <section class="section gallery" aria-labelledby="gallery-title">
      <div class="container">
        <div class="section-head">
          <div>
            <h2 id="gallery-title">${r(s.title||"Галерея")}</h2>
            ${s.note?`<p class="section-head__note">${r(s.note)}</p>`:""}
          </div>
        </div>
        <div class="gallery-grid">
          ${e.map(a=>`
            <figure class="gallery-item">
              <img src="${r(a.image)}" alt="${r(a.alt||"")}" loading="lazy" width="800" height="800" />
            </figure>`).join("")}
        </div>
      </div>
    </section>`},E=(t,e)=>e?/^https?:\/\//i.test(e)?e:t==="telegram"?`https://t.me/${e.replace(/^@/,"")}`:t==="whatsapp"?`https://wa.me/${e.replace(/\D/g,"")}`:t==="phone"?`tel:${e.replace(/\s/g,"")}`:e:"",q=t=>!!String(c.config?.[t]||"").trim(),k=(t,e)=>{const s=String(c.config?.[t]||"").trim();if(!s)return"";try{let a;if(/^https?:\/\//i.test(s))a=new URL(s);else if(t==="telegram")a=new URL(`https://t.me/${s.replace(/^@/,"")}`);else if(t==="whatsapp")a=new URL(`https://wa.me/${s.replace(/\D/g,"")}`);else return"";return a.searchParams.set("text",e),a.toString()}catch{return""}},X=t=>{const e=t.map((a,n)=>{const o=a.size?`, размер: ${a.size}`:"";return`${n+1}. ${a.product.name}${o} — ${a.qty} шт., ${m(a.price)} × ${a.qty} = ${m(a.price*a.qty)}`}),s=t.reduce((a,n)=>a+n.price*n.qty,0);return`Здравствуйте! Хочу оформить заказ в ${c.config.businessName}:
${e.join(`
`)}
Итого: ${m(s)}

Подтвердите, пожалуйста, наличие и условия доставки.`},C=t=>{if(!t.length)return"";const e=X(t),s=[];q("telegram")&&s.push({label:"Заказать в Telegram",href:k("telegram",e)}),q("whatsapp")&&s.push({label:"Заказать в WhatsApp",href:k("whatsapp",e)});const a=s.filter(n=>n.href).map((n,o)=>`<a class="btn ${o===0?"btn--primary":"btn--outline"} btn--full" href="${r(n.href)}" target="_blank" rel="noopener noreferrer">${r(n.label)}</a>`);return a.length?`<div class="order-actions">${a.join("")}</div>
    <p class="order-note">Откроется мессенджер с готовым сообщением — останется его отправить. Оплата на сайте не проводится.</p>`:`<div class="order-demo">
      <strong>Демо-режим</strong>
      <p>Онлайн-заказ не подключён: укажите <code>telegram</code> или <code>whatsapp</code> в <code>config/store.json</code>. Корзина хранится только в вашем браузере, оплата не проводится.</p>
    </div>`},tt=t=>{const e=(t.nav||[]).map(n=>`<li><a href="${r(n.href)}">${r(n.label)}</a></li>`).join(""),s=[t.phone&&`<li><span class="footer__label">Телефон</span><a href="${r(E("phone",t.phone))}">${r(t.phone)}</a></li>`,t.address&&`<li><span class="footer__label">Адрес</span><span>${r(t.address)}</span></li>`,t.workingHours&&`<li><span class="footer__label">График работы</span><span>${r(t.workingHours)}</span></li>`,t.telegram&&`<li><span class="footer__label">Telegram</span><a href="${r(E("telegram",t.telegram))}" target="_blank" rel="noopener">${r(t.telegram)}</a></li>`,t.whatsapp&&`<li><span class="footer__label">WhatsApp</span><a href="${r(E("whatsapp",t.whatsapp))}" target="_blank" rel="noopener">${r(t.whatsapp)}</a></li>`].filter(Boolean).join(""),a=t.logoLight?`<img class="footer__logo" src="${r(t.logoLight)}" alt="" width="36" height="36" />`:t.logo?`<img class="footer__logo footer__logo--invert" src="${r(t.logo)}" alt="" width="36" height="36" />`:"";document.getElementById("site-footer").innerHTML=`
    <div class="container footer__inner" id="contacts">
      <div class="footer__col footer__brand">
        <a class="brand brand--footer" href="./">
          ${a}<span class="brand__name">${r(t.businessName)}</span>
        </a>
        <p class="footer__tagline">${r(t.tagline||"")}</p>
        ${g()?`
          <p class="footer__demo-notice">
            <span class="demo-badge">${_()}</span>
            <span>Демо-сайт для портфолио. Не является действующим магазином; цены, контакты и отзывы — примеры.</span>
          </p>`:""}
      </div>
      <div class="footer__col">
        <h2 class="footer__title">Навигация</h2>
        <ul class="footer__list">${e}</ul>
      </div>
      <div class="footer__col">
        <h2 class="footer__title">Контакты</h2>
        ${s?`<ul class="footer__list footer__contacts">${s}</ul>`:`<p class="footer__demo">Контакты не настроены${g()?" — демо-режим":""}. Заполните поля phone, address и workingHours в config/store.json.</p>`}
      </div>
      <div class="footer__col">
        <h2 class="footer__title">Информация</h2>
        <p class="footer__text">${r(t.deliveryDescription||"Условия доставки настраиваются в конфигурации.")}</p>
        <ul class="footer__list">
          <li><a href="legal.html#privacy">Политика обработки персональных данных</a></li>
          <li><a href="legal.html#delivery-payment">Условия доставки и оплаты</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container footer-bottom__inner">
        <span>© ${new Date().getFullYear()} ${r(t.businessName)}</span>
        <span>Реквизиты продавца и УНП заполняются владельцем бизнеса перед запуском.</span>
      </div>
    </div>`},et=t=>{document.getElementById("app").innerHTML=[G(t.hero),t.showCategories===!1?"":Z(t),t.showProducts===!1?"":K(t),t.showDelivery===!1?"":J(t),t.showFeatures===!1?"":V(t),t.showReviews===!1?"":W(t),t.showGallery===!1?"":Q(t)].join(""),t.showProducts!==!1&&Y()},at=t=>{const e=new URLSearchParams(location.search),s=e.get("category"),a=(t.categories||[]).some(o=>o.id===s);c.catalog.category=a?s:"all",c.catalog.query=e.get("q")||"";const n=e.get("sort");c.catalog.sort=["popular","price-asc","price-desc"].includes(n)?n:"popular"},st=t=>{const e=t.sections?.catalog||{},s=t.categories||[];document.getElementById("app").innerHTML=`
    <section class="catalog-page">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Хлебные крошки">
          <a href="./">Главная</a><span aria-hidden="true">/</span><span>Каталог</span>
        </nav>
        <h1 class="catalog-page__title">${r(e.title||"Каталог букетов")}</h1>
        <p class="catalog-page__subtitle">${r(e.subtitle||"")}</p>
        ${g()?'<p class="demo-inline"><strong>Демо-каталог:</strong> цены, наличие и состав — примеры.</p>':""}
        <div class="catalog-controls">
          <label class="catalog-search">
            <span class="visually-hidden">Поиск по названию букета</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            <input type="search" id="catalog-search" placeholder="${r(e.searchPlaceholder||"Поиск по букетам...")}" value="${r(c.catalog.query)}" autocomplete="off" />
          </label>
          <label class="catalog-sort">
            <span>Сортировка</span>
            <select id="catalog-sort">
              <option value="popular" ${c.catalog.sort==="popular"?"selected":""}>По популярности</option>
              <option value="price-asc" ${c.catalog.sort==="price-asc"?"selected":""}>Сначала дешевле</option>
              <option value="price-desc" ${c.catalog.sort==="price-desc"?"selected":""}>Сначала дороже</option>
            </select>
          </label>
        </div>
        <div class="catalog-filters" role="group" aria-label="Категории букетов">
          <button class="filter-chip" type="button" data-catalog-category="all">Все букеты</button>
          ${s.map(a=>`<button class="filter-chip" type="button" data-catalog-category="${r(a.id)}">${r(a.name)}</button>`).join("")}
        </div>
        <p class="catalog-count" id="catalog-count" aria-live="polite"></p>
        <div class="products-grid" id="catalog-grid"></div>
      </div>
    </section>`,y()},y=()=>{const t=document.getElementById("catalog-grid");if(!t)return;const e=c.config,{category:s,query:a,sort:n}=c.catalog;let o=(e.products||[]).map((i,d)=>({product:i,index:d}));s!=="all"&&(o=o.filter(({product:i})=>i.category===s));const l=a.trim().toLowerCase();l&&(o=o.filter(({product:i})=>i.name.toLowerCase().includes(l))),o.sort((i,d)=>n==="price-asc"?i.product.price-d.product.price:n==="price-desc"?d.product.price-i.product.price:Number(d.product.featured)-Number(i.product.featured)||i.index-d.index),t.innerHTML=o.length?o.map(({product:i})=>I(i)).join(""):`<div class="catalog-empty">
         <p>По вашему запросу ничего не нашлось.</p>
         <button class="btn btn--outline" type="button" data-catalog-reset>Сбросить фильтры</button>
       </div>`;const p=document.getElementById("catalog-count");p&&(p.textContent=`Найдено: ${o.length}`),document.querySelectorAll("[data-catalog-category]").forEach(i=>{const d=i.dataset.catalogCategory===s;i.classList.toggle("is-active",d),i.setAttribute("aria-pressed",String(d))});const u=new URLSearchParams;s!=="all"&&u.set("category",s),l&&u.set("q",a.trim()),n!=="popular"&&u.set("sort",n);const h=u.toString();history.replaceState(null,"",`${location.pathname}${h?`?${h}`:""}`)},rt=(t,e)=>{const s=document.getElementById("app");if(!t){c.productPage=null,s.innerHTML=`
      <section class="section">
        <div class="container product-missing">
          <h1>Букет не найден</h1>
          <p>Возможно, он был убран из каталога или ссылка устарела.</p>
          <a class="btn btn--primary" href="catalog.html">Перейти в каталог</a>
        </div>
      </section>`;return}c.productPage={product:t,sizeIndex:0,qty:1};const a=t.sizes||[],n=B(t,a[0]),o=(e.products||[]).filter(l=>l.id!==t.id).sort((l,p)=>+(p.category===t.category)-+(l.category===t.category)).slice(0,4);s.innerHTML=`
    <section class="product-page">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Хлебные крошки">
          <a href="./">Главная</a><span aria-hidden="true">/</span>
          <a href="catalog.html">Каталог</a><span aria-hidden="true">/</span>
          <span>${r(t.name)}</span>
        </nav>
        <div class="product-page__grid">
          <figure class="product-page__media">
            <img src="${r(t.image)}" alt="${r(t.name)}" width="700" height="700" fetchpriority="high" />
          </figure>
          <div class="product-page__info">
            <p class="product-page__eyebrow">${r(R(t.category))}</p>
            <h1 class="product-page__title">${r(t.name)}</h1>
            <p class="product-page__price" id="product-page-price">${m(n)}</p>
            ${g()?'<p class="demo-inline"><strong>Демо-товар:</strong> цена и наличие — примеры, заказ не оформляется.</p>':""}
            <p class="product-page__desc">${r(t.description)}</p>
            <div class="product-page__meta">
              <div class="product-page__meta-row"><span>Состав букета</span><span>${r(t.composition)}</span></div>
              <div class="product-page__meta-row"><span>Доставка</span><span>${r(e.deliveryDescription||"Условия доставки уточняются у магазина.")}</span></div>
            </div>
            ${a.length?`
              <p class="product-page__label">Размер</p>
              <div class="size-options" role="group" aria-label="Размер букета">
                ${a.map((l,p)=>`
                  <button class="size-chip${p===0?" is-active":""}" type="button" data-size-index="${p}" aria-pressed="${p===0}">${r(l.name)}</button>`).join("")}
              </div>`:""}
            <div class="product-page__actions">
              <div class="qty-control" role="group" aria-label="Количество">
                <button type="button" data-product-qty="-1" aria-label="Уменьшить количество">−</button>
                <span id="product-qty">1</span>
                <button type="button" data-product-qty="1" aria-label="Увеличить количество">+</button>
              </div>
              <button class="btn btn--primary product-page__add" type="button" data-product-add>В корзину</button>
            </div>
            <div class="product-page__order" id="product-order-links">
              ${C([M(c.productPage)])}
            </div>
            <p class="product-page__note">Цвета на фото могут немного отличаться. Демонстрационный каталог Bloom Store.</p>
          </div>
        </div>
        ${o.length?`
          <section class="related" aria-labelledby="related-title">
            <h2 id="related-title">Похожие букеты</h2>
            <div class="products-grid">${o.map(I).join("")}</div>
          </section>`:""}
      </div>
    </section>`},M=t=>{const{product:e,sizeIndex:s,qty:a}=t,n=e.sizes?.[s];return{product:e,size:n?.name??null,qty:a,price:B(e,n)}},N=()=>{const t=c.productPage;if(!t)return;const{product:e,sizeIndex:s,qty:a}=t,n=document.getElementById("product-page-price");n&&(n.textContent=m(B(e,e.sizes?.[s]))),document.querySelectorAll("[data-size-index]").forEach(p=>{const u=Number(p.dataset.sizeIndex)===s;p.classList.toggle("is-active",u),p.setAttribute("aria-pressed",String(u))});const o=document.getElementById("product-qty");o&&(o.textContent=String(a));const l=document.getElementById("product-order-links");l&&(l.innerHTML=C([M(t)]))},$=()=>{const t=document.getElementById("cart-body");if(!t)return;const e=c.cart.map(a=>{const n=z(a.id);return n?{...a,product:n,price:O(n,a.size)}:null}).filter(Boolean);if(!e.length){t.innerHTML=`
      ${g()?'<p class="demo-cart-note">Демо-корзина: заказ не отправляется, оплата не проводится.</p>':""}
      <div class="cart-empty">
        <p>Корзина пока пуста.</p>
        <p class="cart-empty__note">${q("telegram")||q("whatsapp")?"Выберите букет в каталоге — мы сохраним его здесь.":"Онлайн-заказ не подключён. Выберите букет в каталоге — корзина сохранится в браузере."}</p>
        <button class="btn btn--outline btn--full" type="button" data-cart-close>К покупкам</button>
      </div>`;return}const s=e.reduce((a,n)=>a+n.price*n.qty,0);t.innerHTML=`
    ${g()?'<p class="demo-cart-note">Демо-корзина: заказ не отправляется, оплата не проводится.</p>':""}
    <ul class="cart-items">
      ${e.map(a=>{const n=f(a.id,a.size);return`
        <li class="cart-item">
          <img class="cart-item__img" src="${r(a.product.image)}" alt="" width="64" height="64" loading="lazy" />
          <div class="cart-item__info">
            <p class="cart-item__name">${r(a.product.name)}</p>
            ${a.size?`<p class="cart-item__variant">Размер: ${r(a.size)}</p>`:""}
            <p class="cart-item__price">${m(a.price)}</p>
          </div>
          <div class="cart-item__qty" aria-label="Количество">
            <button type="button" data-cart-dec="${r(n)}" aria-label="Уменьшить количество">−</button>
            <span>${a.qty}</span>
            <button type="button" data-cart-inc="${r(n)}" aria-label="Увеличить количество">+</button>
          </div>
          <button class="cart-item__remove" type="button" data-cart-remove="${r(n)}" aria-label="Удалить ${r(a.product.name)}">✕</button>
        </li>`}).join("")}
    </ul>
    <div class="cart-summary">
      <span>Итого</span>
      <strong>${m(s)}</strong>
    </div>
    <div class="cart-order">
      ${C(e)}
    </div>
    <button class="btn btn--outline btn--full" type="button" data-cart-close>Продолжить покупки</button>`};let L=null;const nt=()=>{document.getElementById("cart-drawer").hidden&&(L=document.activeElement),$(),document.getElementById("cart-drawer").hidden=!1,document.getElementById("cart-backdrop").hidden=!1,document.body.classList.add("no-scroll"),document.getElementById("cart-close").focus()},w=()=>{document.getElementById("cart-drawer").hidden=!0,document.getElementById("cart-backdrop").hidden=!0,document.body.classList.remove("no-scroll"),L?.focus&&document.contains(L)&&L.focus()},S=(t,e=null,s=1)=>{const a=z(t);if(!a)return;const n=a.sizes?.length?e||a.sizes[0].name:null,o=c.cart.find(l=>l.id===t&&(l.size||null)===n);o?o.qty=Math.min(99,o.qty+s):c.cart.push({id:t,size:n,qty:Math.min(99,Math.max(1,s))}),x(),v(),$()},ot=()=>{document.addEventListener("click",t=>{if(t.target.closest("[data-cart-open]")){nt();return}if(t.target.closest("[data-cart-close]")){w();return}const e=t.target.closest("[data-add-to-cart]");if(e){S(e.dataset.addToCart);const i=e.textContent;e.textContent="Добавлено",e.disabled=!0,setTimeout(()=>{e.textContent=i,e.disabled=!1},900);return}const s=t.target.closest("[data-product-add]");if(s&&c.productPage){const i=M(c.productPage);S(i.product.id,i.size,i.qty);const d=s.textContent;s.textContent="Добавлено",s.disabled=!0,setTimeout(()=>{s.textContent=d,s.disabled=!1},900);return}const a=t.target.closest("[data-size-index]");if(a&&c.productPage){c.productPage.sizeIndex=Number(a.dataset.sizeIndex),N();return}const n=t.target.closest("[data-product-qty]");if(n&&c.productPage){const i=c.productPage.qty+Number(n.dataset.productQty);c.productPage.qty=Math.min(99,Math.max(1,i)),N();return}const o=t.target.closest("[data-catalog-category]");if(o){c.catalog.category=o.dataset.catalogCategory,y();return}if(t.target.closest("[data-catalog-reset]")){c.catalog={category:"all",query:"",sort:"popular"};const i=document.getElementById("catalog-search");i&&(i.value="");const d=document.getElementById("catalog-sort");d&&(d.value="popular"),y();return}const l=t.target.closest("[data-delivery-toggle]");if(l){const i=document.getElementById("delivery-details"),d=i.hidden;i.hidden=!d,l.setAttribute("aria-expanded",String(d)),l.textContent=d?"Свернуть":"Узнать больше";return}const p=t.target.closest("[data-cart-inc]");if(p){const i=c.cart.find(d=>f(d.id,d.size)===p.dataset.cartInc);i&&(i.qty=Math.min(99,i.qty+1)),x(),v(),$();return}const u=t.target.closest("[data-cart-dec]");if(u){const i=u.dataset.cartDec,d=c.cart.find(b=>f(b.id,b.size)===i);d&&(d.qty<=1?c.cart=c.cart.filter(b=>f(b.id,b.size)!==i):d.qty-=1),x(),v(),$();return}const h=t.target.closest("[data-cart-remove]");if(h){const i=h.dataset.cartRemove;c.cart=c.cart.filter(d=>f(d.id,d.size)!==i),x(),v(),$()}}),document.addEventListener("input",t=>{t.target.id==="catalog-search"&&(c.catalog.query=t.target.value,y())}),document.addEventListener("change",t=>{t.target.id==="catalog-sort"&&(c.catalog.sort=t.target.value,y())}),document.getElementById("cart-close").addEventListener("click",w),document.getElementById("cart-backdrop").addEventListener("click",w),document.addEventListener("keydown",t=>{if(t.key!=="Escape")return;if(!document.getElementById("cart-drawer").hidden){w();return}const e=document.getElementById("site-nav"),s=document.getElementById("burger");e?.classList.contains("is-open")&&(e.classList.remove("is-open"),s?.setAttribute("aria-expanded","false"),s?.focus())})},ct=async()=>{try{const t=await fetch("config/store.json");if(!t.ok)throw new Error(`HTTP ${t.status}`);const e=await t.json();c.config=e,c.cart=A().filter(o=>e.products?.some(l=>l.id===o.id)),U(e.theme),j();const s=document.querySelector('meta[name="description"]'),a=document.querySelector('link[rel="icon"]');a&&e.logo&&a.setAttribute("href",e.logo);const n=document.body.dataset.page||"home";if(F(e),n==="catalog")at(e),document.title=`${e.sections?.catalog?.title||"Каталог"} — ${e.businessName}`,s&&e.sections?.catalog?.subtitle&&(s.content=e.sections.catalog.subtitle),st(e);else if(n==="product"){const o=new URLSearchParams(location.search).get("id"),l=z(o);document.title=l?`${l.name} — ${e.businessName}`:`Букет не найден — ${e.businessName}`,s&&l?.description&&(s.content=l.description),rt(l,e)}else document.title=`${e.businessName} — ${e.tagline||"цветочный магазин"}`,s&&e.hero?.subtitle&&(s.content=e.hero.subtitle),et(e);tt(e),v(),ot()}catch(t){document.getElementById("app").innerHTML='<div class="container"><p>Не удалось загрузить конфигурацию сайта. Проверьте файл config/store.json.</p></div>',console.error("Bloom Store config error:",t)}};ct();
