import { useEffect, useMemo, useState } from 'react';
import './Catalog.css';

const API_URL = 'http://localhost:8080/api/inventory';

function formatPrice(price) {
  return `Rs. ${Number(price ?? 0).toFixed(2)}`;
}

function ProductIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M17 8h14M19 8v7l-7 9v13a4 4 0 0 0 4 4h16a4 4 0 0 0 4-4V24l-7-9V8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M17 29h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M24 22v8m-4-4h8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Catalog() {
  const [inventory, setInventory] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All products');
  const [sortOrder, setSortOrder] = useState('featured');
  const [cart, setCart] = useState({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let isActive = true;

    async function loadInventory() {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error('Unable to load the medicine catalog.');
        }
        const data = await response.json();
        if (isActive) {
          setInventory(data);
          setError('');
        }
      } catch (err) {
        if (isActive) {
          setError(err.message || 'Unable to load the medicine catalog.');
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    loadInventory();
    return () => {
      isActive = false;
    };
  }, [reloadKey]);

  const categories = useMemo(
    () => ['All products', ...new Set(inventory.map((item) => item.category || 'Uncategorized'))],
    [inventory],
  );

  const products = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    const filtered = inventory.filter((item) => {
      const matchesSearch =
        !query ||
        item.name?.toLowerCase().includes(query) ||
        item.sku?.toLowerCase().includes(query) ||
        item.category?.toLowerCase().includes(query);
      const matchesCategory =
        selectedCategory === 'All products' ||
        (item.category || 'Uncategorized') === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    if (sortOrder === 'name') {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortOrder === 'price-low') {
      return [...filtered].sort((a, b) => Number(a.retailPrice) - Number(b.retailPrice));
    }
    if (sortOrder === 'price-high') {
      return [...filtered].sort((a, b) => Number(b.retailPrice) - Number(a.retailPrice));
    }
    return filtered;
  }, [inventory, searchText, selectedCategory, sortOrder]);

  const cartProducts = useMemo(
    () => inventory.filter((product) => cart[product.id] > 0),
    [inventory, cart],
  );
  const cartCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  const cartTotal = cartProducts.reduce(
    (total, product) => total + Number(product.retailPrice ?? 0) * cart[product.id],
    0,
  );

  function updateCart(product, amount) {
    setCart((current) => {
      const quantity = Math.min(
        Math.max((current[product.id] ?? 0) + amount, 0),
        product.stockOnHand ?? 0,
      );
      const next = { ...current };
      if (quantity === 0) {
        delete next[product.id];
      } else {
        next[product.id] = quantity;
      }
      return next;
    });
  }

  function retryLoading() {
    setLoading(true);
    setError('');
    setReloadKey((key) => key + 1);
  }

  return (
    <main className="catalog-page">
      <header className="catalog-topbar">
        <div className="catalog-breadcrumb">
          <strong>Point of sale</strong>
          <span aria-hidden="true">/</span>
          <span>Catalog</span>
        </div>
        <div className="catalog-cashier-profile">
          <span aria-hidden="true">C</span>
          Cashier
        </div>
      </header>

      <section className="catalog-content" aria-label="Medicine catalog">
        <div className="catalog-heading">
          <div>
            <span className="catalog-eyebrow">Point of sale</span>
            <h1>Medicine catalog</h1>
            <p>Browse available medicines and add items to the checkout cart.</p>
          </div>
          <button
            type="button"
            className="catalog-cart-button"
            onClick={() => setIsCartOpen((open) => !open)}
            aria-expanded={isCartOpen}
            aria-controls="catalog-cart"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L22 8H6" />
              <circle cx="10" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
            View cart · {cartCount}
          </button>
        </div>

        <div className="catalog-toolbar">
          <label className="catalog-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 4.5 4.5" />
            </svg>
            <input
              type="search"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search for medicine"
              aria-label="Search medicines"
            />
          </label>
          <label className="catalog-category-filter">
            <span className="catalog-visually-hidden">Filter by category</span>
            <select value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)}>
              {categories.map((category) => <option key={category}>{category}</option>)}
            </select>
          </label>
          <div className="catalog-sort">
            <label htmlFor="catalog-sort-select">Sort:</label>
            <select
              id="catalog-sort-select"
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="name">Name</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
            </select>
          </div>
        </div>

        <div className="catalog-results-heading">
          <strong>{loading ? 'Loading products…' : `${products.length} ${products.length === 1 ? 'product' : 'products'}`}</strong>
        </div>

        {error && (
          <div className="catalog-message catalog-message--error" role="alert">
            <p>{error}</p>
            <button type="button" onClick={retryLoading}>Retry</button>
          </div>
        )}
        {!loading && !error && products.length === 0 && (
          <div className="catalog-empty">
            <h2>No medicines found</h2>
            <p>Try another search or choose a different category.</p>
          </div>
        )}
        {!error && products.length > 0 && (
          <div className="catalog-grid">
            {products.map((product) => {
              const stock = product.stockOnHand ?? 0;
              const isOutOfStock = stock <= 0;
              const quantity = cart[product.id] ?? 0;
              return (
                <article className="catalog-product-card" key={product.id}>
                  <div className="catalog-product-art" aria-hidden="true">
                    <span className="catalog-product-symbol"><ProductIcon /></span>
                  </div>
                  <div className="catalog-product-info">
                    <span className="catalog-product-category">{product.category || 'Uncategorized'}</span>
                    <h2>{product.name}</h2>
                    <p className="catalog-product-stock">
                      {isOutOfStock ? 'Out of stock' : `${stock} in stock`}
                    </p>
                    <div className="catalog-product-footer">
                      <div>
                        <strong>{formatPrice(product.retailPrice)}</strong>
                        <span>/ unit</span>
                      </div>
                      <button
                        type="button"
                        className={`catalog-add-button${quantity > 0 ? ' is-added' : ''}`}
                        onClick={() => updateCart(product, 1)}
                        disabled={isOutOfStock || quantity >= stock}
                        aria-label={quantity ? `Add another ${product.name}, ${quantity} in cart` : `Add ${product.name} to cart`}
                      >
                        {quantity >= stock && quantity > 0 ? (
                          `${quantity} added`
                        ) : (
                          <>
                            <span aria-hidden="true">+</span>
                            {quantity > 0 ? `${quantity} · Add` : 'Add'}
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {isCartOpen && (
          <div className="catalog-cart-backdrop" onClick={() => setIsCartOpen(false)}>
            <section
              className="catalog-cart-panel"
              id="catalog-cart"
              role="dialog"
              aria-modal="true"
              aria-labelledby="catalog-cart-title"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="catalog-cart-header">
                <div>
                  <span className="catalog-eyebrow">Point of sale</span>
                  <h2 id="catalog-cart-title">Your cart</h2>
                </div>
                <button type="button" className="catalog-cart-close" onClick={() => setIsCartOpen(false)} aria-label="Close cart">×</button>
              </div>
              {cartProducts.length === 0 ? (
                <div className="catalog-cart-empty">
                  <p>Your cart is empty.</p>
                  <span>Add medicines from the catalog to get started.</span>
                </div>
              ) : (
                <>
                  <ul className="catalog-cart-items">
                    {cartProducts.map((product) => (
                      <li key={product.id}>
                        <div>
                          <strong>{product.name}</strong>
                          <span>{formatPrice(product.retailPrice)} / unit</span>
                        </div>
                        <div className="catalog-quantity-control">
                          <button type="button" onClick={() => updateCart(product, -1)} aria-label={`Remove one ${product.name}`}>−</button>
                          <span>{cart[product.id]}</span>
                          <button
                            type="button"
                            onClick={() => updateCart(product, 1)}
                            disabled={cart[product.id] >= (product.stockOnHand ?? 0)}
                            aria-label={`Add one ${product.name}`}
                          >+</button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="catalog-cart-total">
                    <span>Subtotal</span>
                    <strong>{formatPrice(cartTotal)}</strong>
                  </div>
                </>
              )}
            </section>
          </div>
        )}
      </section>
    </main>
  );
}

export default Catalog;
