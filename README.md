# NeighbourEats — Hyperlocal Restaurant Delivery Platform

A restaurant-first hyperlocal food ordering MVP planned for Anna Nagar, Chennai.

## Locked pilot decisions

- City: Chennai, Tamil Nadu, India.
- Initial locality: Anna Nagar; exact service pocket must be validated on the ground.
- Category: restaurants and prepared food only.
- Cart rule: one restaurant per order.
- Initial product: mobile-first web application with customer storefront, restaurant portal, delivery-partner workflow and operations preview.
- Delivery operations: human-assisted dispatch during the first pilot.

## Run the local preview

Requirements: Node.js 20+ and npm.

1. Copy .env.example to .env.
2. Leave DEMO_MODE set to true for the sample storefront.
3. Run npm install.
4. Run npm run dev.
5. Open http://localhost:3000.

The demo storefront uses fictional sample restaurants. Order creation is disabled in demo mode; a PostgreSQL database and authenticated customer account are required for database-backed testing.

## App routes

- / — customer storefront and test checkout.
- /restaurant — restaurant portal preview.
- /delivery — delivery-partner workflow preview.
- /admin — operations planning preview.

## Technology

Next.js, React, TypeScript, Prisma and PostgreSQL. Demo mode is available without a database; database mode requires configuration and further implementation.

## Current development status

The initial application foundation and data model have been committed. This is not a production-ready or publicly launched platform. Customer authentication, database-backed sessions, role-scoped merchant/delivery APIs, staff provisioning, order validation, private tracking tokens and database rate limiting are now in the code. Payment processing, email/phone verification, mapping, notifications, backups, migration history and hosting are not yet configured. Merchant and delivery APIs require role-scoped authenticated accounts.

See docs/IMPLEMENTATION_STATUS.md and docs/SECURITY_AND_DEPLOYMENT.md for setup steps, security controls and launch blockers. See docs/PRODUCT_OVERVIEW.md and docs/CHENNAI_PILOT_PLAN.md for product scope and pilot assumptions.

## Security

Never commit .env files, passwords, API keys, private keys, customer data or production database exports. Use environment variables and keep secrets out of GitHub.
