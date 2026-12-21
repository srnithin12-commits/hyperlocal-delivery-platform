# Development roadmap

## Phase 1 — Anna Nagar restaurant pilot discovery

- Treat Anna Nagar, Chennai as the selected first pilot locality.
- Focus exclusively on restaurants serving prepared food.
- Identify a compact cluster of restaurants and nearby customer catchments; do not assume all of Anna Nagar is in the first service zone.
- Speak with at least 10 potential restaurant partners and a small group of likely customers.
- Validate menu management, order acceptance, preparation time, delivery routes and operating hours.
- Validate a proposed 2–3 km service radius against real routes and delivery capacity.
- Agree the first restaurant mix, delivery model and customer support process.

**Exit condition:** a practical Anna Nagar pilot pocket, interested restaurant partners and a validated restaurant delivery operating model.

## Phase 2 — Product and technical foundation

- Finalise customer, restaurant, delivery and admin user journeys.
- Set up a TypeScript application structure.
- Define authentication and role-based permissions.
- Design PostgreSQL data model for restaurants, menus, menu options, orders and delivery assignments.
- Configure development and test environments.
- Establish privacy, security and backup practices.

**Exit condition:** a working development environment and reviewed data/API design.

## Phase 3 — Core restaurant ordering backend

- User and role management.
- Restaurant profile, hours and service-area management.
- Menu categories, dishes, prices and availability.
- Basic variants and add-ons where needed.
- Single-restaurant cart validation.
- Order creation and order status history.
- Basic admin controls and audit trail.

**Exit condition:** test customers can place valid restaurant orders and the system records each state change.

## Phase 4 — Customer and restaurant experiences

- Customer address capture and serviceability check.
- Nearby restaurant discovery and menu browsing.
- Dish selection, supported add-ons, cart and checkout.
- Customer order status screen.
- Restaurant sign-in and profile management.
- Menu and availability management.
- Incoming order acceptance/rejection and preparation updates.

**Exit condition:** a customer can place a restaurant order and the restaurant can process it end-to-end.

## Phase 5 — Delivery and operations

- Admin-assisted delivery assignment.
- Delivery partner assignment list.
- Restaurant pickup and customer drop-off details.
- Pickup, en-route and delivered status updates.
- Failed delivery and issue reporting.
- Customer support and notification workflow.

**Exit condition:** a test restaurant order can be accepted, prepared, assigned, picked up and delivered with an auditable status history.

## Phase 6 — Anna Nagar pilot readiness

- Select the first streets/service boundary within Anna Nagar.
- Onboard the initial restaurant cohort and verify menu details.
- Confirm delivery partner availability and safe food handover procedures.
- Configure payment methods after provider approval and integration testing.
- Test unavailable dishes, substitutions, cancellations, refunds and reconciliation.
- Review privacy, security, consumer, tax and other applicable legal requirements with qualified professionals.
- Run closed tests before accepting public orders.

**Exit condition:** operations can reliably fulfil a small volume of restaurant orders and resolve exceptions.

## Phase 7 — Controlled launch and learning

- Open to a limited customer group inside the selected Anna Nagar pilot boundary.
- Monitor order fulfilment, restaurant acceptance, preparation delays, support issues and delivery costs daily.
- Collect restaurant and customer feedback.
- Fix reliability and usability issues before marketing expansion.
- Expand to adjacent Anna Nagar pockets only when the pilot meets agreed service and financial targets.

## Current status

**Implemented in repository:** Next.js/TypeScript foundation; customer restaurant catalogue and one-restaurant checkout UI; PostgreSQL/Prisma schema; customer registration and login; bcrypt password hashes; hashed server-side session and tracking tokens; HTTP-only session cookies; same-origin mutation checks; database-backed rate limits; customer order creation and order history; restaurant-scoped menu/order APIs; delivery assignment ownership and guarded status updates; admin restaurant onboarding, staff provisioning and delivery assignment APIs; browser security headers; CI workflow.

**Not yet provisioned or verified:** a real PostgreSQL instance, production host, admin account, verified restaurant/staff accounts, customer email/phone verification, password recovery, admin MFA, reviewed migration history, payment provider, maps/address validation, notifications, backups and automated end-to-end security tests. GitHub Actions build checks have been queued but no successful run has been confirmed.

**Important:** this is still not a live service. Demo mode is for catalogue preview only; order creation and tracking require database mode. Do not accept public orders or payments until the database is connected, security launch gates are completed and the app is deployed and tested.
