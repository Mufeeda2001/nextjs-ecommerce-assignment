import ProductCard from "../components/ProductCard";

type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
};

async function getProducts(): Promise<Product[]> {
  const res = await fetch("https://dummyjson.com/products", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await res.json();
  return data.products;
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="container my-5">
      <h1
        className="text-center fw-bold mb-5"
        style={{ color: "#d63384" }}
      >
        Our Products
      </h1>

      <div className="row g-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}