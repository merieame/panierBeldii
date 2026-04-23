import React, { useEffect, useMemo, useState } from 'react'
import Navbar from '../navbar/Navbar'
import './Home.css'

const categories = [
  { id: 1, emoji: '🥚', name: 'Oeufs', bg: '#8B4513', textColor: '#fff' },
  { id: 2, emoji: '🍯', name: 'Miel', bg: '#FFF3CC', textColor: '#7B3F10' },
  { id: 3, emoji: '🫒', name: 'Huile', bg: '#E8F0D8', textColor: '#3D6635' },
  { id: 4, emoji: '🧈', name: 'Zbda', bg: '#FFF8E1', textColor: '#7B3F10' },
  { id: 5, emoji: '🍊', name: 'Fruits', bg: '#FFE8D6', textColor: '#CC7351' },
  { id: 6, emoji: '🌿', name: 'Herbes', bg: '#E8F5E9', textColor: '#3D6635' },
  { id: 7, emoji: '🧄', name: 'Épices', bg: '#F9E4D4', textColor: '#CC7351' },
  { id: 8, emoji: '🥛', name: 'Laitier', bg: '#F0F4FF', textColor: '#4A6FA5' },
];

const products = [
  { id: 1, name: 'Oeufs Beldi', seller: 'Ferme El Hayouni, Fès', price: '35 MAD', rating: 4.9, badge: 'BELDI', emoji: '🥚', bg: '#F5EDD6' },
  { id: 2, name: 'Miel (Marouna)', seller: '', price: '85 MAD', rating: 5.0, badge: 'BIO', emoji: '🍯', bg: '#FFF8E7' },
  { id: 3, name: "Huile d'Olive", seller: 'Ferme El Hayouni, Fès', price: '120 MAD', rating: 4.8, badge: 'BIO', emoji: '🫒', bg: '#E8F0D8' },
  { id: 4, name: 'Beurre Beldi', seller: 'Ferme El Hayouni, Fès', price: '55 MAD', rating: 4.7, badge: 'BELDI', emoji: '🧀', bg: '#FFFBEA' },
  { id: 5, name: 'Savon Beldi', seller: 'Artisanat Marrakech', price: '25 MAD', rating: 4.6, badge: 'BELDI', emoji: '🧼', bg: '#F3E5F5' },
  { id: 6, name: 'Eau de Rose', seller: 'Vallée du Dadès', price: '45 MAD', rating: 4.9, badge: 'BIO', emoji: '🌹', bg: '#FCE4EC' },
  { id: 7, name: 'Herissa', seller: 'Artisanat Ain Aicha', price: '25 MAD', rating: 4.6, badge: 'BELDI', emoji: '🌶️', bg: '#F3E5F5' },
  // 🍂 Fruits par saison
  { id: 8, name: 'Fraises', seller: 'Ferme El Hayouni, Fès', price: '18 MAD', rating: 4.9, badge: '🌸 Saison', emoji: '🍓', bg: '#FDEAEA', saison: 'Printemps' },
  { id: 9, name: 'Cerises ', seller: 'Ferme El Hayouni, Sefrou', price: '30 MAD', rating: 5.0, badge: '🌸 Saison', emoji: '🍒', bg: '#FCEAEA', saison: 'Printemps' },
  { id: 10, name: 'Peche ', seller: 'Ferme El Hayouni, Sefrou', price: '22 MAD', rating: 4.8, badge: '☀️ Saison', emoji: '🍑', bg: '#EDE8F5', saison: 'Été' },
  { id: 11, name: 'Pastèque Beldi', seller: 'Ferme El Hayouni, Sefrou', price: '15 MAD', rating: 4.7, badge: '☀️ Saison', emoji: '🍉', bg: '#EDFAE8', saison: 'Été' },
  { id: 12, name: 'Pomme', seller: 'Ferme El Hayouni, Sefrou', price: '28 MAD', rating: 4.9, badge: '🍂 Saison', emoji: '🍎', bg: '#FCE8E8', saison: 'Automne' },
  { id: 13, name: 'Raisins', seller: 'Ferme El Hayouni, Sefrou', price: '25 MAD', rating: 4.8, badge: '🍂 Saison', emoji: '🍇', bg: '#F0E8FC', saison: 'Automne' },
  { id: 14, name: 'Oranges ', seller: 'Coopérative Berkane', price: '20 MAD', rating: 5.0, badge: '❄️ Saison', emoji: '🍊', bg: '#FFF0E0', saison: 'Hiver' },
  { id: 15, name: 'Clémentines Bio', seller: 'Ferme Bio, Nador', price: '22 MAD', rating: 4.8, badge: '❄️ Saison', emoji: '🍋', bg: '#FFFAE0', saison: 'Hiver' },
];

const saisons = [
  { key: null, label: 'Tous', icon: '🌍' },
  { key: 'Printemps', label: 'Printemps', icon: '🌸' },
  { key: 'Été', label: 'Été', icon: '☀️' },
  { key: 'Automne', label: 'Automne', icon: '🍂' },
  { key: 'Hiver', label: 'Hiver', icon: '❄️' },
];

const Home = () => {
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState(() => {
    const raw = localStorage.getItem('panierbeldi_favorites');
    return raw ? JSON.parse(raw) : [];
  });
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeSaison, setActiveSaison] = useState(null);
  const [cartToast, setCartToast] = useState('');

  const parsePrice = (priceLabel) => Number(priceLabel.replace(' MAD', '').trim()) || 0;

  const toggleFav = (id) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const addToCart = (product) => {
    const key = 'panierbeldi_cart';
    const raw = localStorage.getItem(key);
    const existing = raw ? JSON.parse(raw) : [];
    const priceValue = parsePrice(product.price);

    const found = existing.find((item) => item.name === product.name);
    const next = found
      ? existing.map((item) => (
          item.name === product.name ? { ...item, qty: item.qty + 1 } : item
        ))
      : [
          ...existing,
          {
            id: product.id,
            name: product.name,
            seller: product.seller || 'Panier Beldi',
            price: priceValue,
            qty: 1,
            emoji: product.emoji,
            bg: product.bg,
          },
        ];

    localStorage.setItem(key, JSON.stringify(next));
    window.dispatchEvent(new Event('cart-updated'));
    setCartToast(`${product.name} ajouté au panier`);
    setTimeout(() => setCartToast(''), 1800);
  };

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchSaison = activeSaison === null || p.saison === activeSaison;
    return matchSearch && matchSaison;
  });

  const topRatedProduct = useMemo(
    () => [...products].sort((a, b) => b.rating - a.rating)[0],
    []
  );

  const lowestRatedProduct = useMemo(
    () => [...products].sort((a, b) => a.rating - b.rating)[0],
    []
  );

  useEffect(() => {
    localStorage.setItem('panierbeldi_favorites', JSON.stringify(favorites));
  }, [favorites]);

  return (
    <div className="home-page">
      <Navbar />

      <main className="home-main">

        {/* Hero / Search Banner */}
        <section className="hero-banner">
          <div className="hero-text">
            <span className="hero-chip">🌿 Produits 100% Naturels & Beldi</span>
            <h1 className="hero-title">Le meilleur du Maroc,<br /><span>livré chez vous</span></h1>
            <p className="hero-sub">Découvrez nos produits traditionnels marocains sélectionnés auprès des meilleurs artisans et producteurs locaux.</p>
            <div className="hero-search">
              <span>🔍</span>
              <input
                type="text"
                placeholder="Rechercher un produit beldi..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              {search && <button className="clear-btn" onClick={() => setSearch('')}>✕</button>}
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-circle">
              <span>🧺</span>
            </div>
            <div className="float-tag t1">🫒 Huile d'Argan</div>
            <div className="float-tag t2">🍯 Miel Bio</div>
            <div className="float-tag t3">⭐ 4.9/5</div>
          </div>
        </section>

        <div className="content-wrapper">

          {/* Categories */}
          <section className="section">
            <div className="section-head">
              <h2 className="sec-title">Catégories</h2>
              <button className="see-all-btn">Voir tout →</button>
            </div>
            <div className="categories-row">
              {categories.map(cat => (
                <div
                  key={cat.id}
                  className={`cat-card ${activeCategory === cat.id ? 'cat-active' : ''}`}
                  style={{ '--cat-bg': cat.bg, '--cat-text': cat.textColor }}
                  onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
                >
                  <div className="cat-icon-wrap">
                    <span className="cat-emoji">{cat.emoji}</span>
                  </div>
                  <span className="cat-name">{cat.name}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Promo Banner */}
          <section className="promo-banner">
            <div className="promo-left">
              <span className="promo-chip">LIVRAISON GRATUITE</span>
              <h2 className="promo-title">Première commande offerte 🎉</h2>
              <p className="promo-sub">Utilisez le code ci-dessous lors de votre premier achat</p>
              <div className="promo-code-box">
                Code : <strong>BELDI1</strong>
              </div>
            </div>
            <div className="promo-right">
              <span className="promo-emoji">🧺</span>
              <div className="promo-stats">
                <div className="pstat">
                  <span className="pstat-num">500+</span>
                  <span className="pstat-lbl">Produits</span>
                </div>
                <div className="pstat">
                  <span className="pstat-num">2k+</span>
                  <span className="pstat-lbl">Clients</span>
                </div>
                <div className="pstat">
                  <span className="pstat-num">48h</span>
                  <span className="pstat-lbl">Livraison</span>
                </div>
              </div>
            </div>
          </section>

          <section className="quick-insights">
            <div className="insight-card">
              <span>⭐ Note la plus haute</span>
              <strong>{topRatedProduct?.name} ({topRatedProduct?.rating}/5)</strong>
            </div>
            <div className="insight-card">
              <span>📉 Note la plus basse</span>
              <strong>{lowestRatedProduct?.name} ({lowestRatedProduct?.rating}/5)</strong>
            </div>
            <div className="insight-card">
              <span>🚀 Livraison express</span>
              <strong>24-48h au Maroc</strong>
            </div>
          </section>

          <section className="rating-stats-section">
            <div className="rating-stats-header">
              <h2>Statistiques produits</h2>
              <p>Vue rapide des performances de notes des produits</p>
            </div>
            <div className="rating-stats-grid">
              <div className="rating-stat-card best">
                <span className="stat-label">Meilleure note</span>
                <strong className="stat-value">{topRatedProduct?.rating}/5</strong>
                <p className="stat-product">{topRatedProduct?.name}</p>
              </div>
              <div className="rating-stat-card low">
                <span className="stat-label">Note la plus basse</span>
                <strong className="stat-value">{lowestRatedProduct?.rating}/5</strong>
                <p className="stat-product">{lowestRatedProduct?.name}</p>
              </div>
            </div>
          </section>

          {/* Products */}
          <section className="section">
            <div className="section-head">
              <h2 className="sec-title">
                {search ? `Résultats pour "${search}"` : 'Nos coups de cœur'}
              </h2>
              {!search && <button className="see-all-btn">Voir tout →</button>}
            </div>

            {/* Saison Filters */}
            {!search && (
              <div className="saison-filters">
                {saisons.map(s => (
                  <button
                    key={String(s.key)}
                    className={`saison-btn ${activeSaison === s.key ? 'saison-active' : ''}`}
                    onClick={() => setActiveSaison(s.key)}
                  >
                    {s.icon} {s.label}
                  </button>
                ))}
              </div>
            )}
            {filtered.length === 0 ? (
              <div className="no-result">😔 Aucun produit trouvé pour "{search}"</div>
            ) : (
              <div className="products-grid">
                {filtered.map(product => (
                  <div key={product.id} className="product-card">
                    <div className="prod-img" style={{ background: product.bg }}>
                      <span className="prod-badge">{product.badge}</span>
                      <button
                        className={`fav-btn ${favorites.includes(product.id) ? 'fav-on' : ''}`}
                        onClick={() => toggleFav(product.id)}
                      >
                        {favorites.includes(product.id) ? '❤️' : '🤍'}
                      </button>
                      <span className="prod-emoji">{product.emoji}</span>
                    </div>
                    <div className="prod-info">
                      <h3 className="prod-name">{product.name}</h3>
                      <p className="prod-seller">{product.seller}</p>
                      <div className="prod-footer">
                        <span className="prod-rating">⭐ {product.rating}</span>
                        <div className="prod-actions">
                          <span className="prod-price">{product.price}</span>
                          <button className="add-btn" onClick={() => addToCart(product)}>+ Ajouter</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

        </div>
      </main>
      {cartToast && <div className="cart-toast">✅ {cartToast}</div>}
    </div>
  )
}

export default Home