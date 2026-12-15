# Standards mapping without compliance overclaims

## Reference selection
Use OWASP Top 10:2025 as awareness categories, ASVS 5.0.0 as a versioned verification baseline, API Security Top 10:2023 for API-specific review, and GenAI guidance (LLM Top 10:2026 and Agentic Applications 2026) for model and tool boundaries. Use NIST SSDF 1.1 for secure lifecycle practices. Use CWE for weakness classification and FIRST CVSS v4.0 for technical severity when meaningful. Verify current published version and project applicability before each audit; distinguish draft from released material. See [sources.md](sources.md).

## Mapping procedure
Choose ASVS scope/target level with owner based on application risk and contractual requirements. Record versioned requirement ID, applicability, evidence source, control owner, result and gaps. Consult the authoritative requirement text before assigning an ID. Do not invent mappings or claim all controls were tested because a Top 10 list was reviewed. Top 10 categories are not a complete acceptance checklist. Map a finding to CWE and OWASP when supported; a missing mapping does not invalidate evidence.

## Severity and compliance
Use [vulnerability-reporting-and-severity.md](vulnerability-reporting-and-severity.md) for P0–P4 and independent confidence. CVSS vector and score require justified metrics and official calculator; business priority may differ. Do not map a score mechanically to release readiness. PCI DSS, privacy laws and other sector requirements need explicit applicability and qualified review; this skill does not certify legal compliance. Record exact criteria and excluded controls. Do not reproduce entire third-party standards; link official references and maintain project-specific checks.
