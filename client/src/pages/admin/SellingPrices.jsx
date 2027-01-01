import { useEffect, useMemo, useState } from 'react';
import './SellingPrices.css';
import { UNIT_OPTIONS } from '../../constants/unitOptions.js';

// Backend API addresses.
const MEDICINES_API = 'http://localhost:8080/api/medicines';
const SELLING_PRICE_API = 'http://localhost:8080/api/selling-prices';

function getCategoryName(product) {
  return typeof product.category === 'string'
    ? product.category
    : product.category?.name || 'Uncategorized';
}

// Main Selling Prices page.
function SellingPrices() {

  // Stores products loaded from the database.
  const [products, setProducts] = useState([]);

  // Stores the selected product.
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Stores search and category filter values.
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Stores selling unit form values.
  const [sellingType, setSellingType] = useState('Card');
  const [unitsPerSale, setUnitsPerSale] = useState('1');
  const [price, setPrice] = useState('');

  // Stores existing selling units.
  const [sellingUnits, setSellingUnits] = useState([]);

  // Stores loading and feedback messages.
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  // Loads medicine records from the medicines API.
  useEffect(() => {
    let isActive = true;

    async function loadProducts() {
      try {
        const response = await fetch(MEDICINES_API);

        if (!response.ok) {
          throw new Error('Unable to load products.');
        }

        const data = await response.json();

        if (isActive) {
          setProducts(data);

          // Selects the first product automatically.
          if (data.length > 0) {
            setSelectedProduct(data[0]);
            setSellingType(
              UNIT_OPTIONS.includes(data[0].unit) ? data[0].unit : 'Pill'
            );
          }
        }
      } catch (err) {
        if (isActive) {
          setError(err.message);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      isActive = false;
    };
  }, []);

  // Loads selling units when the selected product changes.
  useEffect(() => {
    let isActive = true;

    async function loadSellingUnits() {
      if (!selectedProduct) {
        if (isActive) {
          setSellingUnits([]);
        }
        return;
      }

      try {
        const response = await fetch(
          `${SELLING_PRICE_API}/${selectedProduct.id}`
        );

        if (!response.ok) {
          throw new Error('Unable to load existing selling prices.');
        }

        const data = await response.json();

        if (isActive) {
          setSellingUnits(data);
          const existingUnit = data.find((unit) => unit.label === sellingType);
          setUnitsPerSale(
            existingUnit ? String(existingUnit.unitsPerSale) : '1'
          );
          setPrice(existingUnit ? String(existingUnit.price) : '');
        }
      } catch (err) {
        if (isActive) {
          setError(err.message);
        }
      }
    }

    loadSellingUnits();

    return () => {
      isActive = false;
    };
  }, [selectedProduct, sellingType]);

  // Creates a category list from available products.
  const categories = useMemo(() => {
    return [
      'All',
      ...new Set(
        products.map(getCategoryName)
      ),
    ];
  }, [products]);

  // Filters products by name, SKU and category.
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const search = searchText.toLowerCase();

      const matchesSearch =
        product.name?.toLowerCase().includes(search) ||
        product.sku?.toLowerCase().includes(search);

      const matchesCategory =
        selectedCategory === 'All' ||
        getCategoryName(product) === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, searchText, selectedCategory]);

  // Selects a product and clears previous form values.
  function handleProductSelect(product) {
    setSelectedProduct(product);
    setSellingType(
      UNIT_OPTIONS.includes(product.unit) ? product.unit : 'Pill'
    );
    setUnitsPerSale('1');
    setSellingUnits([]);
    setPrice('');
    setMessage('');
    setError('');
  }

  // Saves a selling unit and its price.
  async function handleSavePrice() {
    if (!selectedProduct) {
      setError('Please select a product.');
      return;
    }

    if (
      unitsPerSale === '' ||
      !Number.isInteger(Number(unitsPerSale)) ||
      Number(unitsPerSale) <= 0
    ) {
      setError('Enter a valid number of units per sale.');
      return;
    }

    // Checks the selling price input.
    if (
      price === '' ||
      !Number.isFinite(Number(price)) ||
      Number(price) <= 0
    ) {
      setError('Enter a valid selling price.');
      return;
    }

    setSaving(true);
    setError('');
    setMessage('');

    try {
      const existingUnit = sellingUnits.find(
        (unit) => unit.label === sellingType
      );

      const endpoint = existingUnit
        ? `${SELLING_PRICE_API}/${selectedProduct.id}/${existingUnit.id}`
        : `${SELLING_PRICE_API}/${selectedProduct.id}`;

      // Creates a selling unit or updates its existing record.
      const response = await fetch(
        endpoint,
        {
          method: existingUnit ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            label: sellingType,
            unitsPerSale: Number(unitsPerSale),
            price: Number(price),
            isActive: true,
          }),
        }
      );

      if (!response.ok) {
        const responseText = await response.text();
        throw new Error(responseText || 'Failed to save selling price.');
      }

      // Reloads saved selling units.
      const updatedResponse = await fetch(
        `${SELLING_PRICE_API}/${selectedProduct.id}`
      );

      if (!updatedResponse.ok) {
        throw new Error('Price saved, but the list could not be refreshed.');
      }

      const updatedUnits = await updatedResponse.json();

      setSellingUnits(updatedUnits);
      setMessage(`${sellingType} price saved successfully!`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="selling-page">

      <header className="selling-topbar">
        <div className="selling-breadcrumb">
          <strong>Operations</strong>
          <span aria-hidden="true">/</span>
          <span>Selling Prices</span>
        </div>

        <div className="selling-admin-profile">
          <span aria-hidden="true">A</span>
          Admin
        </div>
      </header>

      <div className="selling-content">
        <div className="selling-page-heading">
          <span className="selling-eyebrow">PRICING</span>
          <h1>Selling Prices</h1>
          <p>
            Set prices by selling type. Confirm pills per box before receiving
            stock by the box.
          </p>
        </div>

        {message && <p className="selling-success" role="status">{message}</p>}
        {error && <p className="selling-error" role="alert">{error}</p>}

        <section className="selling-layout">
          <div className="selling-products-panel">
            <div className="selling-panel-heading">
              <div>
                <h2>Products</h2>
                <p>Showing {filteredProducts.length} products</p>
              </div>

              <label className="selling-category-filter">
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="m6 8 4 4 4-4" />
                </svg>
                <select
                  value={selectedCategory}
                  onChange={(event) => setSelectedCategory(event.target.value)}
                  aria-label="Filter products by category"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category === 'All' ? 'All categories' : category}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="selling-search">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="8.8" cy="8.8" r="5.8" />
                <path d="m13.2 13.2 4 4" />
              </svg>
              <input
                type="search"
                placeholder="Search by product name or SKU"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                aria-label="Search products by name or SKU"
              />
            </label>

            <div className="selling-table">
              <div className="selling-table-heading">
                <span>Product</span>
                <span>SKU</span>
                <span>Unit pricing</span>
              </div>

              {loading ? (
                <p className="selling-empty">Loading products...</p>
              ) : (
                filteredProducts.map((product) => (
                  <button
                    type="button"
                    key={product.id}
                    className={`selling-product-row ${
                      selectedProduct?.id === product.id ? 'selected' : ''
                    }`}
                    onClick={() => handleProductSelect(product)}
                    aria-pressed={selectedProduct?.id === product.id}
                  >
                    <span className="selling-product-name">
                      <strong>{product.name}</strong>
                      <small title={product.supplierNames?.join(', ') || ''}>
                        {product.supplierNames?.length
                          ? `Supplier${product.supplierNames.length === 1 ? '' : 's'}: ${product.supplierNames.join(', ')}`
                          : 'No supplier linked'}
                      </small>
                    </span>
                    <span>{product.sku}</span>
                    <span>
                      {selectedProduct?.id === product.id
                        ? 'Selected'
                        : 'Set prices'}
                    </span>
                  </button>
                ))
              )}

              {!loading && filteredProducts.length === 0 && (
                <p className="selling-empty">No products found.</p>
              )}
            </div>
          </div>

          <div className="selling-price-panel">
            {selectedProduct ? (
              <>
                <h2>Set unit prices</h2>
                <p className="selling-selected-product">
                  {selectedProduct.name} · {selectedProduct.sku}
                </p>

                <div className="selling-unit-example">
                  <strong>Stock and purchase units</strong>
                  <div>
                    <span>
                      Base unit
                      <strong>{selectedProduct.unit || 'Unit'}</strong>
                    </span>
                    <span>
                      Purchased as
                      <strong>
                        {selectedProduct.purchasedAs ||
                          selectedProduct.purchaseUnit ||
                          'Not specified'}
                      </strong>
                    </span>
                  </div>
                </div>

                <label className="selling-field">
                  Selling type
                  <select
                    value={sellingType}
                    onChange={(event) => {
                      const nextSellingType = event.target.value;
                      const existingUnit = sellingUnits.find(
                        (unit) => unit.label === nextSellingType
                      );
                      setSellingType(nextSellingType);
                      setUnitsPerSale(
                        existingUnit
                          ? String(existingUnit.unitsPerSale)
                          : '1'
                      );
                      setPrice(existingUnit ? String(existingUnit.price) : '');
                    }}
                  >
                    {UNIT_OPTIONS.map((unit) => (
                      <option key={unit} value={unit}>
                        {unit}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="selling-field">
                  Units per sale
                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={unitsPerSale}
                    onChange={(event) => setUnitsPerSale(event.target.value)}
                    aria-describedby="selling-units-help"
                  />
                  <small id="selling-units-help" className="selling-field-help">
                    Number of base units in one {sellingType.toLowerCase()}.
                  </small>
                </label>

                <label className="selling-field selling-price-field">
                  Price per {sellingType.toLowerCase()} (LKR)
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    placeholder="Enter amount"
                    value={price}
                    onChange={(event) => setPrice(event.target.value)}
                  />
                </label>

                <button
                  type="button"
                  className="selling-save-button"
                  onClick={handleSavePrice}
                  disabled={saving}
                >
                  <span aria-hidden="true">✓</span>
                  {saving ? 'Saving...' : `Save ${sellingType.toLowerCase()} price`}
                </button>

                {sellingUnits.length > 0 && (
                  <div className="selling-existing-prices">
                    <h3>Saved unit prices</h3>
                    {sellingUnits.map((unit) => (
                      <div key={unit.id}>
                        <span>{unit.label}</span>
                        <strong>
                          LKR {Number(unit.price).toFixed(2)}
                        </strong>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="selling-empty">
                <h2>Select a Product</h2>
                <p>Choose a product to set its selling prices.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

// Makes the page available to App.jsx.
export default SellingPrices;