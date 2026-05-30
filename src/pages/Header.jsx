import React from "react";
import { CartIcon } from "../pages/CartIcon";
import ProfileDropdown from "./ProfileDropdown";
import "../styles/Header.css";

function Header({ cartCount, username }) {
  return (
    <header className="header">

      <div className="header-content">
        <h1 className="logo">
          <span className="shop-text">Shop</span>
          <span className="Zen-text">Zen</span>
        </h1>
        <div className="header-actions">
          <CartIcon count={cartCount} />

          <ProfileDropdown username={username} />
        </div>
      </div>
    </header>
  );
}

export default Header;
