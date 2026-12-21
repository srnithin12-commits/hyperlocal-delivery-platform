# Product overview

## First market and category

**City:** Chennai, Tamil Nadu, India.  
**Initial pilot locality:** Anna Nagar.  
**Initial category:** Restaurants and prepared food only.

The first launch will cover a compact pocket of Anna Nagar selected through restaurant density, delivery feasibility and access to likely repeat customers. We will not assume the whole of Anna Nagar is serviceable. The exact boundary will be confirmed after on-ground validation.

## Problem to solve

Customers want a convenient way to discover and order from trusted nearby restaurants. Independent neighbourhood restaurants may need a simple digital channel to display menus, receive orders and coordinate delivery.

## Product direction

Build a restaurant-first local discovery and food delivery platform. The first version is exclusively for restaurant meals—not groceries, general retail, pharmacies or every local shop. The aim is to make nearby independent restaurants easier to discover and order from.

## Primary user groups

### Customers
- Enter or confirm an Anna Nagar delivery address.
- See only restaurants that serve that address and are currently accepting orders.
- Browse menus, item descriptions, prices and availability.
- Select supported options such as size, spice level or add-ons where configured.
- Add items from one restaurant to the cart.
- Review item total, taxes/charges and delivery fee before checkout.
- Place an order and follow its status.
- Contact support about an order.

### Restaurants
- Create and maintain a restaurant profile.
- Set opening hours and temporary availability.
- Add menu categories, dishes, descriptions, prices and photos.
- Mark dishes available or unavailable.
- Configure supported add-ons or variants.
- Accept or reject incoming orders.
- Update preparation status and mark orders ready for pickup.
- View basic order history.

### Delivery partners
- View assigned restaurant deliveries.
- See restaurant pickup and customer drop-off details needed for the assignment.
- Update accepted, picked-up and delivered statuses.
- Report a delivery issue.

### Operations administrator
- Verify and onboard restaurants.
- Configure the Anna Nagar pilot service area and operating hours.
- Monitor orders and help assign delivery partners.
- Resolve cancellations, delays, failed deliveries and customer support issues.
- Manage basic platform configuration and maintain an audit trail.

## MVP scope

### Must have
- Phone-number-based account access with secure authentication.
- Customer address capture and serviceability check.
- Restaurant listing for the Anna Nagar pilot zone.
- Restaurant profile, opening hours and menu catalogue.
- Dish price and availability.
- Basic dish variants/add-ons only where needed by pilot restaurants.
- Single-restaurant cart and checkout.
- Server-side validation of menu prices, availability, fees and serviceability.
- Order placement and clear order status stages.
- Restaurant order acceptance/rejection and preparation updates.
- Manual or admin-assisted delivery assignment.
- Delivery partner pickup and delivery updates.
- Basic admin order monitoring and customer support contact.
- Basic notifications for important order changes.

### Defer until after pilot
- Groceries, convenience retail, pharmacies and other non-restaurant categories.
- Multiple cities and large delivery zones.
- Ten-minute or guaranteed ultra-fast delivery.
- Multi-restaurant carts.
- Table reservations, dine-in booking and restaurant POS integrations.
- Subscriptions, loyalty points and complex promotions.
- AI recommendations and dynamic pricing.
- Automated fleet optimisation and advanced rider tracking.
- Dedicated native apps, unless pilot feedback justifies them.

## Restaurant-specific operating considerations

- Restaurant opening hours and live order acceptance must control whether a restaurant is shown as orderable.
- Show clear menu prices and any applicable charges before payment.
- Capture preparation estimates from the restaurant; combine them with realistic delivery estimates.
- Support unavailable dishes and a clear customer-approved substitution or cancellation process.
- Record restaurant acceptance and preparation timestamps.
- Provide clear cancellation, refund and failed-delivery handling.
- Encourage appropriate food packaging and safe handover practices; operational and legal requirements must be reviewed before launch.

## Chennai and India-specific considerations

- Display all prices and fees in Indian rupees (INR).
- Plan for UPI and other India-supported payment methods, subject to payment-provider onboarding and testing; cash on delivery, if offered, needs clear reconciliation controls.
- Make customer and delivery interfaces easy to use on lower-cost Android phones and variable mobile connections.
- Keep the interface English-first initially; validate demand for Tamil language support with pilot users and restaurant staff.
- Make delivery promises based on real operating capacity, traffic, restaurant preparation time and distance.
- Collect only the personal and location information needed to fulfil and support an order.

## Pilot assumptions to validate

- One compact Anna Nagar restaurant cluster, with an initial operating radius around 2–3 km as a hypothesis—not a guaranteed service boundary.
- Approximately 10–15 participating restaurants for a controlled first trial.
- One restaurant per order.
- A small delivery roster with a human-supported dispatch process.
- Clear restaurant operating hours, order cut-off rules and customer support ownership.

These are starting assumptions for planning, not final commitments.

## Locked MVP decision\n\n**Cart rule: one restaurant per order.** A customer can add dishes only from the same restaurant to a single cart. To order from another restaurant, they must place a separate order. This keeps checkout, restaurant acceptance, preparation, dispatch, refunds and support manageable during the first pilot. Multi-restaurant carts can be reconsidered only after the pilot demonstrates reliable operations.\n\n## Key product decisions still open

- Which exact streets or pocket of Anna Nagar have the strongest restaurant cluster and practical delivery routes?
- Which restaurant types and cuisines are most interested and likely to generate repeat orders?
- Will delivery be fulfilled by platform partners, restaurants, or a hybrid model?
- What delivery windows and service radius are operationally realistic?
- What restaurant commission, customer delivery fee and minimum order value are sustainable?
- What is the process for unavailable dishes, substitutions, cancellations, refunds, failed delivery and complaints?
- Which payment provider and mapping provider meet the business, cost and compliance requirements?

## Success measures

Track the pilot weekly:
- Orders successfully delivered.
- Restaurant acceptance rate.
- Order cancellation and refund rate.
- Time from order placement to restaurant acceptance.
- Preparation time and total delivery time.
- Repeat customer rate.
- Active restaurants and orders per restaurant.
- Delivery cost per completed order.
- Customer and restaurant feedback.

Do not expand the service area or category until order fulfilment and unit economics are understood.
