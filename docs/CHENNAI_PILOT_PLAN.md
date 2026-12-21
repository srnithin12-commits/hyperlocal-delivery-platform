# Chennai pilot plan

## Objective

Validate a restaurant discovery and food delivery service in Chennai before investing in a city-wide rollout. The first release should prove that customers can discover nearby restaurants, place a food order and receive it reliably—and that restaurants and delivery partners can operate the workflow without excessive manual effort.

## 1. Launch geography

**Selected pilot locality: Anna Nagar, Chennai.** The initial launch should cover a compact pocket of Anna Nagar, not the entire neighbourhood or Chennai city-wide. The exact streets and service boundary still need on-ground validation.

Score candidate merchant clusters within Anna Nagar against:
- Number and variety of interested restaurants within a short radius.
- Concentration of likely repeat-use customers.
- Practical pickup and drop-off routes at the intended operating hours.
- Availability of delivery partners.
- Ease of founder/operator access for onboarding and resolving issues.
- Competition and customer alternatives.

Use roughly 2–3 km around the selected Anna Nagar merchant cluster as an initial radius hypothesis, then adjust based on real travel times and service capacity. This is not a customer-facing promise. The locality is selected; the exact launch pocket and boundary remain subject to merchant and route validation.

## 2. Category: restaurants only

The MVP will list restaurants serving prepared food only. Groceries, general retail, pharmacies and other non-restaurant categories are out of scope.

Prioritise restaurants that:
- Have a manageable menu and can keep prices and availability current.
- Can accept digital orders and confirm preparation times.
- Are willing to follow a clear packing and handover process.
- Have sufficient local demand and fit the pilot delivery radius.

 **LOCKED MVP DECISION:** Start with one restaurant per customer order. A cart cannot contain items from multiple restaurants; customers place separate orders for separate restaurants. Multi-restaurant carts, table reservations and dine-in bookings are deferred until after the pilot.

## 3. Initial pilot size

Planning targets for the first controlled pilot:
- 10–15 participating restaurants.
- One locality and a limited service boundary.
- A small, scheduled delivery roster.
- A closed group of test customers before public launch.
- Limited operating hours aligned with merchant and delivery availability.

These are targets to validate, not promises or current partnerships.

## 4. Customer journey

1. Customer opens the mobile-friendly website.
2. Customer enters and confirms a delivery address.
3. Platform checks whether the address is inside the pilot service zone.
4. Customer sees stores currently accepting orders.
5. Customer browses products and adds items to cart.
6. Server rechecks stock, price, fees and serviceability.
7. Customer selects an available payment method and places the order.
8. Merchant accepts or rejects the order and updates preparation status.
9. Operations assigns a delivery partner.
10. Delivery partner confirms pickup and delivery.
11. Customer sees the final status and can contact support if needed.

## 5. Restaurant workflow

- Operations verifies and onboards each merchant.
- Merchant maintains store hours, catalogue, prices and availability.
- New orders appear in a simple order queue.
- Merchant accepts or rejects within a defined response window.
- Merchant marks the order as preparing and ready for pickup.
- Merchant can report unavailable items and propose substitutions through a controlled process.

For the earliest pilot, operations may help merchants update catalogues and manage orders manually. The software should make this process visible and auditable rather than pretending it is fully automated.

## 6. Delivery model

Begin with admin-assisted dispatch rather than complex automatic rider matching. Delivery partners collect prepared food from restaurants and hand it to customers; record pickup and delivery timestamps and define a clear handover process.

Minimum delivery statuses:
- Assigned
- Accepted by delivery partner
- Picked up
- Delivered
- Delivery issue / failed

Record timestamps for each status. Do not expose a live map or promise an exact ETA until location accuracy, rider consent, battery/network behaviour and operational reliability are tested.

## 7. MVP feature boundary

### Build now
- Phone-based sign-in with secure authentication.
- Customer address and serviceability check.
- Store listing and product catalogue.
- Product availability and price.
- Cart and checkout.
- Order creation and status history.
- Merchant order acceptance and preparation updates.
- Admin-assisted delivery assignment.
- Delivery partner status updates.
- Basic notifications and support contact.
- Basic admin order monitoring.

### Do not build yet
- City-wide coverage.
- 10-minute delivery promises.\n- Grocery, retail and non-restaurant categories.\n- Multi-restaurant carts and table reservations.
- Complex promotions, subscriptions or loyalty.
- AI recommendations.
- Automated fleet optimisation.
- Multi-warehouse inventory.
- Dedicated native apps before validating the web MVP.
- Regulated product categories before compliance review.

## 8. Technology direction

Use a mobile-first web/PWA approach for the first pilot:
- Next.js + TypeScript for customer and restaurant/admin interfaces.
- A mobile-first delivery partner interface.
- Node.js + TypeScript backend.
- PostgreSQL database with Prisma.
- A mapping/geocoding provider selected after comparing coverage, pricing and terms.
- An India-supported payment provider selected after business onboarding and fee review.

This is a proposed implementation direction. No payment, map or production service is connected yet.

## 9. Chennai and India readiness

- Display prices and fees in INR.
- Validate UPI and other supported payment methods through a properly onboarded provider.
- If cash on delivery is offered, define cash collection, reconciliation and failed-delivery controls.
- Design for common Android devices and variable mobile connectivity.
- Start English-first; test whether Tamil interface support is needed for customers, merchants and delivery partners.
- Set realistic delivery windows using actual routes, traffic, merchant preparation and partner capacity.
- Collect only the personal and location data needed to fulfil orders and provide support.
- Review privacy, consumer, tax, payment, labour/partner and other applicable legal obligations before public launch.

## 10. Pilot scorecard

Review these metrics weekly:
- Completed orders.
- Successful delivery percentage.
- Merchant acceptance percentage.
- Cancellation, refund and failed-delivery rates.
- Median time from order to delivery.
- Repeat customer percentage.
- Active merchants and orders per merchant.
- Delivery cost per completed order.
- Gross contribution per order.
- Customer and merchant support feedback.

Set numeric launch/expansion thresholds after baseline testing; do not invent targets before actual costs and fulfilment data are known.

## 11. Immediate next steps

1. Identify the strongest merchant cluster and practical delivery boundary within Anna Nagar.
2. Interview at least 10 potential merchants and a small group of likely customers.
3. Choose the first category and fulfilment model.
4. Map the initial service boundary and practical delivery routes.
5. Convert the validated journeys into screens and database/API requirements.
6. Build the smallest end-to-end working order flow.
7. Test internally, then with a closed group before public launch.

## Current status

This is a planning document. Anna Nagar is the selected pilot locality. The MVP category is restaurants only. No restaurant partners, delivery partners, payment provider, exact service boundary or public launch date have been confirmed.
