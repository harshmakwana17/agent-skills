# Defensive incident triage and recovery

## Triage and escalation
If credible evidence suggests active exposure, stop unnecessary tests and notify authorized incident owner privately. Record timestamp/timezone, affected assets, observed facts, unknowns, severity, source revision and redacted artifact pointers. Do not attribute an attacker without evidence or contact unauthorized parties. Preserve existing logs/evidence under approved retention and access; avoid altering originals or spreading secrets. Escalate real privacy/security obligations to responsible qualified teams.

## Containment plan
Recommend narrow containment based on affected identity, credential, endpoint, tenant or provider. Identify blast radius, legitimate traffic impact, dependencies, recovery and owner. Secret rotation, session revocation, blocking routes, permission changes, backups, restoring data, provider contact and external notifications require explicit authorization and responsible owner. Do not act on live systems merely because an incident is urgent. If no tools or permission, provide prioritized actions and limitations.

## Recovery and verification
Plan trusted rebuild/restore, credential replacement, policy correction, data integrity checks and monitored restoration. Use isolated tests first and approved production validation. Verify legitimate access plus denied risky paths. Track timeline and chain of custody without exposing customer records or sensitive artifacts. Do not delete forensic evidence or rewrite history to conceal exposure.

## Post-incident
Record root cause (or unconfirmed), contributing controls, corrective actions, owners, deadlines, residual risk and lessons. Separate detection/containment/recovery evidence from recommendations. Update existing SECURITY, MAINTENANCE, BUGS, KNOWN-ISSUES, DECISIONS and TESTING with sanitized information. No absolute guarantee recurrence cannot happen.
