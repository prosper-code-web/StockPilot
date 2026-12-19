# StockPilot

A local-first inventory and small-business management app built with HTML, CSS and vanilla JavaScript.

## Run
1. Extract the ZIP.
2. Open `index.html` in a modern browser.
3. Start with the sample products, then add your own records.

No Node.js, build step or backend is required.

## Included
- Dashboard with sales chart and business snapshot
- Product catalogue with create, edit, delete, search and category filtering
- Inventory adjustments and movement history
- Sales recording with automatic stock deduction and stock validation
- Purchase recording with optional stock receipt and stock increases
- Customer and supplier records
- Expense tracking
- Financial and inventory reports
- Currency and business settings
- Dark mode
- JSON backup export and import
- LocalStorage persistence

## Important limitations
This is a single-browser prototype. Data is stored in the browser's LocalStorage, so it does not automatically sync across devices or users. There is no authentication, server-side database, multi-user permission system, tax engine, or payment integration yet. Export regular backups. For a real production deployment, the next step is Supabase authentication, database tables, row-level security, server-side validation and audited migrations.

## Accounting note
The current reports calculate revenue, product cost, gross profit and estimated net profit from recorded data. They do not yet account for refunds, taxes, payment processing fees, inventory valuation methods, or unpaid-credit reconciliation.

## Purchase flow validation
The purchase form validates that quantity is a positive whole number and unit cost is a valid non-negative number. A purchase marked **Received** increases product stock and records a stock movement; a purchase marked **Pending** is saved without changing stock.
