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

  const handleNav = (label) => {
    if (label === 'Home') { setActiveTab('store'); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    else if (label === 'Products') scrollToId('sf-products');
    else if (label === 'Reviews') scrollToId('sf-reviews');
    else if (label === 'Contact') scrollToId('sf-footer');
    else scrollToId('sf-features');
  };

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
              style={label === 'Home' && activeTab === 'store'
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
                <button type="button" className="btn" style={{ background: theme.accent, color: theme.accentText, borderRadius: ui.btnRadius || 10, padding: '14px 28px', fontSize: '1rem' }} onClick={() => scrollToId('sf-products')}>
                  {config.hero.primaryBtn || 'Shop Now'}
                </button>
                <button
                  type="button"
                  className="btn sf-hero__secondary"
                  style={{ borderRadius: ui.btnRadius || 10, padding: '14px 28px', fontSize: '1rem' }}
                  onClick={() => (config.hero.secondaryBtn === 'Create Account'
                    ? (setAuthMode('signup'), setActiveTab('login'))
                    : scrollToId('sf-categories'))}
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
                      onClick={() => { setSelectedCategory(cat.filter || cat.name); scrollToId('sf-products'); }}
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
                          ? { background: theme.headerBg, color: '#ffffff', borderColor: theme.headerBg }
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
