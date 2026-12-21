# Development roadmap

## Phase 1 — Anna Nagar pilot discovery

- Treat Anna Nagar, Chennai as the selected first pilot locality.
- Identify a compact cluster of streets and nearby merchants; do not assume all of Anna Nagar is in the first service zone.
- Speak with at least 10 potential merchants and a small group of likely customers.
- Check merchant density, product fit, delivery routes and operating hours.
- Validate a proposed 2–3 km service radius against real routes and delivery capacity.
- Agree the first category, delivery model and customer support process.

**Exit condition:** a clearly mapped, practical Anna Nagar pilot pocket, a small group of interested merchants and a validated operating model.

## Phase 2 — Product and technical foundation

- Finalise customer, merchant, delivery and admin user journeys.
- Set up a TypeScript application structure.
- Define authentication and role-based permissions.
- Design PostgreSQL data model and API conventions.
- Configure development and test environments.
- Establish privacy, security and backup practices.

**Exit condition:** a working development environment and reviewed data/API design.

## Phase 3 — Core ordering backend

- User and role management.
- Merchant, store and service-area management.
- Product catalogue, prices and availability.
- Cart and server-side price validation.
- Order creation and status history.
- Basic admin controls and audit trail.

**Exit condition:** test users can place valid orders and the system records each state change.

## Phase 4 — Customer and merchant experiences

- Customer address capture and serviceability check.
- Nearby store discovery and catalogue browsing.
- Cart, checkout and order status.
- Merchant sign-in and store management.
- Product and availability management.
- Incoming order acceptance and preparation updates.

**Exit condition:** a customer can place an order and a merchant can process it end-to-end.

## Phase 5 — Delivery and operations

- Admin-assisted delivery assignment.
- Delivery partner assignment list.
- Pickup and drop-off details.
- Pickup, en-route and delivered status updates.
- Failed delivery and issue reporting.
- Customer support and notification workflow.

**Exit condition:** a test order can be accepted, prepared, assigned, picked up and delivered with an auditable status history.

## Phase 6 — Anna Nagar pilot readiness

- Select the first streets/service boundary within Anna Nagar.
- Onboard the initial merchant cohort.
- Confirm delivery partner availability and safety procedures.
- Configure payment methods after provider approval and integration testing.
- Test refunds, cancellations, substitutions and reconciliation.
- Review privacy, security, terms, tax and other applicable legal requirements with qualified professionals.
- Run closed tests before accepting public orders.

**Exit condition:** operations can reliably fulfil a small volume of real orders and resolve exceptions.

## Phase 7 — Controlled launch and learning

- Open to a limited customer group inside the selected Anna Nagar pilot boundary.
- Monitor fulfilment, support issues and delivery costs daily.
- Collect merchant and customer feedback.
- Fix reliability and usability issues before marketing expansion.
- Expand to adjacent Anna Nagar pockets only when the pilot meets agreed service and financial targets.

## Current status

Repository setup and planning documents are in place. Application code and production services have not yet been built or configured.
