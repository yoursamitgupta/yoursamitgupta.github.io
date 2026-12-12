# Security Policy & Zero-Egress Guarantee

## Data Privacy & Zero-Egress Statement
This repository is engineered for **100% local / in-VPC execution** with zero unauthorized external telemetry, outbound network calls, or raw PII logging.

## Threat Model & Guardrails
- Inputs, credentials, and environment variables are validated and sanitized in-memory before any logging.
- Optional cloud/upstream calls occur only when explicitly configured by the operator.

## Supported Versions & Vulnerability Disclosure
| Version | Supported |
| :--- | :--- |
| `main` / latest | Yes |

Please report security vulnerabilities privately to **amitgupta.tci@gmail.com** (48-hour acknowledgment SLA).
