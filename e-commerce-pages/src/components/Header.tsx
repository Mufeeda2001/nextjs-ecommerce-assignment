
import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { cartItems } = useCart();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark"
      style={{ background: "linear-gradient(90deg, #3fa9f5, #d63384)" }}>
      <div className="container">
        <Link href="/" className="navbar-brand fw-bold">
          Smart Shopee
        </Link>

        <div className="navbar-nav ms-auto">
          <Link href="/" className="nav-link text-white">Home</Link>
          <Link href="/products" className="nav-link text-white">Products</Link>
          <Link href="/about" className="nav-link text-white">About</Link>
          <Link href="/contact" className="nav-link text-white">Contact</Link>
          <Link href="/cart" className="nav-link text-white">
            Cart ({cartItems.length})
          </Link>
        </div>
      </div>
    </nav>
  );
}
