# Hyperlocal Restaurant Delivery Platform

A hyperlocal restaurant discovery and food delivery platform connecting customers with independent restaurants and delivery partners.

**First pilot city: Chennai, Tamil Nadu, India.**  
**Initial pilot locality: Anna Nagar, Chennai.**  
**Initial business category: Restaurants only.**

We will begin with a compact pocket of Anna Nagar—not the entire locality or Chennai city-wide. The exact service boundary will be set after checking restaurant interest, customer demand and practical delivery routes.

## Product vision

Help people discover and order food from trusted nearby restaurants through a simple platform, while giving independent restaurants and delivery partners practical tools to manage orders. The product should create value for neighbourhood restaurants rather than simply imitate a large food-delivery app.

## Chennai restaurant MVP

- Customer experience: enter a delivery address, discover serviceable restaurants, browse menus, customise dishes where supported, place an order and follow its status.
- Restaurant dashboard: manage restaurant details, menu items, prices, availability, opening hours and incoming orders.
- Delivery partner experience: view assigned food deliveries and update pickup and delivery progress.
- Operations: a simple admin view to onboard restaurants, configure the pilot service area and resolve order issues.
- Localisation: India-focused phone-number sign-in, INR pricing, payment methods subject to provider onboarding, and English-first interface with Tamil support considered for the pilot.

## MVP operating assumptions

- Start in a compact Anna Nagar restaurant cluster, initially testing around a 2–3 km operating radius; refine the boundary after route and restaurant checks.
- A small group of approximately 10–15 onboarded restaurants for the first controlled trial.
- One restaurant per customer order in the initial release.
- Use realistic restaurant preparation and delivery estimates; do not promise 10-minute delivery.
- Begin with simple, human-supported dispatch before building complex automated fleet allocation.
- Focus on prepared food from restaurants. Do not include groceries, general retail, medicine or other non-restaurant categories in this MVP.

These are planning targets, not existing commitments.

## Recommended build approach

For the first usable version, favour mobile-friendly web apps (PWA-ready) over building three separate native apps immediately. This reduces cost and complexity while we validate the business.

| Area | Initial choice |
|---|---|
| Customer experience | Next.js, TypeScript, mobile-first web |
| Restaurant/admin dashboard | Next.js, TypeScript |
| Delivery partner workflow | Mobile-first web experience |
| Backend API | Node.js, TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Maps and geocoding | Provider to be selected |
| Payments | India-supported payment provider, subject to onboarding |
| Version control | GitHub |

We can move to dedicated Android/iOS apps after the pilot demonstrates repeat demand.

## Repository structure

- `customer-app/` — customer-facing mobile-first web experience
- `merchant-dashboard/` — restaurant and operations dashboard
- `delivery-partner/` — delivery partner mobile-first workflow
- `backend/` — API and business logic
- `database/` — schema, migrations and seed data
- `docs/` — product decisions, requirements and architecture

## Development principles

1. Build and test one complete restaurant order journey before adding advanced features.
2. Keep the first service area small and operationally manageable.
3. Validate menu prices, availability, delivery fees and order state on the server.
4. Protect personal data and never commit passwords, API keys or payment secrets.
5. Test with real Anna Nagar restaurants and customers before expanding the service area.
6. Do not claim delivery times or availability that operations cannot reliably meet.

## Current status

**Stage:** Project setup and Anna Nagar restaurant pilot planning.

The repository contains planning documents only. Application code, production infrastructure and payment integrations have not yet been configured.

## Getting started

See [Product overview](docs/PRODUCT_OVERVIEW.md), [Roadmap](docs/ROADMAP.md) and the [Chennai pilot plan](docs/CHENNAI_PILOT_PLAN.md).

## Security

Never commit `.env` files, credentials, private keys, customer data or production database exports. Use environment variables and example files such as `.env.example`.
