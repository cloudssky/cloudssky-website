# Managed Kubernetes Service Catalog v0.1

Status: proposed modular scope; every production engagement requires agreed acceptance and responsibility boundaries.

| Module | Proposed scope | Acceptance / boundary |
|---|---|---|
| M01 Cluster lifecycle | Provisioning, configuration, node lifecycle, upgrades | Supported versions, maintenance windows, rollback and health checks agreed |
| M02 Infrastructure & networking | Compute, CNI, ingress, load balancers, storage | Provider/customer responsibilities and access agreed |
| M03 Observability | Metrics, logs, alerting, reporting | Signal coverage, retention and escalation tested |
| M04 Security | RBAC, network policies, hardening, vulnerability management | Baseline, remediation owner and exceptions agreed |
| M05 Backup & recovery | Cluster and selected workload backup, restore | Restore test; scope, RPO/RTO and retention agreed |
| M06 GitOps & automation | IaC, declarative changes, controlled deployments | Repository ownership, approvals and rollback agreed |
| M07 Incident & problem management | Triage, escalation, RCA | Severity, support hours and notification paths agreed |
| M08 Platform services | Messaging, identity, registry, certificates | Component inventory and separate support boundaries |
| M09 Governance | Change controls, evidence, audit assistance | Evidence requirements and retention agreed; no certification promise |
| M10 AI-assisted operations | Governed context and recommendations | Roadmap/evaluation only; no autonomous production execution promised |

## Onboarding gate

Inventory clusters, versions, workloads, dependencies, connectivity, access, licensing and existing obligations. Agree shared responsibility, baseline risks, service window, escalation contacts, change approvals, backup ownership and exit plan. Test agreed acceptance criteria before operational handover.

## Exclusions by default

Application code and data correctness, third-party uptime, licensing and infrastructure costs, unsupported versions, major migrations and 24/7 coverage are not included unless expressly contracted. Customer retains business/data ownership; operational responsibilities are allocated in the engagement-specific RACI. No blanket availability or recovery targets.

## Continuous improvement

Review incidents, capacity, vulnerabilities, lifecycle risks and agreed service indicators. Offboarding includes agreed documentation, access revocation, data handling and handover.
