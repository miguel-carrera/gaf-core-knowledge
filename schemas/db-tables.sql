-- TEMPLATE: Replace this example with your project's actual table DDL.
-- Keep this file in sync with storage-registry/data-dictionary.md (relational DB section).

-- Example: Inventory table (replace with your project's tables)
CREATE TABLE inventory (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sku VARCHAR(50) UNIQUE NOT NULL,
    product_name TEXT NOT NULL,
    stock_level INT DEFAULT 0,
    price_cents INT, -- Stored in cents to avoid float errors
    metadata JSONB, -- Flexible field for storage-specific attributes
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);