
import { GetServerSideProps } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useCart } from "../../context/CartContext";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  category: string;
  rating: number;
  stock: number;
}

type Props = {
  product: Product | null;
};

export default function ProductDetails({ product }: Props) {
  const { addToCart } = useCart();

  if (!product) {
    return (
      <>
        <Header />
        <div className="container text-center my-5">
          <h2>Product not found</h2>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <div className="container my-5">
        <div className="row align-items-center shadow p-4 rounded">

          <div className="col-md-6 text-center">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="img-fluid"
              style={{
                maxHeight: "400px",
                objectFit: "contain",
              }}
            />
          </div>

          <div className="col-md-6">
            <h1 className="fw-bold">
              {product.title}
            </h1>

            <p className="text-muted">
              {product.category}
            </p>

            <p>{product.description}</p>

            <h2 style={{ color: "#d63384" }}>
              ${product.price}
            </h2>

            <p>⭐ Rating: {product.rating}</p>

            <p>Available Stock: {product.stock}</p>

            <button
              className="btn btn-warning btn-lg"
              onClick={() =>
                addToCart({
                  id: product.id,
                  title: product.title,
                  price: product.price,
                  image: product.thumbnail,
                })
              }
            >
              🛒 Add To Cart
            </button>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}

export const getServerSideProps: GetServerSideProps =
  async (context) => {
    try {
      const id = context.params?.id;

      if (typeof id !== "string" || !/^\d+$/.test(id)) {
        return { notFound: true };
      }

      const res = await fetch(
        `https://dummyjson.com/products/${id}`
      );

      if (!res.ok) {
        return { notFound: true };
      }

      const product = await res.json();

      return {
        props: {
          product,
        },
      };
    } catch (error) {
      console.error("Product details error:", error);

      return {
        props: {
          product: null,
        },
      };
    }
  };
