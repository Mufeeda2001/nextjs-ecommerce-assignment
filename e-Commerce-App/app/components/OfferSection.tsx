"use client";

import Link from "next/link";

const offers = [
  {
    title: "Beauty Deals",
    description: "Exclusive beauty and skincare offers.",
  },
  {
    title: "Fashion Sale",
    description: "Trending styles with huge discounts.",
  },
  {
    title: "Buy 1 Get 1 Free",
    description: "Special offer on selected products.",
  },
  {
    title: "Home Essentials",
    description: "Up to 40% off on home products.",
  },
  {
    title: "Electronics",
    description: "Latest gadgets at best prices.",
  },
  {
    title: "Jewellery",
    description: "Luxury collections with amazing offers.",
  },
];

export default function OfferSection() {
  return (
    <section className="container my-5">

      <h1 className="text-center fw-bold text-pink mb-5">
        Today's Special Offers
      </h1>

      <div className="offer-scroll">

        {offers.map((offer, index) => (
  <div className="offer-card" key={index}>
    <h2>{offer.title}</h2>

    <p>{offer.description}</p>

    <Link
      href={
        offer.title === "Fashion Sale"
          ? "/fashion-sale"
          : "/products"
      }
      className="btn btn-warning"
    >
      Shop Now
    </Link>
  </div>
))}

      </div>

    </section>
  );
}