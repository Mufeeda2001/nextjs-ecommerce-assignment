import { GetServerSideProps } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProductCard from "../../components/ProductCard";
import { Product } from "../../types/product";

type Props = {
  products: Product[];
};

export default function ProductsPage({ products }: Props) {
  return (
    <>
      <Header />

      <div className="container my-5">
        <h1
          className="text-center fw-bold mb-5"
          style={{ color: "#d63384" }}
        >
          Our Products
        </h1>

        <div className="row g-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  const res = await fetch("https://fakestoreapi.com/products");

  if (!res.ok) {
    return {
      props: {
        products: [],
      },
    };
  }

  const products: Product[] = await res.json();

  return {
    props: {
      products,
    },
  };
};