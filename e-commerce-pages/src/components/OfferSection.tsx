"use client";

const offers = [
  {
    title: "Flash Sale",
    description: "Up to 50% off on selected products.",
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
    description: "Luxury collection at special prices.",
  },
];

export default function OfferSection() {
  return (
    <section className="offers-section">
      <h1>Today's Special Offers</h1>

      <div className="offers-wrapper">
        <div className="offers-container">
          {offers.map((offer, index) => (
            <div className="offer-card" key={index}>
              <h2>{offer.title}</h2>

              <p>{offer.description}</p>

              <button>Shop Now</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}