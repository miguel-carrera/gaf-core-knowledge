# GAF Data Dictionary

**TEMPLATE:** Replace the example entities and columns below with your actual data sources and field definitions. Use with `storage-map.yaml`: the map identifies which storage to use and how to connect; this document describes what the data in each store means. Table DDL is in `schemas/db-tables.sql` for migrations and tooling.

## 1. Relational DB (example) (`relational_db`)

Replace the example below with your project’s tables and columns. Keep the same structure (table name, column | type | description) so agents can discover and use your schema.

### 1.1 Inventory Table (example)
| Column | Type | Description |
| :--- | :--- | :--- |
| `id` | UUID | Primary key. Default `gen_random_uuid()`. |
| `sku` | VARCHAR(50) | Unique product identifier. Cross-referenced in Object Store paths (e.g. `products/{category}/{sku}/`). |
| `product_name` | TEXT | Display name of the product. |
| `stock_level` | INT | Current stock count. Default 0. |
| `price_cents` | INT | Price in cents to avoid float errors. |
| `metadata` | JSONB | Flexible field for storage-specific attributes. |
| `updated_at` | TIMESTAMPTZ | Last update time. Default `CURRENT_TIMESTAMP`. |

---

## 2. Automation Logs (file-based)

Run/task logs are written to **files**, not to the relational DB. Use the same field semantics and status values so reporting stays consistent.

| Field | Description |
| :--- | :--- |
| `agent_id` | Identifier of the agent that ran the task. |
| `task_name` | Name of the automation task. |
| `status` | Run status. Use only values from `schemas/allowed-values.md` (`running`, `success`, `failed`). |
| `error_message` | Error details when status is failed. |
| `created_at` | When the log entry was created (ISO-8601 recommended). |

**Path / format:** Define per deployment (e.g. `logs/automation/{task_id}_{timestamp}.json` or append to `logs/automation.log`). Document the chosen pattern in your automation doc or storage-registry so agents know where to read and write logs.

---

## 3. Product Assets (example) (`object_store`)
- **Path Pattern**: `products/{category}/{sku}/` — use `sku` from `inventory` as the bridge.
- **Category derivation:** `category` is taken from `inventory.metadata->>'category'` if present; otherwise use a default (e.g. `uncategorized`) or a separate lookup table per your deployment. Customize this in your data-dictionary copy so agents know how to resolve the path.
- **Naming Convention**: `main_image.jpg`, `spec_sheet.pdf`
- **Agent Note**: Always check for `spec_sheet.pdf` before generating product descriptions.

---

## 4. Knowledge Embeddings (example) (`vector_store`)
- **Dimension:** Must match `storage-map.yaml` (e.g. 1536 for `text-embedding-3-small`). Metadata must include all `required_metadata_fields` below.
- **Namespace: `manuals`**: Official SOPs and Documentation.
- **Namespace: `market_intel`**: Scraped data regarding competitor pricing.

**Vector config** (metadata and document types):

```json
{
  "vector_config": {
    "model": "text-embedding-3-small",
    "required_metadata_fields": ["source_url", "document_type", "timestamp", "security_level"],
    "document_types": ["SOP", "Product_Manual", "Legal_Compliance", "Market_Research"]
  }
}
```

---

## 5. Cache Layer (example) (`cache_layer`)

Canonical key patterns and TTLs. Use these when reading or writing cache entries so all automations and agents behave consistently.

| Key Pattern | TTL | Purpose |
| :--- | :--- | :--- |
| `session:{agent_id}` | 1h | Agent session memory (context, partial state). |
| `lock:{task_id}` | 5m | Temporary processing lock to avoid duplicate runs. |
| `idempotency:{task_id}:{payload_hash}` | 24h | Idempotency token for safe retries. |

**Conventions:**

- Use `agent_id` and `task_id` as defined in your automation or manifest.
- For `payload_hash`, use a stable hash (e.g. SHA-256) of the input payload.
- Extend or add patterns here when introducing new cache use cases.
