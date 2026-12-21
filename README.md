# Hyperlocal Delivery Platform

A hyperlocal commerce and delivery platform designed to connect customers with nearby independent businesses and delivery partners.

The goal is to build a useful local-commerce experience—not simply copy an existing food-delivery or quick-commerce app. The first version will focus on a small, testable area and a reliable ordering journey.

## Product vision

Help people discover and order from trusted nearby businesses through one simple platform, while giving local merchants and delivery partners practical tools to manage orders.

## Initial MVP

- Customer experience: discover nearby stores, browse products, manage a cart, place orders and follow order status.
- Merchant dashboard: manage store details, catalogue, availability and incoming orders.
- Delivery partner experience: view assigned deliveries and update delivery progress.
- Backend: authentication, catalogue, pricing, order management and role-based access.
- Operations: basic admin visibility, service-area configuration and order support.

The first release should start with a limited service area and a small number of participating merchants. Pharmacy and other regulated categories should only be introduced after the applicable legal, licensing and operational requirements are reviewed.

## Planned technology

| Area | Initial choice |
|---|---|
| Customer app | React Native with Expo |
| Merchant/admin dashboard | Next.js |
| Backend API | Node.js with TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Maps and location | Provider to be selected |
| Payments | Payment provider to be selected for India |
| Version control | GitHub |

These are proposed defaults and can be changed as the product is validated.

## Repository structure

- `customer-app/` — customer mobile application
- `merchant-dashboard/` — merchant and operations web dashboard
- `delivery-partner/` — delivery partner application
- `backend/` — API and business logic
- `database/` — schema, migrations and seed data
- `docs/` — product decisions, requirements and architecture

## Development principles

1. Build a small end-to-end MVP before adding more categories or advanced features.
2. Keep customer, merchant and delivery workflows clear and reliable.
3. Protect personal data and never commit passwords, API keys or payment secrets.
4. Validate pricing, availability and order state on the server.
5. Test with real local merchants and customers before expanding the service area.

## Current status

**Stage:** Project setup and product planning.

No production services or payment integrations have been configured yet.

## Getting started

The application code will be added in stages. See [Product overview](docs/PRODUCT_OVERVIEW.md) for the initial scope and [Roadmap](docs/ROADMAP.md) for the build sequence.

## Security

Never commit `.env` files, credentials, private keys, customer data or production database exports. Use environment variables and local example files such as `.env.example`.
