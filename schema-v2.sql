CREATE TABLE IF NOT EXISTS properties (
    id TEXT PRIMARY KEY,
    landlord_id TEXT NOT NULL,

    nickname TEXT NOT NULL,

    street TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    zip TEXT NOT NULL,

    bedrooms INTEGER,
    bathrooms REAL,

    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS tenant_assignments (
    id TEXT PRIMARY KEY,

    property_id TEXT NOT NULL,

    tenant_id TEXT NOT NULL,

    rent_amount REAL NOT NULL,

    lease_start DATE,

    lease_end DATE,

    status TEXT NOT NULL DEFAULT 'ACTIVE'
);