import React, { useMemo, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";
import "./CartItem.css";

const parsePrice = (price) => {
  return parseInt(price.replace(/[^0-9.]/g, ""), 10) || 0;
};

const CartItem = ({ onContinueShopping }) => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const totalCartAmount = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + parsePrice(item.cost) * item.quantity,
        0,
      ),
    [cartItems],
  );

  const handleQuantityChange = useCallback(
    (item, delta) => {
      const newQuantity = item.quantity + delta;
      if (newQuantity <= 0) {
        dispatch(removeItem(item));
      } else {
        dispatch(updateQuantity({ ...item, quantity: newQuantity }));
      }
    },
    [dispatch],
  );

  const handleRemoveItem = useCallback(
    (item) => dispatch(removeItem(item)),
    [dispatch],
  );

  const handleCheckout = useCallback(() => {
    alert("Checkout functionality will be implemented in the future.");
  }, []);

  return (
    <div className="cart-container">
      <h2 className="cart-total">Total Cart Amount: ${totalCartAmount}</h2>

      {cartItems.length === 0 ? (
        <p className="cart-empty">Your cart is empty</p>
      ) : (
        cartItems.map((item) => {
          const itemTotal = parsePrice(item.cost) * item.quantity;
          return (
            <div className="cart-item" key={item.name}>
              <img
                className="cart-item-image"
                src={item.image}
                alt={item.name}
              />
              <div className="cart-item-details">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-cost">{item.cost}</div>
                <div className="cart-item-quantity">
                  <button
                    className="cart-item-button cart-item-button-dec"
                    onClick={() => handleQuantityChange(item, -1)}
                  >
                    -
                  </button>
                  <span className="cart-item-quantity-value">
                    {item.quantity}
                  </span>
                  <button
                    className="cart-item-button cart-item-button-inc"
                    onClick={() => handleQuantityChange(item, 1)}
                  >
                    +
                  </button>
                </div>
                <div className="cart-item-total">Total: ${itemTotal}</div>
                <button
                  className="cart-item-delete"
                  onClick={() => handleRemoveItem(item)}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })
      )}

      <div className="continue_shopping_btn">
        <button className="get-started-button" onClick={onContinueShopping}>
          Continue Shopping
        </button>
        <br />
        <button className="get-started-button1" onClick={handleCheckout}>
          Checkout
        </button>
      </div>
    </div>
  );
};

export default CartItem;
