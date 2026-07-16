import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Contact() {
  return (
    <>
      <Header />

      <div className="contact-bg">
        <div className="container">
          <h1 className="contact-heading">
            Smart Shopee
          </h1>

          <div className="row g-4 justify-content-center">

            <div className="col-lg-5">
              <div className="contact-card">

                <h3 className="contact-title">
                  Address:
                </h3>

                <h6>Smart Shopee Pvt. Ltd.</h6>

                <br />

                <p>
                  Visit our Smart Shopee store located in the heart of
                  Kochi. We are committed to providing quality products,
                  excellent customer service, and a seamless shopping
                  experience for all our customers.
                </p>

                <br />

                <h5 className="contact-title">
                  Phone:
                </h5>

                <h6>
                  +91 98765 43210, +91 85941 36475
                </h6>

                <br />

                <h5 className="contact-title">
                  Email:
                </h5>

                <h6>support@smartshopee.com</h6>

              </div>
            </div>

            <div className="col-lg-6">
              <div className="contact-card">

                <h2 className="text-center contact-title mb-4">
                  Contact Us
                </h2>

                <form>
                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Enter Name"
                  />

                  <input
                    type="email"
                    className="form-control mb-3"
                    placeholder="Enter Email"
                  />

                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Enter Phone Number"
                  />

                  <textarea
                    rows={5}
                    className="form-control mb-3"
                    placeholder="Enter Message"
                  ></textarea>

                  <button
                    className="btn contact-btn w-100"
                    type="submit"
                  >
                    Submit
                  </button>
                </form>

              </div>
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}