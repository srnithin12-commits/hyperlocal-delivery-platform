# Secure backend and deployment guide

## Backend work now present

- Customer-only public registration; staff roles cannot be self-selected.
- Password hashes using bcrypt.
- Random, HTTP-only, SameSite=Lax session cookies with seven-day expiry; only SHA-256 session-token hashes are stored in PostgreSQL.
- Logout invalidates the server-side session.
- Role checks for customer, restaurant, delivery and admin APIs.
- Restaurant staff can access only restaurants linked through RestaurantMember.
- Delivery partners can access and update only assignments linked to their user account.
- Admin-only restaurant onboarding/approval, staff provisioning and delivery assignment endpoints.
- Order creation requires a signed-in customer; prices are recalculated from the database, and all items must belong to the selected restaurant and be available.
- Random private order-tracking codes are returned once; only their hashes are stored. The code is sent in an Authorization header, not a URL.
- PostgreSQL-backed rate-limit buckets for registration, login and order creation.
- Same-origin checks on browser mutations and baseline browser security headers.

## Environment configuration

Create a production PostgreSQL database (Neon is the current suggested provider) and set these environment variables in the host:

- DATABASE_URL: production PostgreSQL connection string.
- DEMO_MODE: false.

Never put database credentials or admin passwords in GitHub, source files, or chat messages.

## First database setup

Use a trusted local development machine with Node.js 20+:

1. Clone the private repository.
2. Run npm install.
3. Create a local .env file with DATABASE_URL and DEMO_MODE=false.
4. Run npm run db:validate.
5. For the initial empty database only, run npm run db:push.
6. Run npm run db:generate.
7. Provision the first administrator using ADMIN_NAME, ADMIN_EMAIL, ADMIN_PHONE and a strong ADMIN_PASSWORD (minimum 16 characters) in the local environment, then run npm run admin:create.
8. Remove ADMIN_PASSWORD from the environment immediately after provisioning.
9. Sign in as the administrator and onboard real restaurants and staff through the admin APIs.

The repository currently uses Prisma db push for the first schema setup and does not yet contain a reviewed migration history. Before ongoing production schema changes, generate and commit Prisma migrations in a development database, then use prisma migrate deploy for releases. Do not repeatedly run db push against a live database.

The seed script creates fictional, unapproved sample restaurants. Never approve them as real businesses.

## Deploying the web app

Vercel is the suggested application host. Connect the GitHub repository to a Vercel project, set the production environment variables above, and deploy the main branch. The current build command runs Prisma Client generation and Next.js build.

A production database and Vercel project must be provisioned and connected before the app has a public URL. Hosting and database accounts are not created by committing source code.

## Remaining launch gates

This backend is a stronger MVP foundation, not a complete production security audit. Do not invite the public or accept paid orders until these are addressed and tested:

- Verify customer email and/or phone ownership (OTP/email provider integration).
- Add password reset and account recovery.
- Add MFA for administrator accounts and audit logging for sensitive admin actions.
- Review rate-limit behavior behind the selected host/proxy and add abuse monitoring.
- Add automated API integration tests and end-to-end tests for every role and cross-tenant access denial.
- Create and review Prisma migration history; configure backups and restore testing.
- Configure payment provider, webhook signature validation, refunds and reconciliation before collecting money.
- Configure maps/address validation, serviceability, delivery pricing and operational support.
- Complete privacy policy, terms, merchant agreements, tax/accounting and applicable food-delivery compliance review.
- Verify all real restaurant licences, bank details, menus and delivery partner identity before activation.

## API outline

- POST /api/auth/register — customer registration only.
- POST /api/auth/login — sign-in.
- POST /api/auth/logout — invalidate current session.
- GET /api/auth/me — current user.
- GET /api/restaurants — approved and open Anna Nagar restaurants.
- POST /api/orders — customer-only order creation.
- GET /api/orders/:orderNumber — status lookup with private bearer tracking code.
- GET /api/customer/orders — authenticated customer's order history.
- GET/PATCH /api/restaurant/orders — restaurant-scoped order management.
- GET/POST/PATCH /api/restaurant/menu — restaurant-scoped menu management.
- POST /api/admin/restaurants — create unapproved restaurant.
- PATCH /api/admin/restaurants/:id — approve/open/close restaurant.
- POST /api/admin/users — provision restaurant or delivery staff.
- POST /api/admin/deliveries — assign a ready order to a delivery partner.
- GET/PATCH /api/delivery — delivery partner's own assignments and status updates.
