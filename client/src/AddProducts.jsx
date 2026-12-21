import { useEffect, useState } from 'react'
import './AddProducts.css'

const CATEGORIES_API = 'http://localhost:8080/api/inventory/categories'
const SUPPLIERS_API = 'http://localhost:8080/api/suppliers'
const MEDICINES_API = 'http://localhost:8080/api/medicines'

const emptySupplier = {
  name: '',
  address: '',
  email: '',
  contactNumber: '',
}

const emptyMedicine = {
  supplierId: '',
  name: '',
  sku: '',
  barcode: '',
  genericName: '',
  dosageForm: '',
  strength: '',
  manufacturer: '',
  categoryId: '',
  baseUnit: '',
  reorderPoint: '',
  requiresPrescription: false,
  isActive: true,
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

    async function loadSuppliers() {
      try {
        const response = await fetch(SUPPLIERS_API)
        if (!response.ok) {
          throw new Error('Unable to load suppliers.')
        }

        const data = await response.json()
        if (isActive) {
          setSuppliers(data)
        }
      } catch (error) {
        if (isActive) {
          setNotice(error.message)
        }
      }
    }

    loadSuppliers()

    return () => {
      isActive = false
    }
  }, [])

  async function handleSupplierSubmit(event) {
    event.preventDefault()

    try {
      const response = await fetch(SUPPLIERS_API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(supplierForm),
      })

      if (!response.ok) {
        throw new Error(await response.text())
      }

      const supplier = await response.json()
      setSuppliers((previous) =>
        previous.some((item) => item.id === supplier.id)
          ? previous
          : [...previous, supplier]
      )
      setMedicineForm((previous) => ({
        ...previous,
        supplierId: supplier.id,
      }))
      setSupplierForm(emptySupplier)
      setNotice('Supplier saved successfully.')
    } catch (error) {
      setNotice(error.message || 'Unable to save supplier.')
    }
  }

  async function handleMedicineSubmit(event) {
    event.preventDefault()

    try {
      const response = await fetch(MEDICINES_API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          supplierId: Number(medicineForm.supplierId),
          categoryId: medicineForm.categoryId
            ? Number(medicineForm.categoryId)
            : null,
          name: medicineForm.name,
          sku: medicineForm.sku,
          barcode: medicineForm.barcode,
          genericName: medicineForm.genericName,
          dosageForm: medicineForm.dosageForm,
          strength: medicineForm.strength,
          manufacturer: medicineForm.manufacturer,
          unit: medicineForm.baseUnit,
          reorderLevel: Number(medicineForm.reorderPoint || 0),
          requiresPrescription: medicineForm.requiresPrescription,
          isActive: medicineForm.isActive,
        }),
      })

      if (!response.ok) {
        throw new Error(await response.text())
      }

      await response.json()
      setMedicineForm(emptyMedicine)
      setNotice('Medicine and supplier mapping saved successfully.')
    } catch (error) {
      setNotice(error.message || 'Unable to save medicine.')
    }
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
                SKU
                <input
                  type="text"
                  placeholder="Enter a unique SKU"
                  value={medicineForm.sku}
                  onChange={(event) =>
                    setMedicineForm((previous) => ({
                      ...previous,
                      sku: event.target.value,
                    }))
                  }
                  required
                />
              </label>

              <label className="add-products-field">
                Barcode (optional)
                <input
                  type="text"
                  placeholder="Enter barcode"
                  value={medicineForm.barcode}
                  onChange={(event) =>
                    setMedicineForm((previous) => ({
                      ...previous,
                      barcode: event.target.value,
                    }))
                  }
                />
              </label>

              <label className="add-products-field">
                Generic name (optional)
                <input
                  type="text"
                  placeholder="Enter generic name"
                  value={medicineForm.genericName}
                  onChange={(event) =>
                    setMedicineForm((previous) => ({
                      ...previous,
                      genericName: event.target.value,
                    }))
                  }
                />
              </label>

              <label className="add-products-field">
                Dosage form (optional)
                <input
                  type="text"
                  placeholder="e.g. Tablet or Syrup"
                  value={medicineForm.dosageForm}
                  onChange={(event) =>
                    setMedicineForm((previous) => ({
                      ...previous,
                      dosageForm: event.target.value,
                    }))
                  }
                />
              </label>

              <label className="add-products-field">
                Strength (optional)
                <input
                  type="text"
                  placeholder="e.g. 500 mg"
                  value={medicineForm.strength}
                  onChange={(event) =>
                    setMedicineForm((previous) => ({
                      ...previous,
                      strength: event.target.value,
                    }))
                  }
                />
              </label>

              <label className="add-products-field">
                Manufacturer (optional)
                <input
                  type="text"
                  placeholder="Enter manufacturer"
                  value={medicineForm.manufacturer}
                  onChange={(event) =>
                    setMedicineForm((previous) => ({
                      ...previous,
                      manufacturer: event.target.value,
                    }))
                  }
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

              <label className="add-products-field">
                Requires prescription
                <select
                  value={String(medicineForm.requiresPrescription)}
                  onChange={(event) =>
                    setMedicineForm((previous) => ({
                      ...previous,
                      requiresPrescription: event.target.value === 'true',
                    }))
                  }
                  required
                >
                  <option value="false">No</option>
                  <option value="true">Yes</option>
                </select>
              </label>

              <label className="add-products-field">
                Active status
                <select
                  value={String(medicineForm.isActive)}
                  onChange={(event) =>
                    setMedicineForm((previous) => ({
                      ...previous,
                      isActive: event.target.value === 'true',
                    }))
                  }
                  required
                >
                  <option value="true">Active</option>
                  <option value="false">Inactive</option>
                </select>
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
