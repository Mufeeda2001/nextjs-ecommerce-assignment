import Image from "next/image";
import { notFound } from "next/navigation";

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
};

async function getProduct(id: string): Promise<Product> {
  const res = await fetch(
    `https://fakestoreapi.com/products/${id}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    notFound();
  }

  return res.json();
}

export default async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product = await getProduct(id);


  return (
    <div className="container py-5">
      <div className="row align-items-center">
        <div className="col-md-5 text-center">
          <Image
            src={product.image}
            alt={product.title}
            width={300}
            height={300}
            className="img-fluid"
            style={{ objectFit: "contain" }}
          />
        </div>

        <div className="col-md-7">
          <h2 className="fw-bold">{product.title}</h2>

          <h3 className="text-danger mt-3">
            ${product.price}
          </h3>

          <p className="mt-4">{product.description}</p>

        </div>
      </div>
    </div>
  );
}