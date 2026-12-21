# Hyperlocal Delivery Platform

A hyperlocal commerce and delivery platform connecting customers with independent neighbourhood businesses and delivery partners.

**First pilot city: Chennai, Tamil Nadu, India.**

We will launch in one compact Chennai neighbourhood first—not across the entire city. The objective is to prove that local discovery, ordering and delivery work reliably before expanding.

## Product vision

Help people discover and order from trusted nearby businesses through one simple platform, while giving local merchants and delivery partners practical tools to manage orders. The product should create value for neighbourhood businesses rather than simply imitate a large delivery app.

## Chennai MVP

- Customer experience: enter a delivery address, discover serviceable nearby stores, browse products, place an order and follow its status.
- Merchant dashboard: manage store details, products, prices, availability and incoming orders.
- Delivery partner experience: view assigned deliveries and update pickup and delivery progress.
- Operations: a simple admin view to onboard merchants, configure the pilot service area and resolve order issues.
- Localisation: India-focused phone-number sign-in, INR pricing, UPI/card payment integration when approved, and English-first interface with Tamil support considered for the pilot.

The first pilot will use one neighbourhood selected after merchant and delivery validation. The exact locality is intentionally not fixed yet.

## MVP operating assumptions

- One compact service zone, initially around a 2–3 km operating radius, adjusted after route and merchant checks.
- A small group of approximately 10–15 onboarded merchants for the first controlled trial.
- Start with one manageable category or a tightly limited set of everyday-needs categories.
- Use realistic delivery windows; do not promise 10-minute delivery.
- Begin with a simple, human-supported dispatch process before building complex automated fleet allocation.
- Exclude regulated or high-risk categories until applicable licensing, safety and operational requirements have been reviewed.

These are planning targets, not existing commitments.

## Recommended build approach

For the first usable version, favour mobile-friendly web apps (PWA-ready) over building three separate native apps immediately. This reduces cost and complexity while we validate the business.

| Area | Initial choice |
|---|---|
| Customer experience | Next.js, TypeScript, mobile-first web |
| Merchant/admin dashboard | Next.js, TypeScript |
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
- `merchant-dashboard/` — merchant and operations web dashboard
- `delivery-partner/` — delivery partner mobile-first workflow
- `backend/` — API and business logic
- `database/` — schema, migrations and seed data
- `docs/` — product decisions, requirements and architecture

## Development principles

1. Build and test one complete order journey before adding advanced features.
2. Keep the first service area small and operationally manageable.
3. Keep prices, availability, delivery fees and order state validated by the server.
4. Protect personal data and never commit passwords, API keys or payment secrets.
5. Test with real Chennai merchants and customers before expanding the service area.
6. Do not claim delivery times or availability that operations cannot reliably meet.

## Current status

**Stage:** Project setup and Chennai pilot planning.

The repository contains planning documents only. Application code, production infrastructure and payment integrations have not yet been configured.

## Getting started

See [Product overview](docs/PRODUCT_OVERVIEW.md), [Roadmap](docs/ROADMAP.md) and the [Chennai pilot plan](docs/CHENNAI_PILOT_PLAN.md).

## Security

Never commit `.env` files, credentials, private keys, customer data or production database exports. Use environment variables and example files such as `.env.example`.
