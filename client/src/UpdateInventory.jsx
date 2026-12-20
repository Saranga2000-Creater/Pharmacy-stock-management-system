
import { useEffect, useMemo, useState } from 'react';
import './UpdateInventory.css';

// Backend API address.
const API_URL = 'http://localhost:8080/api/inventory';

function UpdateInventory() {

  // Stores all inventory products received from the backend.
  const [inventory, setInventory] = useState([]);

  // Stores all available categories received from MySQL.
  const [availableCategories, setAvailableCategories] = useState([]);

  // Stores the product currently selected for editing.
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Stores the search text.
  const [searchText, setSearchText] = useState('');

  // Stores the selected category filter.
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Stores the loading state.
  const [loading, setLoading] = useState(true);

  // Stores error messages.
  const [error, setError] = useState('');

  // Stores success messages.
  const [message, setMessage] = useState('');

  // Prepares a product for the editing panel.
  function prepareProduct(product) {
    return {
      ...product,
      stockOnHand: product.stockOnHand ?? 0,
      reorderPoint: product.reorderPoint ?? 0,
      retailPrice: product.retailPrice ?? 0,
      categoryId: product.categoryId ?? '',
      category: product.category || 'Uncategorized',
    };
  }

  // Selects a product and prepares its editable information.
  function selectProduct(product) {
    setSelectedProduct(prepareProduct(product));

    // Clears old messages when another product is selected.
    setMessage('');
    setError('');
  }

  // Creates a list of available category names for filtering.
  const categories = useMemo(() => {
    return [
      'All',
      ...new Set(
        inventory.map((item) => item.category || 'Uncategorized')
      ),
    ];
  }, [inventory]);

  // Filters products using search text and category.
  const filteredInventory = useMemo(() => {
    return inventory.filter((item) => {

      // Converts the search text to lowercase.
      const search = searchText.toLowerCase();

      // Checks the product name and SKU.
      const matchesSearch =
        item.name?.toLowerCase().includes(search) ||
        item.sku?.toLowerCase().includes(search);

      // Checks the selected category.
      const matchesCategory =
        selectedCategory === 'All' ||
        (item.category || 'Uncategorized') === selectedCategory;

      // Returns products matching both conditions.
      return matchesSearch && matchesCategory;
    });
  }, [inventory, searchText, selectedCategory]);

  // Updates one field in the selected product.
  function handleFieldChange(field, value) {
    setSelectedProduct((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  // Loads inventory and category data from the backend.
  useEffect(() => {

    // Tracks whether this component is still mounted.
    let isMounted = true;

    // Loads inventory and categories together.
    async function fetchInitialData() {
      try {

        // Requests all inventory products.
        const inventoryResponse = await fetch(API_URL);

        // Checks whether the inventory request succeeded.
        if (!inventoryResponse.ok) {
          throw new Error('Unable to load inventory.');
        }

        // Converts inventory response into JavaScript data.
        const inventoryData = await inventoryResponse.json();

        // Requests all available categories.
        const categoryResponse = await fetch(`${API_URL}/categories`);

        // Checks whether the category request succeeded.
        if (!categoryResponse.ok) {
          throw new Error('Unable to load categories.');
        }

        // Converts category response into JavaScript data.
        const categoryData = await categoryResponse.json();

        // Updates the screen only if the component is still mounted.
        if (isMounted) {

          // Stores inventory products.
          setInventory(inventoryData);

          // Stores category IDs and names.
          setAvailableCategories(categoryData);

          // Automatically selects the first product.
          if (inventoryData.length > 0) {
            setSelectedProduct(prepareProduct(inventoryData[0]));
          } else {
            setSelectedProduct(null);
          }

          // Clears previous error messages.
          setError('');
        }

      } catch (err) {

        // Displays an error if either request fails.
        if (isMounted) {
          setError(err.message);
        }

      } finally {

        // Stops the loading indicator.
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    // Starts loading the initial data.
    fetchInitialData();

    // Prevents state updates after the component is removed.
    return () => {
      isMounted = false;
    };
  }, []);

  // Reloads inventory after an update.
  async function loadInventory() {
    try {

      // Requests the latest inventory data.
      const response = await fetch(API_URL);

      // Checks whether the request succeeded.
      if (!response.ok) {
        throw new Error('Unable to reload inventory.');
      }

      // Converts the response into JavaScript data.
      const data = await response.json();

      // Updates the inventory list.
      setInventory(data);

      // Keeps the currently selected product selected.
      const updatedProduct = data.find(
        (item) => item.id === selectedProduct?.id
      );

      // Updates the editing panel with the latest details.
      if (updatedProduct) {
        setSelectedProduct(prepareProduct(updatedProduct));
      } else if (data.length > 0) {

        // Selects the first product if the previous selection is missing.
        setSelectedProduct(prepareProduct(data[0]));

      } else {

        // Clears the selection if no products remain.
        setSelectedProduct(null);
      }

    } catch (err) {

      // Displays an error if reloading fails.
      setError(err.message);
    }
  }

  // Saves the editable product information.
  async function saveChanges() {

    // Stops if no product is selected.
    if (!selectedProduct) return;

    try {

      // Clears previous messages.
      setMessage('');
      setError('');

      // Checks whether the reorder point is valid.
      if (
        selectedProduct.reorderPoint === '' ||
        !Number.isFinite(Number(selectedProduct.reorderPoint)) ||
        Number(selectedProduct.reorderPoint) < 0
      ) {
        throw new Error('Enter a valid reorder point.');
      }

      // Checks whether the retail price is valid.
      if (
        selectedProduct.retailPrice === '' ||
        !Number.isFinite(Number(selectedProduct.retailPrice)) ||
        Number(selectedProduct.retailPrice) < 0
      ) {
        throw new Error('Enter a valid retail price.');
      }

      // Checks whether a valid category is selected.
      if (
        selectedProduct.categoryId === '' ||
        !Number.isFinite(Number(selectedProduct.categoryId))
      ) {
        throw new Error('Please select a valid category.');
      }

      // Updates the reorder point in the backend.
      const reorderResponse = await fetch(
        `${API_URL}/${selectedProduct.id}/reorder-point?reorderPoint=${encodeURIComponent(selectedProduct.reorderPoint)}`,
        { method: 'PUT' }
      );

      // Checks whether the reorder point update succeeded.
      if (!reorderResponse.ok) {
        throw new Error('Failed to update reorder point.');
      }

      // Updates the retail price in the backend.
      const priceResponse = await fetch(
        `${API_URL}/${selectedProduct.id}/price?newPrice=${encodeURIComponent(selectedProduct.retailPrice)}`,
        { method: 'PUT' }
      );

      // Checks whether the retail price update succeeded.
      if (!priceResponse.ok) {
        throw new Error('Failed to update retail price.');
      }

      // Updates the selected product category in the backend.
      const categoryResponse = await fetch(
        `${API_URL}/${selectedProduct.id}/category?categoryId=${encodeURIComponent(selectedProduct.categoryId)}`,
        { method: 'PUT' }
      );

      // Checks whether the category update succeeded.
      if (!categoryResponse.ok) {
        throw new Error('Failed to update product category.');
      }

      // Reloads inventory to get the latest database values.
      await loadInventory();

      // Displays success after all three updates succeed.
      setMessage('Product details updated successfully!');

    } catch (err) {

      // Displays an error if saving fails.
      setError(err.message);
    }
  }

  // Returns a CSS class based on stock status.
  function getStatusClass(status) {
    if (status === 'Out of stock') return 'out-of-stock';
    if (status === 'Low stock') return 'low-stock';

    return 'in-stock';
  }

  return (
    <main className="update-page">

      {/* Page heading and description. */}
      <header className="update-header">
        <div>
          <p className="update-breadcrumb">OPERATIONS / UPDATE</p>
          <h1>Update Inventory</h1>
          <p>Manage stock levels, pricing and product categories.</p>
        </div>

        {/* Displays the Admin profile. */}
        <div className="update-admin-profile">
          <span className="update-admin-avatar">A</span>
          <span>Admin</span>
        </div>
      </header>

      {/* Displays success and error messages. */}
      {message && <p className="update-success">{message}</p>}
      {error && <p className="update-error">{error}</p>}

      <section className="inventory-layout">

        {/* Left side: inventory product list. */}
        <div className="inventory-list-panel">

          <div className="inventory-panel-heading">
            <h2>Stock List</h2>
            <span>{filteredInventory.length} products</span>
          </div>

          {/* Product search input. */}
          <input
            className="inventory-search"
            type="text"
            placeholder="Search product or SKU..."
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />

          {/* Category filter. */}
          <select
            className="inventory-filter"
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          {/* Displays the products received from the backend. */}
          {loading ? (
            <p className="inventory-message">Loading inventory...</p>
          ) : (
            <div className="inventory-products">

              {/* Displays each product as a selectable item. */}
              {filteredInventory.map((product) => (
                <button
                  type="button"
                  className={`inventory-product ${
                    selectedProduct?.id === product.id ? 'selected' : ''
                  }`}
                  key={product.id}
                  onClick={() => selectProduct(product)}
                >
                  <span className="inventory-product-name">
                    {product.name}
                  </span>

                  <span className="inventory-product-sku">
                    SKU: {product.sku}
                  </span>

                  <span className="inventory-product-stock">
                    Stock: {product.stockOnHand}
                  </span>

                  <span
                    className={`inventory-status ${getStatusClass(product.status)}`}
                  >
                    {product.status}
                  </span>
                </button>
              ))}

              {/* Displays a message when no products match. */}
              {filteredInventory.length === 0 && (
                <p className="inventory-message">No products found.</p>
              )}
            </div>
          )}
        </div>

        {/* Right side: selected product editing panel. */}
        <div className="inventory-edit-panel">

          {selectedProduct ? (
            <>

              {/* Displays the selected product information. */}
              <div className="inventory-panel-heading">
                <div>
                  <h2>Edit Product</h2>
                  <p>{selectedProduct.name}</p>
                </div>

                <span className="edit-product-sku">
                  {selectedProduct.sku}
                </span>
              </div>

              {/* Displays the current stock quantity as read-only. */}
              <label className="inventory-field">
                Stock on Hand
                <input
                  type="number"
                  value={selectedProduct.stockOnHand}
                  readOnly
                />
              </label>

              {/* Allows the admin to edit the reorder point. */}
              <label className="inventory-field">
                Reorder Point
                <input
                  type="number"
                  min="0"
                  value={selectedProduct.reorderPoint}
                  onChange={(event) =>
                    handleFieldChange('reorderPoint', event.target.value)
                  }
                />
              </label>

              {/* Allows the admin to edit the retail price. */}
              <label className="inventory-field">
                Retail Price
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={selectedProduct.retailPrice}
                  onChange={(event) =>
                    handleFieldChange('retailPrice', event.target.value)
                  }
                />
              </label>

              {/* Allows the admin to select a different category. */}
              <label className="inventory-field">
                Category
                <select
                  value={selectedProduct.categoryId}
                  onChange={(event) => {
                    const categoryId = event.target.value;

                    // Finds the category name for the selected ID.
                    const selectedCategoryData = availableCategories.find(
                      (category) =>
                        String(category.id) === categoryId
                    );

                    // Updates both category ID and category name.
                    setSelectedProduct((previous) => ({
                      ...previous,
                      categoryId: categoryId,
                      category: selectedCategoryData
                        ? selectedCategoryData.name
                        : 'Uncategorized',
                    }));
                  }}
                >
                  <option value="" disabled>
                    Select a category
                  </option>

                  {availableCategories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </label>

              {/* Saves the edited product information. */}
              <button
                type="button"
                className="inventory-save-button"
                onClick={saveChanges}
              >
                Save Changes
              </button>

            </>
          ) : (
            // Displays a message when no product is selected.
            <div className="inventory-empty-selection">
              <h2>Select a Product</h2>
              <p>Choose a product from the stock list to view its details.</p>
            </div>
          )}

        </div>
      </section>
    </main>
  );
}

// Makes the Update Inventory page available to the application.
export default UpdateInventory;
