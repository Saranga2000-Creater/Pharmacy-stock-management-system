import { useEffect, useMemo, useState } from 'react';
import './SellingPrices.css';

// Backend API addresses.
const INVENTORY_API = 'http://localhost:8080/api/inventory';
const SELLING_PRICE_API = 'http://localhost:8080/api/selling-prices';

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
  const [unitsPerSale, setUnitsPerSale] = useState('');
  const [price, setPrice] = useState('');

  // Stores existing selling units.
  const [sellingUnits, setSellingUnits] = useState([]);

  // Stores loading and feedback messages.
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  // Loads products from the inventory API.
  useEffect(() => {
    let isActive = true;

    async function loadProducts() {
      try {
        const response = await fetch(INVENTORY_API);

        if (!response.ok) {
          throw new Error('Unable to load products.');
        }

        const data = await response.json();

        if (isActive) {
          setProducts(data);

          // Selects the first product automatically.
          if (data.length > 0) {
            setSelectedProduct(data[0]);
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
  }, [selectedProduct]);

  // Creates a category list from available products.
  const categories = useMemo(() => {
    return [
      'All',
      ...new Set(
        products.map((product) => product.category || 'Uncategorized')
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
        (product.category || 'Uncategorized') === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, searchText, selectedCategory]);

  // Selects a product and clears previous form values.
  function handleProductSelect(product) {
    setSelectedProduct(product);
    setSellingType('Card');
    setUnitsPerSale('');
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

    // Checks the quantity input.
    if (
      unitsPerSale === '' ||
      !Number.isInteger(Number(unitsPerSale)) ||
      Number(unitsPerSale) <= 0
    ) {
      setError('Enter a valid quantity.');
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
      // Sends selling unit information to Spring Boot.
      const response = await fetch(
        `${SELLING_PRICE_API}/${selectedProduct.id}`,
        {
          method: 'POST',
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

      // Clears the form after saving.
      setUnitsPerSale('');
      setPrice('');

    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="selling-page">

      {/* Page heading and Admin profile. */}
      <header className="selling-header">
        <div>
          <p className="selling-breadcrumb">OPERATIONS / SELLING PRICES</p>
          <h1>Selling Prices</h1>
          <p>Set a separate price for each way a product is sold.</p>
        </div>

        <div className="selling-admin-profile">
          <span>A</span>
          Admin
        </div>
      </header>

      {/* Success and error messages. */}
      {message && <p className="selling-success">{message}</p>}
      {error && <p className="selling-error">{error}</p>}

      <section className="selling-layout">

        {/* Left panel: product list. */}
        <div className="selling-products-panel">

          <div className="selling-panel-heading">
            <div>
              <h2>Products</h2>
              <p>Showing {filteredProducts.length} products</p>
            </div>

            {/* Category filter. */}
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
          </div>

          {/* Product search. */}
          <input
            className="selling-search"
            type="text"
            placeholder="Search by product name or SKU"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />

          {/* Product list table. */}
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
                >
                  <span>{product.name}</span>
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

        {/* Right panel: selling price form. */}
        <div className="selling-price-panel">

          {selectedProduct ? (
            <>
              <h2>Set unit prices</h2>

              <p className="selling-selected-product">
                {selectedProduct.name} · {selectedProduct.sku}
              </p>

              {/* Example base unit setup. */}
              <div className="selling-unit-example">
                <strong>Example unit setup</strong>

                <div>
                  <span>
                    Base unit
                    <strong>Pill</strong>
                  </span>

                  <span>
                    Purchased as
                    <strong>Box</strong>
                  </span>
                </div>
              </div>

              {/* Selling type selection. */}
              <label className="selling-field">
                Selling type

                <select
                  value={sellingType}
                  onChange={(event) => setSellingType(event.target.value)}
                >
                  <option value="Pill">Pill</option>
                  <option value="Card">Card</option>
                  <option value="Box">Box</option>
                  <option value="Bottle">Bottle</option>
                  <option value="Pack">Pack</option>
                </select>
              </label>

              {/* Quantity and price inputs. */}
              <div className="selling-input-grid">

                <label className="selling-field">
                  {sellingType === 'Pill'
                    ? 'Pills per unit'
                    : `${sellingType}s per unit`}

                  <input
                    type="number"
                    min="1"
                    step="1"
                    placeholder="e.g. 10"
                    value={unitsPerSale}
                    onChange={(event) =>
                      setUnitsPerSale(event.target.value)
                    }
                  />
                </label>

                <label className="selling-field">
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

              </div>

              <p className="selling-help">
                Set a separate price for each available selling type.
              </p>

              {/* Saves the selling price to MySQL. */}
              <button
                type="button"
                className="selling-save-button"
                onClick={handleSavePrice}
                disabled={saving}
              >
                {saving ? 'Saving...' : `✓ Save ${sellingType} price`}
              </button>

              {/* Displays existing selling units. */}
              {sellingUnits.length > 0 && (
                <div className="selling-existing-prices">
                  <h3>Saved unit prices</h3>

                  {sellingUnits.map((unit) => (
                    <div key={unit.id}>
                      <span>
                        {unit.label} ({unit.unitsPerSale} pills)
                      </span>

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
    </main>
  );
}

// Makes the page available to App.jsx.
export default SellingPrices;