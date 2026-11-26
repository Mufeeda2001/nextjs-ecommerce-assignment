import { GetStaticProps } from "next";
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

        {products.length === 0 ? (
          <h4 className="text-center">
            No products available.
          </h4>
        ) : (
          <div className="row g-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  try {
    const res = await fetch(
      "https://dummyjson.com/products?limit=30"
    );

    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = await res.json();

    const products: Product[] = data.products.map(
      (item: any) => ({
        id: item.id,
        title: item.title,
        price: item.price,
        image: item.thumbnail,
      })
    );

    return {
      props: {
        products,
      },

      // Refresh product data every 1 hour
      revalidate: 3600,
    };
  } catch (error) {
    console.error("Products API error:", error);

    return {
      props: {
        products: [],
      },

      // Try again after 1 minute if API fails
      revalidate: 60,
    };
  }
};