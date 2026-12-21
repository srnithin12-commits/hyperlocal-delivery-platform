# Implementation status

## Added to the repository

- Next.js and TypeScript application foundation.
- Customer storefront with sample Anna Nagar restaurants and menu browsing.
- Single-restaurant cart, test checkout and basic order-number status lookup.
- Server-side validation of order details, restaurant, menu item ownership, availability and server-side prices.
- PostgreSQL/Prisma schema for restaurants, menu items, orders, order lines, status history and delivery assignments.
- Restaurant, delivery-partner and operations portal preview pages.
- Seed script that creates sample restaurants as unapproved records.
- Demo mode so the customer storefront can be explored without a database.

## Important limitations

This is a working-code foundation, not a production-ready or publicly launched food delivery service.

- Demo mode is the default. Test orders are held in server memory and disappear when the server restarts.
- Database mode requires PostgreSQL, migrations and seed data.
- Customer registration/login, hashed server-side sessions, role checks, restaurant-scoped merchant APIs, delivery assignment ownership and admin provisioning have been implemented. Email/phone verification, password recovery and admin MFA remain outstanding.
- Admin page is informational only and has no admin actions.
- Payment gateway, UPI, refunds, maps, address geocoding, address serviceability, SMS/WhatsApp notifications and live rider location are not integrated.\n- Customer order status lookup uses a private random tracking token; rate limiting and a production-grade customer account/ownership flow are still required.
- Demo delivery fee is a sample value only.
- Sample restaurants and dishes are fictional. They are not real merchant partners or offers.
- No delivery ETA or customer-facing service boundary is promised.

## Local setup

1. Install Node.js 20 or later.
2. Copy the environment example file to .env.
3. Keep DEMO_MODE set to true for a local preview.
4. Run npm install.
5. Run npm run dev and open http://localhost:3000.

For database-backed development:

1. Create a PostgreSQL database and set DATABASE_URL in .env.
2. Set DEMO_MODE to false.
3. Run npm run db:generate.
4. Run npm run db:migrate.
5. Run npm run db:seed.
6. Start the app with npm run dev.

Seeded restaurants are deliberately unapproved. Do not approve a sample record as a real business.

## Before public launch

Implement and test authentication, role-based permissions, restaurant-scoped access, delivery assignment ownership, secure order state transitions, payment integration, refund handling, rate limiting, audit logs, privacy controls, monitoring, backups, legal/compliance review and end-to-end tests. Configure a real hosting environment and production database. Complete real-world restaurant and delivery partner onboarding.

## Locked product decisions

- Chennai, Tamil Nadu.
- Anna Nagar as initial locality; exact streets/service boundary pending field validation.
- Restaurants and prepared food only.
- One restaurant per order.
- Mobile-first web experience before native apps.
- Human-assisted dispatch for the first pilot.
\n\nSee docs/SECURITY_AND_DEPLOYMENT.md for backend controls, first database setup and production launch gates.\n