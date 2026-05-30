import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/CartIcon.css";
import UserCartPage from "../pages/UserCartPage";

export function CartIcon({ count }) {
  const navigate = useNavigate();

  const handleCartClick = () => {
    navigate("/UserCartPage");
  };

  return (
    <div className="cart-icon" onClick={handleCartClick}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="cart-icon-svg"
        fill="currentColor"
      >
        <path d="M7 4H3v2h2l3.6 7.59-1.35 2.44C6.52 17.37 7.48 19 9 19h12v-2H9l1.1-2h7.45c.75 0 1.41-.41 1.75-1.03L23 6H7.42L6.48 4.57 7 4zm2 16a2 2 0 100 4 2 2 0 000-4zm10 0a2 2 0 100 4 2 2 0 000-4z" />
      </svg>

      <span className="cart-badge">{count}</span>
    </div>
  );
}
