**To:** Marcus Webb
**Subject:** RE: URGENT - Enterprise deal needs multi-tenant by Friday

Hi Marcus,

Thanks for flagging this — a ~$2M ARR opportunity is significant and we're fully on board to explore what's realistic both for Friday and beyond.

I want to make sure we set expectations clearly so we protect both the deal and our engineering velocity. Here's my honest assessment:

**Effort Estimates per Requirement**

| Requirement | Estimate | Notes |
|---|---|---|
| Multi-tenant architecture with data isolation | 6–10 weeks | Schema-per-tenant or row-level security — both require foundational changes to our data layer, migrations, and query paths |
| Custom subdomains per tenant | 1–2 weeks | DNS configuration, routing logic, SSL cert provisioning |
| SSO / SAML 2.0 | 3–5 weeks | Integration with an identity provider, session management overhaul, extensive testing against their IdP |
| Tenant-specific branding & configuration | 2–3 weeks | Config model, asset pipeline changes, UI theming |
| Role-based access control per tenant | 3–5 weeks | New authorization model, permission scoping, admin tooling |
| Audit logging for all tenant activities | 2–4 weeks | Event capture layer, tamper-resistant storage, query/export tooling for compliance |

In total we're looking at roughly **4–6 months** of focused engineering work to do this properly, assuming 2–3 engineers dedicated to it.

**Why Cutting Corners Here Is Risky**

These aren't features we can bolt on — multi-tenancy and data isolation are architectural. If we rush this:

- **Data leakage between tenants** is an existential risk, especially for an enterprise client with legal/compliance requirements. A single incident could kill the deal and create liability.
- **A half-built auth/RBAC system** is worse than none — it gives a false sense of security.
- **Internal cost**: pulling 2–3 engineers off the roadmap for months impacts every other initiative. We need to weigh this deal against what we'd be deferring.

That said, the deal size justifies serious investment — we just need to go in with eyes open.

**What We Can Realistically Demo Friday**

We won't have a production-ready multi-tenant system in 4 days, but we can show a compelling vision:

- A **clickable prototype** demonstrating the tenant experience (custom subdomain, branded UI, isolated dashboard)
- A **walkthrough of our technical architecture plan** showing how we'd implement data isolation and SSO
- Our **existing notification and user management system** as proof of a solid foundation to build on

For a longer-term delivery, I'd estimate a **phased rollout over 3–4 months** with data isolation and SSO in the first phase, followed by RBAC, audit logging, and branding.

**Clarifying Questions for the Prospect**

Before we commit to a plan, it would help to understand:

1. **What is their target go-live date?** If they need production multi-tenancy in weeks, that's a different conversation than months.
2. **What is the purpose of Friday's demo?** Is it a proof-of-concept to sign the contract, or does the contract require a fully working system?
3. **Which requirements are hard blockers vs. nice-to-haves?** For example, do they need SAML on day one, or can they start with a simpler SSO and migrate?
4. **What does their compliance review process look like?** Will they need a security audit or SOC 2 before going live?

Happy to jump on a call tomorrow to align on the plan and what we present to them Friday.

Best,
[Your Name]
