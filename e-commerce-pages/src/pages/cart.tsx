import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cartItems, removeFromCart } = useCart();

  return (
    <>
      <Header />

      <div className="cart-bg">
        <div className="container py-5">
          <h1 className="cart-title">Shopping Cart</h1>

          {cartItems.length === 0 ? (
            <div className="text-center mt-5">
              <h2>Your cart is empty</h2>
            </div>
          ) : (
            <>
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="card shadow p-3 mb-3"
                >
                  <div className="row align-items-center">
                    <div className="col-md-2 text-center">
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={80}
                        height={80}
                      />
                    </div>

                    <div className="col-md-6">
                      <h5>{item.title}</h5>
                    </div>

                    <div className="col-md-2">
                      <h5>${item.price}</h5>
                    </div>

                    <div className="col-md-2">
                      <button
                        className="btn btn-danger"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}