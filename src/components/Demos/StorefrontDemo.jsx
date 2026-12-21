import { useState } from 'react';
import {
  CheckCircle2,
  FileText,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Trash2
} from 'lucide-react';
import './DemoShared.css';

export default function StorefrontDemo({ config }) {
  const [activeTab, setActiveTab] = useState('store');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [orders, setOrders] = useState(config.initialOrders);
  const [latestInvoice, setLatestInvoice] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [openRecipe, setOpenRecipe] = useState(null);
  const [contactSent, setContactSent] = useState(false);
  const [reviewSent, setReviewSent] = useState(false);
  const [checkoutForm, setCheckoutForm] = useState({
    fullName: 'Aarav Patel',
    city: 'Anand, Gujarat',
    payment: 'UPI / Online'
  });

  const filteredProducts =
    selectedCategory === 'All'
      ? config.products
      : config.products.filter((p) => p.category === selectedCategory);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!cart.length) return;

    const newOrder = {
      id: `${config.brandName.slice(0, 3).toUpperCase()}-${Math.floor(500 + Math.random() * 400)}`,
      customer: checkoutForm.fullName || 'Guest Customer',
      city: checkoutForm.city || 'Anand',
      items: cart.map((i) => `${i.name} × ${i.qty}`).join(', '),
      lineItems: cart,
      total: cartTotal,
      payment: checkoutForm.payment,
      status: 'Pending',
      date: new Date().toISOString().slice(0, 10)
    };

    setOrders((prev) => [newOrder, ...prev]);
    setLatestInvoice(newOrder);
    setCart([]);
  };

  const toggleOrderStatus = (orderId) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? { ...o, status: o.status === 'Pending' ? 'Delivered' : 'Pending' }
          : o
      )
    );
  };

  const { theme } = config;
  const ui = config.ui || {};
  const headerBg = darkMode ? '#1C2533' : (ui.headerBg || theme.headerBg);
  const headerText = darkMode ? '#F8FAFC' : (ui.headerText || theme.headerText);
  const navText = darkMode ? '#F8FAFC' : (ui.navText || headerText);

  const scrollToId = (id) => {
    setActiveTab('store');
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const goPage = (page) => {
    setActiveTab(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (label) => {
    const pages = { Home: 'store', Products: 'products', Recipes: 'recipes', Reviews: 'reviews', About: 'about', Contact: 'contact' };
    goPage(pages[label] || 'store');
  };

  const pageHero = (eyebrow, title, subtitle) => (
    <section className="sf-page-hero" style={{ background: theme.heroGradient, color: theme.heroText }}>
      {eyebrow && <span className="sf-eyebrow-pill sf-eyebrow-pill--outline-pill" style={{ color: theme.accent, borderColor: theme.accent }}>● {eyebrow}</span>}
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
    </section>
  );

  const categoryFilters = (
            <div className="sf-filters">
              <div className="sf-cats">
                {config.categories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      className="sf-cat-btn"
                      style={
                        active
                          ? { background: theme.accent, color: theme.accentText, borderColor: theme.accent }
                          : undefined
                      }
                      onClick={() => setSelectedCategory(cat)}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
              <span style={{ fontSize: '0.86rem', color: theme.mutedText, fontWeight: 600 }}>
                Showing {filteredProducts.length} item{filteredProducts.length === 1 ? '' : 's'}
                {wishlist.length > 0 ? ` • ${wishlist.length} Wishlisted` : ''}
              </span>
            </div>
  );

  const productGrid = (
            <div className="sf-products-grid">
              {filteredProducts.map((product) => {
                const liked = wishlist.includes(product.id);
                const comingSoon = product.status === 'Coming Soon';
                return (
                  <article key={product.id} className="sf-product-card">
                    <div className="sf-product-card__media">
                      <img
                        src={encodeURI(product.image)}
                        alt={product.name}
                        className="sf-product-card__img"
                        loading="lazy"
                      />
                      <span className="sf-product-card__badge">{product.badge}</span>
                      <button
                        type="button"
                        className={`sf-wish-btn ${liked ? 'is-liked' : ''}`}
                        onClick={() => toggleWishlist(product.id)}
                        aria-label={`Toggle wishlist for ${product.name}`}
                      >
                        <Heart size={16} fill={liked ? '#ef4444' : 'none'} />
                      </button>
                    </div>

                    <div className="sf-product-card__body">
                      <span style={{ fontSize: '0.74rem', fontWeight: 700, color: theme.mutedText, textTransform: 'uppercase' }}>
                        {product.category}
                      </span>
                      <h3 style={{ fontSize: '1.05rem', color: '#0f172a' }}>{product.name}</h3>
                      <p style={{ fontSize: '0.84rem', color: '#475569', lineHeight: 1.5 }}>
                        {product.description}
                      </p>

                      <div className="sf-product-card__price-row">
                        <strong style={{ fontSize: '1.12rem', color: '#0f172a' }}>
                          ₹{product.price}
                        </strong>
                        {comingSoon ? (
                          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#d97706' }}>
                            Coming Soon
                          </span>
                        ) : (
                          <button
                            type="button"
                            className="btn"
                            style={{
                              padding: '7px 13px',
                              fontSize: '0.8rem',
                              background: theme.accent,
                              color: theme.accentText
                            }}
                            onClick={() => addToCart(product)}
                          >
                            <ShoppingCart size={14} />
                            Add to Cart
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
  );

  return (
    <div className="sf-wrap" style={{ background: theme.pageBg, fontFamily: config.fontFamily }}>
      {config.topBar && (
        <div className={`sf-topbar ${ui.marquee ? 'sf-topbar--marquee' : ''}`} style={{ background: ui.topBarBg || theme.headerBg, color: ui.topBarText || '#fff' }}>
          {ui.marquee ? (
            <div className="sf-marquee-track">
              <span>{config.topBar} &nbsp;•&nbsp; </span>
              <span>{config.topBar} &nbsp;•&nbsp; </span>
            </div>
          ) : config.topBar}
        </div>
      )}
      {/* Storefront Header — same as localhost */}
      <header className="sf-header" style={{ background: headerBg, color: headerText }}>
        <div className="sf-brand">
          {!ui.hideLogo && (
            <span className="sf-brand__ring" style={{ borderColor: theme.accent }}>
              <img src={encodeURI(config.hero.logoImage)} alt={config.brandName} className="sf-brand__img" />
            </span>
          )}
          <div>
            <strong style={{ fontSize: '1.1rem', display: 'block', color: darkMode ? '#F8FAFC' : (ui.brandColor || headerText) }}>
              {ui.brandEmoji ? `${ui.brandEmoji} ` : ''}{config.brandName}
            </strong>
            {!ui.hideBrandTag && <span style={{ fontSize: '0.72rem', opacity: 0.75 }}>{config.brandTag}</span>}
          </div>
        </div>

        <nav className="sf-nav" aria-label={`${config.brandName} Navigation`}>
          {(config.navLinks || ['Home', 'Products', 'About', 'Contact']).map((label) => (
            <button
              key={label}
              type="button"
              className="sf-nav-btn"
              onClick={() => handleNav(label)}
              style={(label === 'Home' ? activeTab === 'store' : activeTab === label.toLowerCase())
                ? { background: ui.navActiveBg, color: ui.navActiveText, borderColor: 'transparent', fontWeight: 700 }
                : { color: navText }}
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            className="sf-nav-btn"
            onClick={() => setActiveTab('cart')}
            style={{ color: navText }}
            aria-label="Cart"
          >
            <ShoppingCart size={16} />
            Cart ({cartCount})
          </button>
          <button
            type="button"
            className="sf-login-btn"
            onClick={() => { setAuthMode('login'); setActiveTab('login'); }}
            style={{ background: ui.loginBg || theme.accent, color: ui.loginText || '#fff', borderRadius: ui.btnRadius || 10 }}
          >
            → Login
          </button>
          {ui.themeToggle && (
            <button
              type="button"
              className={`sf-theme-toggle ${darkMode ? 'is-dark' : ''}`}
              onClick={() => setDarkMode((d) => !d)}
              aria-label="Toggle dark mode"
              title="Toggle dark mode"
            >
              <span className="sf-theme-toggle__sun">☀️</span>
              <span className="sf-theme-toggle__track"><span className="sf-theme-toggle__knob" /></span>
              <span className="sf-theme-toggle__moon">🌙</span>
            </button>
          )}
          <button
            type="button"
            className="sf-nav-btn sf-admin-btn"
            onClick={() => setActiveTab('admin')}
            style={{ color: navText }}
            title="Admin Panel"
          >
            <ShieldCheck size={15} />
            Admin
          </button>
        </nav>
      </header>

      {/* Hero — same as localhost */}
      {activeTab === 'store' && (
        <section className="sf-hero" style={{ background: theme.heroGradient, color: theme.heroText }}>
          <div className={`sf-hero__inner ${ui.heroLayout === 'centered' ? 'sf-hero__inner--centered' : ''}`}>
            <div>
              {ui.eyebrowVariant !== 'none' && (
                <span
                  className={`sf-eyebrow-pill sf-eyebrow-pill--${ui.eyebrowVariant || 'solid-pill'}`}
                  style={ui.eyebrowVariant === 'solid-pill'
                    ? { background: theme.accent, color: '#fff', borderColor: theme.accent }
                    : { color: theme.accent, borderColor: theme.accent }}
                >
                  ● {config.hero.eyebrow}
                </span>
              )}
              <h1 className="sf-hero__title" style={config.headingFont ? { fontFamily: config.headingFont } : undefined}>
                {(ui.titleParts || [[config.hero.title]]).map(([text, kind], i) =>
                  kind ? (
                    <span key={i} style={{ color: theme.accent, fontStyle: kind === 'accent-italic' ? 'italic' : 'normal' }}>{text}</span>
                  ) : (
                    <span key={i}>{text}</span>
                  )
                )}
              </h1>
              <p className="sf-hero__subtitle">
                {config.id === 'qwiksy' ? (
                  <>
                    Authentic Gujarati premixes crafted with 30+ years of tradition. From{' '}
                    <span className="sf-hero__chip">Thepla</span> to{' '}
                    <span className="sf-hero__chip">Dhokla &amp; Gota</span> — 100% vegetarian, zero preservatives, ready in just 10 minutes!
                  </>
                ) : config.hero.subtitle}
              </p>
              <div className="sf-hero__ctas">
                <button type="button" className="btn" style={{ background: theme.accent, color: theme.accentText, borderRadius: ui.btnRadius || 10, padding: '14px 28px', fontSize: '1rem' }} onClick={() => goPage('products')}>
                  {config.hero.primaryBtn || 'Shop Now'}
                </button>
                <button
                  type="button"
                  className="btn sf-hero__secondary"
                  style={{ borderRadius: ui.btnRadius || 10, padding: '14px 28px', fontSize: '1rem' }}
                  onClick={() => {
                    if (config.hero.secondaryBtn === 'Create Account') { setAuthMode('signup'); goPage('login'); }
                    else if (config.hero.secondaryBtn === 'Explore Recipes') goPage('recipes');
                    else if (config.hero.secondaryBtn === 'Our Story') goPage('about');
                    else goPage('products');
                  }}
                >
                  {config.hero.secondaryBtn || 'Explore'}
                </button>
              </div>
              {ui.trustItems && (
                <div className="sf-hero__trust">
                  {ui.trustItems.map((item) => (
                    <span key={item}>✓ {item}</span>
                  ))}
                </div>
              )}
            </div>
            <div className="sf-hero__media">
              {ui.heroImageStyle === 'collage' ? (
                <div className="sf-hero__collage">
                  {(ui.heroCollageImages || []).map((src, i) => (
                    <img key={src} src={encodeURI(src)} alt={`${config.brandName} fresh bakes`} className={i === 0 ? 'is-tall' : ''} />
                  ))}
                </div>
              ) : ui.heroImageStyle === 'circle' ? (
                <div className="sf-hero__circle-wrap">
                  <span className="sf-hero__ring" style={{ borderColor: theme.accent }} />
                  <img src={encodeURI(config.hero.heroImage)} alt={`${config.brandName} logo`} className="sf-hero__circle" />
                  {ui.heroBadgeTop && <span className="sf-hero__badge-top">{ui.heroBadgeTop}</span>}
                  {ui.heroBadgeBottom && <span className="sf-hero__badge-bottom" style={{ background: theme.accent }}>{ui.heroBadgeBottom}</span>}
                </div>
              ) : (
                <img
                  src={encodeURI(config.hero.heroImage)}
                  alt={`${config.brandName} storefront showcase`}
                  className={`sf-hero__img ${ui.heroImageStyle === 'wide' ? 'sf-hero__img--wide' : ''}`}
                />
              )}
            </div>
          </div>
          {ui.showStats && config.hero.stats && (
            <div className="sf-stats">
              {config.hero.stats.map(([value, label]) => (
                <div key={label} className="sf-stat">
                  <strong style={{ color: theme.accent }}>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Main Content */}
      <div className="sf-body">
        {activeTab === 'store' && (
          <>
            {config.comboBanner && (
              <div className="sf-combo">
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '4px 10px',
                      borderRadius: 9999,
                      background: theme.accent,
                      color: '#fff',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      marginBottom: 8
                    }}
                  >
                    {config.comboBanner.badge}
                  </span>
                  <h2 style={{ fontSize: '1.25rem', marginBottom: 4 }}>{config.comboBanner.title}</h2>
                  <p style={{ fontSize: '0.88rem', opacity: 0.84 }}>{config.comboBanner.description}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div>
                    <span style={{ textDecoration: 'line-through', opacity: 0.65, fontSize: '0.9rem' }}>
                      ₹{config.comboBanner.originalPrice}
                    </span>{' '}
                    <strong style={{ fontSize: '1.5rem', color: '#FDE68A' }}>
                      ₹{config.comboBanner.price}
                    </strong>
                  </div>
                  <button
                    type="button"
                    className="btn"
                    style={{ background: theme.accent, color: theme.accentText }}
                    onClick={() =>
                      addToCart({
                        id: 999,
                        name: config.comboBanner.title,
                        price: config.comboBanner.price,
                        image: config.hero.heroImage
                      })
                    }
                  >
                    <Plus size={16} />
                    Add Combo
                  </button>
                </div>
              </div>
            )}

            {config.categoryCards && (
              <section id="sf-categories" className="sf-section">
                <div className="sf-section__head">
                  <span className="sf-eyebrow" style={{ color: theme.accent }}>{config.categorySection?.eyebrow}</span>
                  <h2>{config.categorySection?.title}</h2>
                  {config.categorySection?.subtitle && <p>{config.categorySection.subtitle}</p>}
                </div>
                <div className="sf-cat-grid">
                  {config.categoryCards.map((cat) => (
                    <button
                      key={cat.name}
                      type="button"
                      className="sf-cat-card"
                      onClick={() => { setSelectedCategory(cat.filter || cat.name); goPage('products'); }}
                    >
                      <span className="sf-cat-card__icon">{cat.icon}</span>
                      <strong>{cat.name}</strong>
                      <span>{cat.desc}</span>
                    </button>
                  ))}
                </div>
              </section>
            )}

            <section id="sf-products" className="sf-section">
              <div className="sf-section__head">
                <span className="sf-eyebrow" style={{ color: theme.accent }}>{config.productsSection?.eyebrow}</span>
                <h2>{config.productsSection?.title}</h2>
                {config.productsSection?.subtitle && <p>{config.productsSection.subtitle}</p>}
              </div>
            </section>

            {categoryFilters}
            {productGrid}

            {config.reviews?.length > 0 && (
              <div id="sf-reviews" style={{ marginTop: 40 }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: 16 }}>Customer Reviews</h3>
                <div className="sf-products-grid">
                  {config.reviews.map((rev, i) => (
                    <div key={i} className="sf-card-panel">
                      <div style={{ display: 'flex', gap: 3, marginBottom: 8 }}>
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} size={15} color="#f59e0b" fill="#f59e0b" />
                        ))}
                      </div>
                      <p style={{ fontSize: '0.88rem', color: '#334155', marginBottom: 10 }}>
                        “{rev.text}”
                      </p>
                      <strong style={{ fontSize: '0.84rem' }}>{rev.author}</strong>{' '}
                      <span style={{ fontSize: '0.78rem', color: '#64748b' }}>• {rev.product}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {config.features && (
              <section id="sf-features" className="sf-section" style={{ marginTop: 48 }}>
                <div className="sf-section__head">
                  <span className="sf-eyebrow" style={{ color: theme.accent }}>{config.featuresSection?.eyebrow}</span>
                  <h2>{config.featuresSection?.title}</h2>
                  {config.featuresSection?.subtitle && <p>{config.featuresSection.subtitle}</p>}
                </div>
                <div className="sf-feature-grid">
                  {config.features.map((f) => (
                    <article key={f.title} className="sf-feature-card">
                      <span className="sf-feature-card__icon">{f.icon}</span>
                      <h3>{f.title}</h3>
                      <p>{f.desc}</p>
                    </article>
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {/* Products Page */}
        {activeTab === 'products' && (
          <>
            {pageHero(config.productsSection?.eyebrow, config.productsSection?.title, config.productsSection?.subtitle)}
            <div style={{ marginTop: 28 }}>{categoryFilters}{productGrid}</div>
          </>
        )}

        {/* Recipes Page */}
        {activeTab === 'recipes' && config.pages?.recipes && (
          <>
            {pageHero('Kitchen Ideas', 'Explore Qwiksy Recipe Twists', 'Turn every Qwiksy premix packet into something extraordinary — 100% vegetarian, zero preservatives.')}
            <div className="sf-feature-grid" style={{ marginTop: 28 }}>
              {config.pages.recipes.map((rec) => (
                <article key={rec.name} className="sf-feature-card">
                  <span style={{ fontSize: '0.74rem', fontWeight: 800, color: theme.accent, textTransform: 'uppercase' }}>{rec.product}</span>
                  <h3 style={{ marginTop: 6 }}>{rec.name}</h3>
                  <p style={{ marginBottom: 10 }}>{rec.desc}</p>
                  <p style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: 12 }}>
                    ⏱️ {rec.time} &nbsp;•&nbsp; 👥 {rec.serves} &nbsp;•&nbsp; {rec.level}
                  </p>
                  <button type="button" className="btn" style={{ background: theme.accent, color: theme.accentText, borderRadius: ui.btnRadius || 10 }} onClick={() => setOpenRecipe(openRecipe === rec.name ? null : rec.name)}>
                    {openRecipe === rec.name ? 'Hide Recipe' : 'View Recipe'}
                  </button>
                  {openRecipe === rec.name && (
                    <div style={{ marginTop: 14 }}>
                      <strong style={{ fontSize: '0.88rem' }}>Ingredients</strong>
                      <p style={{ margin: '6px 0 12px' }}>{rec.ingredients.join(' • ')}</p>
                      <strong style={{ fontSize: '0.88rem' }}>Steps</strong>
                      <ol style={{ margin: '6px 0 0 18px', fontSize: '0.88rem', color: '#475569', lineHeight: 1.65 }}>
                        {rec.steps.map((s) => <li key={s}>{s}</li>)}
                      </ol>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </>
        )}

        {/* Reviews Page */}
        {activeTab === 'reviews' && (
          <>
            {pageHero('Customer Reviews', `What customers say about ${config.brandName}`, 'Real stories from real customers.')}
            <div className="sf-products-grid" style={{ marginTop: 28 }}>
              {(config.reviews || []).map((rev, i) => (
                <div key={i} className="sf-card-panel">
                  <div style={{ display: 'flex', gap: 3, marginBottom: 8 }}>
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} size={15} color="#f59e0b" fill="#f59e0b" />
                    ))}
                  </div>
                  <p style={{ fontSize: '0.9rem', color: '#334155', marginBottom: 10 }}>“{rev.text}”</p>
                  <strong style={{ fontSize: '0.86rem' }}>{rev.author}</strong>{' '}
                  <span style={{ fontSize: '0.78rem', color: '#64748b' }}>• {rev.product} • Verified Purchase</span>
                </div>
              ))}
            </div>
            <div className="sf-card-panel" style={{ marginTop: 28, maxWidth: 640 }}>
              <h3 style={{ marginBottom: 6 }}>Share Your Experience</h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: 16 }}>Tried a {config.brandName} product? Tell us what you loved!</p>
              {reviewSent ? (
                <p style={{ color: '#15803d', fontWeight: 700 }}>✅ Thank you! Your review has been submitted.</p>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setReviewSent(true); }} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <label className="sf-login-label">Your Name *<input type="text" required placeholder="Your name" /></label>
                  <label className="sf-login-label">Your Rating *
                    <select required style={{ padding: '11px 12px', borderRadius: 10, border: '1px solid #cbd5e1', font: 'inherit' }}>
                      <option>⭐⭐⭐⭐⭐ Excellent</option><option>⭐⭐⭐⭐ Very Good</option><option>⭐⭐⭐ Good</option><option>⭐⭐ Average</option><option>⭐ Poor</option>
                    </select>
                  </label>
                  <label className="sf-login-label">Your Review *<textarea required rows={4} placeholder="Write your review" style={{ padding: '11px 12px', borderRadius: 10, border: '1px solid #cbd5e1', font: 'inherit' }} /></label>
                  <button type="submit" className="btn" style={{ background: theme.accent, color: theme.accentText, borderRadius: ui.btnRadius || 10, justifyContent: 'center', padding: '13px 20px' }}>Submit Review</button>
                </form>
              )}
            </div>
          </>
        )}

        {/* About Page */}
        {activeTab === 'about' && config.pages?.about && (
          <>
            {pageHero(config.pages.about.eyebrow, config.pages.about.title, config.pages.about.subtitle)}
            <div style={{ maxWidth: 820, margin: '28px auto 0' }}>
              {config.pages.about.paragraphs.map((para) => (
                <p key={para.slice(0, 40)} style={{ color: '#334155', lineHeight: 1.8, fontSize: '1rem', marginBottom: 16 }}>{para}</p>
              ))}
            </div>
            <div className="sf-feature-grid" style={{ marginTop: 24 }}>
              {config.pages.about.cards.map((card) => (
                <article key={card.title} className="sf-feature-card">
                  <span className="sf-feature-card__icon">{card.icon}</span>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                </article>
              ))}
            </div>
            {config.pages.about.timeline && (
              <div style={{ maxWidth: 820, margin: '36px auto 0' }}>
                <h2 style={{ textAlign: 'center', marginBottom: 20 }}>Our Journey Timeline</h2>
                {config.pages.about.timeline.map(([year, title, desc]) => (
                  <div key={year} className="sf-card-panel" style={{ display: 'flex', gap: 18, marginBottom: 14, alignItems: 'flex-start' }}>
                    <strong style={{ color: theme.accent, fontSize: '1.25rem', minWidth: 64 }}>{year}</strong>
                    <div><strong>{title}</strong><p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.6, marginTop: 4 }}>{desc}</p></div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* Contact Page */}
        {activeTab === 'contact' && config.pages?.contact && (
          <>
            {pageHero('Contact', config.pages.contact.title, config.pages.contact.subtitle)}
            <div className="sf-contact-grid">
              <div className="sf-card-panel">
                <h3 style={{ marginBottom: 16 }}>Contact Information</h3>
                <p className="sf-contact-line">📍 <span><strong>Address</strong><br />{config.pages.contact.address}</span></p>
                <p className="sf-contact-line">📞 <span><strong>Phone / WhatsApp</strong><br />{config.pages.contact.phone}</span></p>
                <p className="sf-contact-line">✉️ <span><strong>Email</strong><br />{config.pages.contact.email}</span></p>
                <p className="sf-contact-line">🕐 <span><strong>Working Hours</strong><br />{config.pages.contact.hours}</span></p>
              </div>
              <div className="sf-card-panel">
                <h3 style={{ marginBottom: 6 }}>Send a Message</h3>
                <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: 16 }}>Fill in the form and we will respond within one business day.</p>
                {contactSent ? (
                  <p style={{ color: '#15803d', fontWeight: 700 }}>✅ Thank you! Your message has been sent. We will get back within 24 hours.</p>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); setContactSent(true); }} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <label className="sf-login-label">Your Name<input type="text" required placeholder="Your name" /></label>
                    <label className="sf-login-label">Email Address<input type="email" required placeholder="you@example.com" /></label>
                    <label className="sf-login-label">Phone Number (Optional)<input type="tel" placeholder="+91" /></label>
                    <label className="sf-login-label">Your Message<textarea required rows={4} placeholder="How can we help?" style={{ padding: '11px 12px', borderRadius: 10, border: '1px solid #cbd5e1', font: 'inherit' }} /></label>
                    <button type="submit" className="btn" style={{ background: theme.accent, color: theme.accentText, borderRadius: ui.btnRadius || 10, justifyContent: 'center', padding: '13px 20px' }}>Send Message</button>
                  </form>
                )}
              </div>
            </div>
          </>
        )}

        {/* Login / Sign Up — same as localhost */}
        {activeTab === 'login' && (
          <div className="sf-login-wrap">
            <div className="sf-card-panel sf-login-card">
              <h2 style={{ fontSize: '1.35rem', marginBottom: 6 }}>
                {authMode === 'signup' ? `Create your ${config.brandName} account` : `Welcome to ${config.brandName}`}
              </h2>
              <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: 18 }}>
                {authMode === 'signup' ? 'Sign up to continue to your account' : 'Sign in to continue to your account'}
              </p>
              <div className="sf-login-tabs">
                <button type="button" className={authMode !== 'admin' ? 'is-active' : ''} onClick={() => setAuthMode('login')} style={authMode !== 'admin' ? { background: theme.accent, color: theme.accentText } : undefined}>Customer Login</button>
                <button type="button" className={authMode === 'admin' ? 'is-active' : ''} onClick={() => setAuthMode('admin')} style={authMode === 'admin' ? { background: theme.accent, color: theme.accentText } : undefined}>Admin Login</button>
              </div>
              <form
                onSubmit={(e) => { e.preventDefault(); setActiveTab(authMode === 'admin' ? 'admin' : 'store'); }}
                style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 18 }}
              >
                <label className="sf-login-label">
                  {authMode === 'admin' ? 'Admin Username' : 'Email Address'}
                  <input type={authMode === 'admin' ? 'text' : 'email'} placeholder={authMode === 'admin' ? 'Admin username' : 'you@example.com'} required />
                </label>
                <label className="sf-login-label">
                  Password
                  <input type="password" placeholder="Your password" required />
                </label>
                {authMode === 'login' && <span style={{ fontSize: '0.85rem', color: theme.accent, fontWeight: 600 }}>Forgot password?</span>}
                <button type="submit" className="btn" style={{ background: theme.accent, color: theme.accentText, borderRadius: ui.btnRadius || 10, justifyContent: 'center', padding: '13px 20px' }}>
                  {authMode === 'signup' ? 'Create Account' : authMode === 'admin' ? 'Admin Sign In' : 'Sign In'}
                </button>
              </form>
              <p style={{ fontSize: '0.88rem', color: '#64748b', marginTop: 16, textAlign: 'center' }}>
                {authMode === 'signup' ? (
                  <>Already have an account? <button type="button" className="sf-link-btn" style={{ color: theme.accent }} onClick={() => setAuthMode('login')}>Sign In</button></>
                ) : (
                  <>Don't have an account? <button type="button" className="sf-link-btn" style={{ color: theme.accent }} onClick={() => setAuthMode('signup')}>Create one free</button></>
                )}
              </p>
              <button type="button" className="sf-link-btn" style={{ color: '#64748b', marginTop: 10 }} onClick={() => setActiveTab('store')}>← Back to Home</button>
            </div>
          </div>
        )}

        {/* Cart & Checkout Tab */}
        {activeTab === 'cart' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
            <div className="sf-card-panel">
              <h2 style={{ fontSize: '1.3rem', marginBottom: 16 }}>Shopping Cart</h2>
              {cart.length === 0 ? (
                <p style={{ color: '#64748b', marginBottom: 16 }}>
                  Your cart is empty. Browse products in the Storefront tab to test checkout and invoice generation!
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10,
                        paddingBottom: 12,
                        borderBottom: '1px solid #e2e8f0'
                      }}
                    >
                      <div>
                        <strong style={{ fontSize: '0.94rem' }}>{item.name}</strong>
                        <p style={{ fontSize: '0.82rem', color: '#64748b' }}>
                          ₹{item.price} × {item.qty} = ₹{item.price * item.qty}
                        </p>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <button
                          type="button"
                          className="sf-cat-btn"
                          style={{ padding: '4px 9px' }}
                          onClick={() => updateQty(item.id, -1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={13} />
                        </button>
                        <span style={{ fontWeight: 700, minWidth: 20, textAlign: 'center' }}>{item.qty}</span>
                        <button
                          type="button"
                          className="sf-cat-btn"
                          style={{ padding: '4px 9px' }}
                          onClick={() => updateQty(item.id, 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={13} />
                        </button>
                        <button
                          type="button"
                          className="sf-cat-btn"
                          style={{ padding: '4px 9px', color: '#dc2626' }}
                          onClick={() => updateQty(item.id, -item.qty)}
                          aria-label="Remove item"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 6, fontSize: '1.1rem' }}>
                    <strong>Total Payable</strong>
                    <strong>₹{cartTotal}</strong>
                  </div>
                </div>
              )}

              {cart.length > 0 && (
                <form onSubmit={handlePlaceOrder} style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <input
                    type="text"
                    placeholder="Customer Name"
                    value={checkoutForm.fullName}
                    onChange={(e) => setCheckoutForm((f) => ({ ...f, fullName: e.target.value }))}
                    style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1' }}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Delivery City"
                    value={checkoutForm.city}
                    onChange={(e) => setCheckoutForm((f) => ({ ...f, city: e.target.value }))}
                    style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1' }}
                    required
                  />
                  <button
                    type="submit"
                    className="btn"
                    style={{ background: theme.headerBg, color: '#ffffff' }}
                  >
                    <CheckCircle2 size={16} />
                    Place Order &amp; Generate Invoice
                  </button>
                </form>
              )}
            </div>

            {latestInvoice && (
              <div className="sf-card-panel" style={{ borderColor: theme.accent }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <FileText size={20} color="#10b981" />
                  <h3 style={{ fontSize: '1.2rem' }}>Generated Order Invoice — #{latestInvoice.id}</h3>
                </div>
                <p style={{ fontSize: '0.88rem', color: '#475569', marginBottom: 12 }}>
                  Customer: <strong>{latestInvoice.customer}</strong> ({latestInvoice.city}) • Date: {latestInvoice.date}
                </p>
                <table className="sf-table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Qty</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {latestInvoice.lineItems.map((li) => (
                      <tr key={li.id}>
                        <td>{li.name}</td>
                        <td>{li.qty}</td>
                        <td>₹{li.price * li.qty}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p style={{ marginTop: 14, fontWeight: 800, fontSize: '1.08rem', textAlign: 'right' }}>
                  Grand Total: ₹{latestInvoice.total}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Admin Dashboard Tab */}
        {activeTab === 'admin' && (
          <div className="sf-card-panel">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
              <div>
                <h2 style={{ fontSize: '1.3rem' }}>{config.brandName} — Admin Operations Dashboard</h2>
                <p style={{ fontSize: '0.86rem', color: '#64748b' }}>
                  Interactive simulation of the PHP &amp; MySQL Admin order fulfillment and product inventory panel.
                </p>
              </div>
              <span style={{ padding: '6px 12px', borderRadius: 9999, background: '#e0f2fe', color: '#0369a1', fontWeight: 700, fontSize: '0.8rem' }}>
                {config.products.length} Catalog Products • {orders.length} Orders
              </span>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table className="sf-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Payment</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td><strong>{order.id}</strong></td>
                      <td>{order.customer}</td>
                      <td>{order.items}</td>
                      <td>₹{order.total}</td>
                      <td>{order.payment}</td>
                      <td>
                        <span
                          style={{
                            padding: '3px 10px',
                            borderRadius: 9999,
                            fontSize: '0.76rem',
                            fontWeight: 700,
                            background: order.status === 'Delivered' ? '#dcfce7' : '#fef3c7',
                            color: order.status === 'Delivered' ? '#15803d' : '#b45309'
                          }}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="sf-cat-btn"
                          style={{ padding: '5px 10px', fontSize: '0.76rem' }}
                          onClick={() => toggleOrderStatus(order.id)}
                        >
                          Toggle Status
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {config.footer && (
        <footer id="sf-footer" className="sf-footer" style={{ background: ui.topBarBg || theme.headerBg, color: '#F8FAFC' }}>
          <strong>{config.brandName}</strong>
          <p>{config.footer.tagline}</p>
          <nav className="sf-footer__links" aria-label="Footer">
            {(config.navLinks || []).map((label) => (
              <button key={label} type="button" onClick={() => handleNav(label)}>{label}</button>
            ))}
          </nav>
          <p>{config.footer.contact}</p>
          <p className="sf-footer__copy">{config.footer.copyright}</p>
        </footer>
      )}
    </div>
  );
}
