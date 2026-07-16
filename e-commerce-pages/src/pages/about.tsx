import Header from "../components/Header";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <>
      <Header />

      <div className="about-bg">
        <div className="container">
          <div className="about-card">
            <h1 className="text-center about-title mb-4">
              About Us
            </h1>

            <h4 className="text-center about-subtitle mb-4">
              Welcome to Smart Shopee
              <br />
              your trusted online shopping destination for quality
              products at affordable prices.
            </h4>

            <p className="text-center about-text">
              We focus on customer satisfaction by offering quality
              products, competitive pricing, fast delivery, and
              reliable support. Whether you're looking for electronics,
              fashion, accessories, or daily essentials, Smart Shopee
              is here to meet your needs. Thank you for choosing Smart
              Shopee. We look forward to serving you and making your
              shopping experience smarter and better every day.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}