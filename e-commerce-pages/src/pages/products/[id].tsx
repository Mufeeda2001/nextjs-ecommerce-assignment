import { GetServerSideProps } from "next";
import Image from "next/image";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { Product } from "../../types/product";

type Props = {
  product: Product;
};

export default function ProductDetails({ product }: Props) {
  return (
    <>
      <Header />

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

            <button className="btn btn-warning">
              Add To Cart
            </button>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async ({
  params,
}) => {
  const res = await fetch(
    `https://fakestoreapi.com/products/${params?.id}`
  );

  if (!res.ok) {
    return {
      notFound: true,
    };
  }

  const product = await res.json();

  return {
    props: {
      product,
    },
  };
};