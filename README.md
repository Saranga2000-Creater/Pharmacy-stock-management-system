# Pharmacy-stock-management-system
Advanced Programming Technique (Group Project) 

## Database schema

The backend is configured to use MySQL (`pharmacy_db`). The JPA entities define the tables and key relationships below, and Hibernate creates or updates them when the application starts. Account management, supply receiving, checkout, and the associated analytics workflows still need service/API implementations.

### Entity relationship diagram

```mermaid
erDiagram
    CATEGORIES ||--o{ MEDICINES : groups
    MEDICINES ||--o{ SUPPLIER_PRODUCTS : available_from
    SUPPLIERS ||--o{ SUPPLIER_PRODUCTS : supplies
    SUPPLIERS ||--o{ SUPPLIES : delivers
    USERS ||--o{ SUPPLIES : receives
    SUPPLIES ||--o{ MEDICINE_BATCHES : contains
    MEDICINES ||--o{ MEDICINE_BATCHES : stocked_as
    MEDICINES ||--o{ SELLING_UNITS : sold_as
    SALES ||--|{ SALE_ITEMS : contains
    SELLING_UNITS ||--o{ SALE_ITEMS : priced_as
    SALE_ITEMS ||--|{ SALE_ITEM_BATCHES : fulfilled_by
    MEDICINE_BATCHES ||--o{ SALE_ITEM_BATCHES : depleted_from
    MEDICINE_BATCHES ||--o{ STOCK_MOVEMENTS : tracks
    USERS ||--o{ SALES : processes
    USERS ||--o{ STOCK_MOVEMENTS : performs
    PHARMACY_SETTINGS {
        bigint id PK
        varchar setting_key UK
        varchar setting_value
        varchar pharmacy_name
        varchar currency
        varchar business_address
        varchar receipt_footer
        varchar display_name
        varchar default_workspace
        varchar time_zone
        boolean low_stock_alerts
        boolean expiry_alerts_enabled
        int expiry_alert_days
        boolean supplier_order_updates
        datetime created_at
        datetime updated_at
    }
    CATEGORIES {
        bigint id PK
        varchar name UK
        varchar description
        datetime created_at
        datetime updated_at
    }
    MEDICINES {
        bigint id PK
        bigint category_id FK
        varchar name
        varchar sku UK
        varchar barcode UK
        varchar generic_name
        varchar dosage_form
        varchar strength
        varchar manufacturer
        varchar unit
        int reorder_level
        boolean requires_prescription
        boolean is_active
        datetime created_at
        datetime updated_at
    }
    SUPPLIERS {
        bigint id PK
        varchar name
        varchar address
        varchar email
        varchar contact_number
        boolean is_active
        datetime created_at
        datetime updated_at
    }
    SUPPLIER_PRODUCTS {
        bigint id PK
        bigint supplier_id FK
        bigint product_id FK
    }
    USERS {
        bigint id PK
        varchar username UK
        varchar password_hash
        varchar display_name
        enum role
        boolean is_active
        datetime created_at
        datetime updated_at
    }
    SUPPLIES {
        bigint id PK
        bigint supplier_id FK
        bigint received_by FK
        varchar supplier_reference
        datetime received_at
        varchar notes
        datetime created_at
    }
    MEDICINE_BATCHES {
        bigint id PK
        bigint medicine_id FK
        bigint supply_id FK
        varchar batch_number
        date manufacture_date
        date expiry_date
        int quantity_received
        int quantity_available
        decimal purchase_price
        decimal selling_price
        datetime received_at
        datetime created_at
        datetime updated_at
    }
    SELLING_UNITS {
        bigint id PK
        bigint medicine_id FK
        varchar label
        int units_per_sale
        decimal price
        boolean is_active
        datetime created_at
        datetime updated_at
    }
    SALES {
        bigint id PK
        bigint cashier_id FK
        varchar receipt_number UK
        decimal subtotal
        decimal discount_amount
        decimal total
        enum status
        datetime sold_at
    }
    SALE_ITEMS {
        bigint id PK
        bigint sale_id FK
        bigint selling_unit_id FK
        varchar medicine_name
        varchar selling_unit_label
        int quantity
        int units_per_sale
        decimal unit_price
        decimal line_total
    }
    SALE_ITEM_BATCHES {
        bigint id PK
        bigint sale_item_id FK
        bigint batch_id FK
        int quantity_base_units
        decimal unit_cost_per_base_unit
    }
    STOCK_MOVEMENTS {
        bigint id PK
        bigint batch_id FK
        bigint performed_by FK
        enum movement_type
        int quantity_change
        varchar reference_type
        bigint reference_id
        varchar notes
        datetime created_at
        datetime updated_at
    }
```

### Table purpose and workflow

- **`categories`, `medicines`** — Admin product setup. A medicine has a unique SKU, optional unique barcode, base stock unit, and optional category.
- **`suppliers`, `supplier_products`** — Supplier details and the many-to-many list of medicines each supplier can provide. The `(supplier_id, product_id)` pair must be unique.
- **`supplies`, `medicine_batches`** — A supply is a delivery/receipt from one supplier, recorded by a user. Each batch row is a delivered medicine lot and holds its expiry, received quantity, remaining quantity, and purchase cost. Batches can link to their supply to trace stock to the supplier; the link is optional for existing/manual batch records.
- **`selling_units`** — Admin-defined selling types and prices per medicine, such as one tablet, a strip, or a box. `units_per_sale` converts the selling quantity into the medicine's base stock unit; `(medicine_id, label)` must be unique.
- **`sales`, `sale_items`, `sale_item_batches`** — Checkout records. A sale belongs to the cashier; its items retain the selling type, quantity, and price at time of sale. Batch allocations record which lots fulfilled each line, including when one line draws from multiple lots.
- **`stock_movements`** — Inventory audit trail by batch and performing user. Record receipts as `PURCHASE_IN`, checkout deductions as `SALE_OUT`, and corrections/returns/expiry write-offs with the corresponding movement type. Keep `quantity_change` signed (positive for additions, negative for deductions).
- **`users`** — Staff account entity with password hashes (never plaintext passwords) and a role restricted to `ADMIN` or `CASHIER`. Account creation and permission enforcement still need backend implementation.
- **`pharmacy_settings`** — Pharmacy profile, currency, display preferences, and notification settings.

### Inventory and checkout rules

1. Store stock quantities in each medicine's base unit. Sellable stock is the sum of `medicine_batches.quantity_available` for unexpired batches; the movement log provides the audit history.
2. Receiving a supply creates a supply record, its medicine batch rows, and matching positive stock movements in one database transaction.
3. A sale item snapshots the medicine and selling-unit labels, selling price, and units-per-sale so later product or price edits do not rewrite historical reports. Record the batch purchase cost per base unit in `sale_item_batches` to calculate historical gross profit.
4. Convert sold quantity to base units using `units_per_sale`, allocate those units to batches (prefer earliest expiry), and reduce batch quantities in the same transaction as saving the sale and its `SALE_OUT` movements.
5. Give each sale a status such as `COMPLETED` or `VOIDED`. Analytics should include completed sales only; voiding a sale must restore its allocated stock and write reversing stock movements in one transaction. Keep past sales and stock movements for traceability rather than deleting them.
6. Do not allow checkout to consume more than the available quantity, sell expired batches, or reduce a batch below zero.

### Analytics and inventory alerts

Most analytics and stock alerts should be computed from the transactional tables rather than maintained as separately editable totals:

- **Sales dashboard:** aggregate completed `sales` by `sold_at` for revenue and transaction counts; use `sale_items` for units sold and top-selling products. Calculate gross profit from item revenue minus the allocated batch costs in `sale_item_batches`. Persist the sale status and item price/cost snapshots so reports remain stable after later edits.
- **Low-stock alert:** compare each active medicine's `reorder_level` with the sum of its unexpired batches' `quantity_available`, in the medicine's base unit. `medicines.reorder_level` and the existing `pharmacy_settings.low_stock_alerts` already provide the threshold and master switch.
- **Expiry alert:** `GET /api/inventory/expiry-alerts` returns batches with remaining stock that are expired (`expiry_date < CURRENT_DATE`) or expiring soon (`expiry_date` through `CURRENT_DATE + expiry_alert_days`). `expiry_alerts_enabled` and `expiry_alert_days` in `pharmacy_settings` control the results.
- **Indexes:** the JPA entities declare indexes on `medicine_batches(expiry_date, quantity_available)` and `medicine_batches(medicine_id, expiry_date)` for inventory/expiry queries; `sales(status, sold_at)` for dashboard ranges; `sale_items(sale_id)` and `sale_item_batches(batch_id)` for sales breakdowns; and `stock_movements(batch_id, created_at)` for movement history. Unique keys cover SKU, barcode, supplier-product pairs, selling-unit labels, sale receipt numbers, and usernames.

An `inventory_alerts` table is not required if alerts are calculated on demand or by a scheduled service. Add one only if the product needs alert history, acknowledgment, or per-user read state; in that case store the alert type, related medicine/batch, detected value, status, and acknowledgment user/timestamp, while continuing to calculate the underlying stock and expiry conditions from the source tables.

