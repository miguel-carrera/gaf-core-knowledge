# Allowed Values (Enums)

**TEMPLATE:** Canonical values for fields that agents or automations write. Keep these where they apply; add or replace with your project’s own enums (e.g. status codes, severity levels) and keep this file in sync with your data-dictionary and templates. Use these exactly so reporting and downstream logic stay consistent. Automation run logs are written to **files** (see `storage-registry/data-dictionary.md` §2).

---

## Automation logs STATUS (run / task log)

| Value | Meaning |
|-------|---------|
| `running` | Task has started and is in progress. |
| `success` | Task completed without error. |
| `failed` | Task ended with an error (see `error_message`). |

Use one of these when writing run status to automation log files. Do not invent other status strings.

---

## Incident report SEVERITY (`incident-report-template.md`)

| Value | Meaning |
|-------|---------|
| `LOW` | Minor issue; no immediate user impact. |
| `MEDIUM` | Noticeable impact; may need follow-up. |
| `HIGH` | Significant failure; requires prompt action. |
| `CRITICAL` | Major outage or data risk; immediate response. |

Use one of these in the INCIDENT_METADATA section of an incident report.
