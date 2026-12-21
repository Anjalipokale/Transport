
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Contact form submitted!");
    };

    return (
        <>
            <Navbar />

            {/* Banner Section */}
            <section
                className="section-banner banner-style-1 position-relative parallax"
                data-bs-theme="dark"
            >
                <div className="container">
                    <div className="banner-wrapper d-flex flex-column gap-10 gap-md-3 gap-lg-30">
                        <h3 className="banner-heading mb-0">Contact Us</h3>

                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb mb-0">
                                <li className="breadcrumb-item">
                                    <a
                                        href="/"
                                        className="text-decoration-none link-hover-animation-1"
                                    >
                                        Home
                                    </a>
                                </li>

                                <li
                                    className="breadcrumb-item active"
                                    aria-current="page"
                                >
                                    Contact Us
                                </li>
                            </ol>
                        </nav>
                    </div>
                </div>
            </section>
            {/* Banner Section End */}


            {/* Contact Section */}
            <section className="section-contact pt-5 pt-lg-80 pt-xxl-100 pb-60 pb-lg-100 pb-xxl-120">
                <div className="container">
                    <div className="row align-items-center justify-content-between gx-30 gy-60 gy-lg-0">

                        {/* Contact Details */}
                        <div className="col-lg-4 col-xxl-3">
                            <ul className="contact-details-lists list-unstyled mb-0 d-flex flex-column">

                                {/* Office Address */}
                                <li
                                    className="d-flex gap-20 align-items-center wow fadeIn"
                                    data-wow-delay="150ms"
                                    data-wow-duration="1.3s"
                                >
                                    <span className="contact-icon location-icon">
                                        <i className="fa-solid fa-location-dot"></i>
                                    </span>

                                    <span className="d-flex flex-column gap-2">
                                        <span className="contact-title fs-5 fw-semibold">
                                            Office Address
                                        </span>

                                        <span>
                                            <a
                                                href="https://www.google.com/maps/search/?api=1&query=Unit+No+715+Bhd+Time+Square+Building+Shivai+Plaza+JB+Nagar+Marol+Andheri+East+Mumbai+400059"
                                                target="_blank"
                                                rel="noreferrer"
                                                className="text-decoration-none link-hover-animation-2"
                                            >
                                                Unit No 715, Bhd Time Square Building,
                                                Shivai Plaza Premises Chs Ltd 79A
                                                JB Nagar Marol Industrial Marol
                                                Andheri East Mumbai 400059
                                            </a>
                                        </span>
                                    </span>
                                </li>


                                {/* Email */}
                                <li
                                    className="d-flex gap-20 align-items-center wow fadeIn"
                                    data-wow-delay="300ms"
                                    data-wow-duration="1.3s"
                                >
                                    <span className="contact-icon mail-icon">
                                        <i className="fa-solid fa-envelope"></i>
                                    </span>

                                    <span className="d-flex flex-column gap-2">
                                        <span className="contact-title fs-5 fw-semibold">
                                            Send Message
                                        </span>

                                        <span>
                                            <a
                                                href="mailto:ontruelyshippingandlogisticspv@gmail.com"
                                                className="text-decoration-none link-hover-animation-2"
                                            >
                                                ontruelyshippingandlogisticspv@gmail.com
                                            </a>
                                        </span>
                                    </span>
                                </li>


                                {/* Phone */}
                                <li
                                    className="d-flex gap-20 align-items-center wow fadeIn"
                                    data-wow-delay="450ms"
                                    data-wow-duration="1.3s"
                                >
                                    <span className="contact-icon phone-icon">
                                        <i className="fa-solid fa-phone"></i>
                                    </span>

                                    <span className="d-flex flex-column gap-2">
                                        <span className="contact-title fs-5 fw-semibold">
                                            Contact Number
                                        </span>

                                        <span>
                                            <a
                                                href="tel:+917208988349"
                                                className="text-decoration-none link-hover-animation-2"
                                            >
                                                +91 7208988349
                                            </a>
                                        </span>
                                    </span>
                                </li>

                            </ul>
                        </div>
                        {/* Contact Details End */}


                        {/* Contact Form */}
                        <div className="col-lg-7 col-xxl-8">
                            <div
                                className="submit-form-wrapper bg-custom-light wow fadeIn"
                                data-wow-duration="1.7s"
                            >
                                <h3 className="mb-40 text-lg-center">
                                    Get In Touch
                                </h3>

                                <form
                                    id="contactForm"
                                    className="submit-form row g-30"
                                    onSubmit={handleSubmit}
                                >
                                    <div className="col-md-6">
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="InputName1"
                                            name="InputName"
                                            placeholder="Your Name"
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <input
                                            type="email"
                                            className="form-control"
                                            id="InputEmail1"
                                            name="InputEmail"
                                            placeholder="Your Email"
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <input
                                            type="tel"
                                            className="form-control"
                                            id="InputNumber1"
                                            name="InputNumber"
                                            placeholder="Phone Number"
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="InputCity1"
                                            name="InputCity"
                                            placeholder="City"
                                        />
                                    </div>

                                    <div className="col-12">
                                        <textarea
                                            className="form-control"
                                            id="InputMessage1"
                                            name="InputMessage"
                                            placeholder="Your Message"
                                            rows="3"
                                        ></textarea>
                                    </div>

                                    <div className="col-12">
                                        <button
                                            type="submit"
                                            className="btn btn-primary w-100"
                                        >
                                            Submit Now
                                        </button>
                                    </div>

                                    <div className="response py-1"></div>
                                </form>
                            </div>
                        </div>
                        {/* Contact Form End */}

                    </div>
                </div>
            </section>
            {/* Contact Section End */}

            <Footer />
        </>
    );
}

export default Contact;
