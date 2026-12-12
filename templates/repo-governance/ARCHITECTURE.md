# Architecture

## System Flow

```mermaid
flowchart LR
    A[Client Input] --> B[Deterministic Guardrail / Validation]
    B --> C[Core Local Engine]
    C --> D[Structured Output & Audit Telemetry]
```

## Deterministic vs. Probabilistic Boundaries
- Deterministic validation, schema checks, and PII redaction execute first in `< 10ms`.
- Probabilistic / LLM inference is invoked only as an explicit, bounded fallback.
- Invalid inputs fail closed with structured error codes.
