"use client";

import { StorePreview } from "./bits";
import { menuFor } from "./data";
import { useDp } from "./dp-context";
import { aed } from "./logic";

/** The other side of the marketplace: the restaurant's store as a customer sees it. */
export default function CustomerView() {
  const dp = useDp();
  const { interest, estimate, menu, cart } = dp;
  const cuisine = interest.cuisine || estimate.cuisine;
  const area = interest.area || estimate.area;
  const items = menu ?? menuFor(cuisine);
  const count = Object.values(cart).reduce((sum, n) => sum + n, 0);
  const total = items.reduce((sum, item) => sum + (cart[item.id] ?? 0) * item.price, 0);

  return (
    <div className="dp-customer">
      <div className="dp-intro dp-intro-tight">
        <p className="dp-kicker">Customer view</p>
        <h1 className="dp-h1 dp-h1-sm">Your store, as customers see it</h1>
        <p className="dp-lede">
          {menu
            ? "This uses the menu draft from signup step 2. Change a price there and it changes here."
            : "No menu draft yet, so this shows a sample menu for your cuisine."}
        </p>
        <div className="dp-actions">
          {!menu && (
            <button type="button" className="dp-btn dp-btn-quiet dp-btn-sm" onClick={() => dp.goToStep(2)}>
              Make your menu draft
            </button>
          )}
          {menu && (
            <button type="button" className="dp-btn dp-btn-quiet dp-btn-sm" onClick={() => dp.goToStep(2)}>
              Edit the menu draft
            </button>
          )}
          <button type="button" className="dp-btn dp-btn-quiet dp-btn-sm" onClick={() => dp.setTab("payouts")}>
            Back to partner home
          </button>
        </div>
      </div>

      <div className="dp-phone">
        <div className="dp-phone-screen">
          <StorePreview
            name={dp.storeName}
            area={area}
            cuisine={cuisine}
            items={items}
            cart={cart}
            onAdd={dp.addToCart}
            onRemove={dp.removeFromCart}
          />
          {count > 0 && (
            <button
              type="button"
              className="dp-basket"
              onClick={() => dp.notify("Checkout isn't part of this concept. The basket shows the customer side works with your menu.")}
            >
              <span>
                View basket · {count} {count === 1 ? "item" : "items"}
              </span>
              <strong>{aed(total)}</strong>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
