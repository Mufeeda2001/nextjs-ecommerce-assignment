
import Image from "next/image";
import Link from "next/link";
import { products } from "../data/products";

export default function FashionSale() {
  return (
    <div className="container my-5">
      <h1 className="text-center fw-bold mb-5">
        Fashion Sale
      </h1>

      <div className="row">
        {products.map((product) => (
          <div className="col-md-3 mb-4" key={product.id}>
            <div className="card h-100 p-3">
              <Image
                src={product.image}
                alt={product.title}
                width={250}
                height={250}
                style={{
                  objectFit: "contain",
                  width: "100%",
                  height: "200px",
                }}
              />

              <div className="card-body">
                <h5>{product.title}</h5>

                <p>{product.description}</p>

                <h5 className="text-danger">
                  ${product.price}
                </h5>

                <Link
                  href={`/fashion-sale/${product.id}`}
                  className="btn btn-warning"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}