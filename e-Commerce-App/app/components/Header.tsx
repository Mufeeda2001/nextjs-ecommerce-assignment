"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Header() {

  const { cartItems } = useCart();

  return (
    <header
      className="navbar navbar-expand-lg shadow"
      style={{
        background: "linear-gradient(90deg,#3fa9f5,#d63384)",
      }}
    >
      <div className="container">

        <Link
          href="/"
          className="navbar-brand fw-bold text-white fs-1"
        >
          Smart Shopee
        </Link>

        <button
          className="navbar-toggler bg-light"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarNav"
        >
          <ul className="navbar-nav ms-auto align-items-center">

            <li className="nav-item mx-2">
              <Link href="/" className="nav-link text-white fw-bold">
                Home
              </Link>
            </li>

            <li className="nav-item mx-2">
              <Link
                href="/products"
                className="nav-link text-white fw-bold"
              >
                Products
              </Link>
            </li>

            <li className="nav-item mx-2">
              <Link
                href="/about"
                className="nav-link text-white fw-bold"
              >
                About
              </Link>
            </li>

            <li className="nav-item mx-2">
              <Link
                href="/contact"
                className="nav-link text-white fw-bold"
              >
                Contact
              </Link>
            </li>

            <li className="nav-item ms-3">
              <Link
                href="/cart"
                className="nav-link text-white fw-bold"
              >
                🛒 ({cartItems.length})
              </Link>
            </li>

          </ul>
        </div>

      </div>
    </header>
  );
}