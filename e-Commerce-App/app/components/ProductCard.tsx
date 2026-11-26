"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "../context/CartContext";

type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
};

export default function ProductCard({
  product,
}: {
  product: Product;
}) {
  const { addToCart } = useCart();

  return (
    <div className="col-lg-3 col-md-4 col-sm-6 mb-4">
      <div
        className="card h-100 shadow border-0"
        style={{
          background: "#fff3f8",
          borderRadius: "18px",
          border: "2px solid #8fd8ff",
        }}
      >
        <div className="text-center pt-4">
          <Image
            src={product.thumbnail}
            alt={product.title}
            width={150}
            height={150}
            style={{
              objectFit: "contain",
              height: "150px",
            }}
          />
        </div>

        <div className="card-body text-center d-flex flex-column">
          <h5
            style={{
              minHeight: "60px",
              fontSize: "18px",
            }}
          >
            {product.title}
          </h5>

          <h3
            className="mb-3"
            style={{
              color: "#d63384",
            }}
          >
            ${product.price}
          </h3>

          <div className="mt-auto">
            <Link
              href={`/products/${product.id}`}
              className="btn btn-info text-white w-100 mb-2"
            >
              View Details
            </Link>

            <button
              className="btn btn-warning w-100"
              onClick={() =>
                addToCart({
                  id: product.id,
                  title: product.title,
                  price: product.price,
                  image: product.thumbnail,
                })
              }
            >
              Add To Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}