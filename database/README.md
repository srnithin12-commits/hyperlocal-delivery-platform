# Database

The initial PostgreSQL schema is in prisma/schema.prisma. It models restaurants, menu items, orders, order lines, order status events and delivery assignments. A development seed script is in prisma/seed.ts.

Seed records are created as unapproved sample restaurants. Only approve real merchants after verification. See docs/IMPLEMENTATION_STATUS.md for setup and limitations.
