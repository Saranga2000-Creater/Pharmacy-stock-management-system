import { useEffect, useState } from 'react'
import './AddProducts.css'

const CATEGORIES_API = 'http://localhost:8080/api/inventory/categories'

const emptySupplier = {
  name: '',
  address: '',
  email: '',
  contactNumber: '',
}

const emptyMedicine = {
  supplierId: '',
  name: '',
  categoryId: '',
  baseUnit: '',
  reorderPoint: '',
}

function AddProducts() {
  const [supplierForm, setSupplierForm] = useState(emptySupplier)
  const [medicineForm, setMedicineForm] = useState(emptyMedicine)
  const [suppliers, setSuppliers] = useState([])
  const [categories, setCategories] = useState([])
  const [categoryError, setCategoryError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    let isActive = true

    async function loadCategories() {
      try {
        const response = await fetch(CATEGORIES_API)
        if (!response.ok) {
          throw new Error('Unable to load categories.')
        }

        const data = await response.json()
        if (isActive) {
          setCategories(data)
          setCategoryError('')
        }
      } catch (error) {
        if (isActive) {
          setCategoryError(error.message)
        }
      }
    }

    loadCategories()

    return () => {
      isActive = false
    }
  }, [])

  function handleSupplierSubmit(event) {
    event.preventDefault()
    const supplier = {
      ...supplierForm,
      id: `${Date.now()}`,
    }
    setSuppliers((previous) => [...previous, supplier])
    setMedicineForm((previous) => ({
      ...previous,
      supplierId: supplier.id,
    }))
    setSupplierForm(emptySupplier)
    setNotice('Supplier added for this session.')
  }

  function handleMedicineSubmit(event) {
    event.preventDefault()
    setNotice('Medicine creation is not connected to the inventory API yet.')
  }

  function handleSampleSetup() {
    const sampleSupplier = {
      id: 'sample-supplier',
      name: 'Wellness Medical Supplies',
      address: '24 Main Street, Colombo',
      email: 'orders@wellness.example',
      contactNumber: '+94 11 234 5678',
    }

    setSuppliers((previous) =>
      previous.some((supplier) => supplier.id === sampleSupplier.id)
        ? previous
        : [...previous, sampleSupplier]
    )
    setSupplierForm({
      name: sampleSupplier.name,
      address: sampleSupplier.address,
      email: sampleSupplier.email,
      contactNumber: sampleSupplier.contactNumber,
    })
    setMedicineForm({
      supplierId: sampleSupplier.id,
      name: 'Paracetamol 500 mg',
      categoryId: '',
      baseUnit: 'Tablet',
      reorderPoint: '20',
    })
    setNotice('Sample supplier and medicine details are ready to edit.')
  }

  return (
    <main className="add-products-page">
      <div className="add-products-topbar">
        <div className="add-products-breadcrumb">
          <strong>Operations</strong>
          <span aria-hidden="true">/</span>
          <span>Add Products</span>
        </div>

        <div className="add-products-admin-profile">
          <span aria-hidden="true">A</span>
          Admin
        </div>
      </div>

      <div className="add-products-content">
        <div className="add-products-heading">
          <div>
            <span className="add-products-eyebrow">SUPPLY CATALOG</span>
            <h1>Add Products</h1>
            <p>
              Add suppliers and link their medicines to make them available in
              Supply.
            </p>
          </div>
          <button
            type="button"
            className="add-products-sample-button"
            onClick={handleSampleSetup}
          >
            Try sample setup
          </button>
        </div>

        {notice && (
          <p className="add-products-notice" role="status">
            {notice}
          </p>
        )}

        <section className="add-products-card">
          <div className="add-products-card-heading">
            <h2>Add supplier</h2>
            <p>Check for an existing supplier before adding a new one.</p>
          </div>

          <form onSubmit={handleSupplierSubmit}>
            <div className="add-products-form-grid">
              <label className="add-products-field">
                Supplier name
                <input
                  type="text"
                  placeholder="Enter supplier name"
                  value={supplierForm.name}
                  onChange={(event) =>
                    setSupplierForm((previous) => ({
                      ...previous,
                      name: event.target.value,
                    }))
                  }
                  required
                />
              </label>

              <label className="add-products-field">
                Supplier address
                <input
                  type="text"
                  placeholder="Enter supplier address"
                  value={supplierForm.address}
                  onChange={(event) =>
                    setSupplierForm((previous) => ({
                      ...previous,
                      address: event.target.value,
                    }))
                  }
                  required
                />
              </label>

              <label className="add-products-field">
                Email address
                <input
                  type="email"
                  placeholder="Enter supplier email address"
                  value={supplierForm.email}
                  onChange={(event) =>
                    setSupplierForm((previous) => ({
                      ...previous,
                      email: event.target.value,
                    }))
                  }
                  required
                />
              </label>

              <label className="add-products-field">
                Contact number
                <input
                  type="tel"
                  placeholder="Enter supplier contact number"
                  value={supplierForm.contactNumber}
                  onChange={(event) =>
                    setSupplierForm((previous) => ({
                      ...previous,
                      contactNumber: event.target.value,
                    }))
                  }
                  required
                />
              </label>
            </div>

            <div className="add-products-card-actions">
              <button type="submit" className="add-products-secondary-button">
                Save supplier
              </button>
            </div>
          </form>
        </section>

        <section className="add-products-card add-products-medicine-card">
          <div className="add-products-card-heading">
            <h2>Add medicine</h2>
            <p>Link a medicine to a saved supplier so cashiers can receive it.</p>
          </div>

          <form onSubmit={handleMedicineSubmit}>
            <div className="add-products-form-grid">
              <label className="add-products-field">
                Supplier
                <select
                  value={medicineForm.supplierId}
                  onChange={(event) =>
                    setMedicineForm((previous) => ({
                      ...previous,
                      supplierId: event.target.value,
                    }))
                  }
                  required
                >
                  <option value="">Select an existing supplier</option>
                  {suppliers.map((supplier) => (
                    <option key={supplier.id} value={supplier.id}>
                      {supplier.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="add-products-field">
                Medicine name
                <input
                  type="text"
                  placeholder="Enter medicine name"
                  value={medicineForm.name}
                  onChange={(event) =>
                    setMedicineForm((previous) => ({
                      ...previous,
                      name: event.target.value,
                    }))
                  }
                  required
                />
              </label>

              <label className="add-products-field">
                Category
                <select
                  value={medicineForm.categoryId}
                  onChange={(event) =>
                    setMedicineForm((previous) => ({
                      ...previous,
                      categoryId: event.target.value,
                    }))
                  }
                  required
                >
                  <option value="">Select category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
                {categoryError && (
                  <span className="add-products-field-error" role="alert">
                    {categoryError}
                  </span>
                )}
              </label>

              <label className="add-products-field">
                Base unit
                <select
                  value={medicineForm.baseUnit}
                  onChange={(event) =>
                    setMedicineForm((previous) => ({
                      ...previous,
                      baseUnit: event.target.value,
                    }))
                  }
                  required
                >
                  <option value="">Select base unit</option>
                  {['Tablet', 'Capsule', 'Bottle', 'Vial', 'Sachet', 'Tube'].map(
                    (unit) => (
                      <option key={unit} value={unit}>
                        {unit}
                      </option>
                    )
                  )}
                </select>
              </label>

              <label className="add-products-field">
                Reorder point (optional)
                <input
                  type="number"
                  min="0"
                  step="1"
                  placeholder="Enter a whole number"
                  value={medicineForm.reorderPoint}
                  onChange={(event) =>
                    setMedicineForm((previous) => ({
                      ...previous,
                      reorderPoint: event.target.value,
                    }))
                  }
                />
                <span className="add-products-field-help">
                  Low-stock threshold in base units.
                </span>
              </label>
            </div>

            <div className="add-products-card-actions">
              <button type="submit" className="add-products-primary-button">
                Save medicine
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  )
}

export default AddProducts
