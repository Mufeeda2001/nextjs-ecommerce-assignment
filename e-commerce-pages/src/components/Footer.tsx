export default function Footer() {
  return (
    <footer
      className="text-white pt-5 pb-3 mt-5"
      style={{
        background: "#343a40",
      }}
    >
      <div className="container text-center">

        <h2 className="fw-bold mb-3">
          Smart Shopee
        </h2>

        <p className="mb-4 fs-6">
          Your trusted online shopping destination for quality products,
          amazing deals, and a seamless shopping experience.
        </p>

        <div className="row justify-content-center mb-4">

          <div className="col-md-4 mb-3">
            <h5 className="text-info">📍 Address</h5>
            <p className="mb-0">
              Smart Shopee Pvt. Ltd.
            </p>
            <p>
              Kerala, India
            </p>
          </div>

          <div className="col-md-4 mb-3">
            <h5 className="text-info">📞 Contact</h5>
            <p className="mb-1">
              +91 98765 43210
            </p>
            <p>
              +91 85941 36475
            </p>
          </div>

          <div className="col-md-4 mb-3">
            <h5 className="text-info">✉ Email</h5>
            <p className="mb-1">
              support@smartshopee.com
            </p>
            <p>
              www.smartshopee.com
            </p>
          </div>

        </div>

        <div className="mb-4">

          <a href="/" className="text-white text-decoration-none mx-2">
            Home
          </a>

          |

          <a href="/products" className="text-white text-decoration-none mx-2">
            Products
          </a>

          |

          <a href="/about" className="text-white text-decoration-none mx-2">
            About Us
          </a>

          |

          <a href="/contact" className="text-white text-decoration-none mx-2">
            Contact Us
          </a>

        </div>

        <hr className="border-secondary" />

        <p className="mb-0">
          © 2026 <strong>Smart Shopee</strong>. All Rights Reserved.
        </p>

        

      </div>
    </footer>
  );
}