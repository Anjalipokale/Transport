
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
function Home() {
    return (
        <>
        <Navbar />
            {/* Hero Section */}
            <section className="section-hero mb-60 mb-lg-100 mb-xxl-120">
                <div className="swiper heroSwiper">
                    <div className="swiper-wrapper">
                        <div className="swiper-slide swiper-slide-active">
                            <div className="hero-9 hero-components-style-3 position-relative">
                                <div className="hero-wrapper parallax position-relative text-bg-dark" data-bs-theme="dark">
                                    <div className="container">
                                        <div className="row gx-40 gx-xxl-0 gy-5 gy-lg-0 justify-content-center">
                                            <div className="col-lg-12">
                                                <div className="hero-inner d-flex flex-column gap-30 text-center text-sm-start position-relative z-1">
                                                    <h2 className="mb-0 hero-heading-text">Global Leaders in Air Cargo Solutions.</h2>
                                                    <p className="mb-10 mb-lg-30 lead hero-text">Ontruely Shipping And Logistics Private Limited delivers seamless global air cargo solutions, ensuring timely and secure shipments worldwide.</p>
                                                    <div className="hero-bottom-components d-flex flex-column flex-sm-row align-items-center gap-4">
                                                        <div className="mb-3 mb-sm-0">
                                                            <a href="/about" className="btn btn-primary d-inline-flex align-items-center gap-3 text-uppercase">
                                                                <span>Read more</span>
                                                                <span className="arrow-icon-2">
                                                                    <svg width="11" height="12"><use xlinkHref="#arrow-icon-2"></use></svg>
                                                                </span>
                                                            </a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="swiper-slide">
                            <div className="hero-10 hero-components-style-3 position-relative">
                                <div className="hero-wrapper parallax position-relative text-bg-dark" data-bs-theme="dark">
                                    <div className="container">
                                        <div className="row gx-40 gx-xxl-0 gy-5 gy-lg-0 justify-content-between">
                                            <div className="col-lg-12">
                                                <div className="hero-inner d-flex flex-column gap-30 text-center text-sm-start position-relative z-1">
                                                    <h2 className="mb-0 hero-heading-text">We're dedicated to providing exceptional air cargo services.</h2>
                                                    <p className="mb-10 mb-lg-30 lead hero-text">Experience unmatched air cargo solutions with ONTRUELY SHIPPING AND LOGISTICS, delivering reliability, speed, and global reach every time.</p>
                                                    <div className="hero-bottom-components d-flex flex-column flex-sm-row align-items-center gap-4">
                                                        <div className="mb-3 mb-sm-0">
                                                            <a href="/about" className="btn btn-primary d-inline-flex align-items-center gap-3 text-uppercase">
                                                                <span>Read More</span>
                                                                <span className="arrow-icon-2">
                                                                    <svg width="11" height="12"><use xlinkHref="#arrow-icon-2"></use></svg>
                                                                </span>
                                                            </a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="swiper-slide">
                            <div className="hero-11 hero-components-style-3 position-relative">
                                <div className="hero-wrapper parallax position-relative text-bg-dark" data-bs-theme="dark">
                                    <div className="container">
                                        <div className="row gx-40 gx-xxl-0 gy-5 gy-lg-0 justify-content-between">
                                            <div className="col-lg-12">
                                                <div className="hero-inner d-flex flex-column gap-30 text-center text-sm-start position-relative z-1">
                                                    <h2 className="mb-0 hero-heading-text">Reliable Road Transport & Logistics Solutions</h2>
                                                    <p className="mb-10 mb-lg-30 lead hero-text">ONTRUELY SHIPPING AND LOGISTICS offers comprehensive road transport services, ensuring efficient, reliable deliveries across regions and borders.</p>
                                                    <div className="hero-bottom-components d-flex flex-column flex-sm-row align-items-center gap-4">
                                                        <div className="mb-3 mb-sm-0">
                                                            <a href="/about" className="btn btn-primary d-inline-flex align-items-center gap-3 text-uppercase">
                                                                <span>Read More</span>
                                                                <span className="arrow-icon-2">
                                                                    <svg width="11" height="12"><use xlinkHref="#arrow-icon-2"></use></svg>
                                                                </span>
                                                            </a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="swiper-pagination"></div>
                </div>
            </section>

            {/* About Section */}
            <section className="section-about about-2 pb-60 pb-lg-100 pb-xxl-120">
                <div className="container">
                    <div className="row align-items-center gx-40 gy-5 gy-lg-0">
                        <div className="col-lg-6 wow fadeInUp" data-wow-duration="1.7s">
                            <div className="mb-30 mb-xxl-40">
                                <h6 className="mb-3 text-primary">About Us</h6>
                                <h3 className="mb-20">Global Experts in<span className="text-primary"> Logistics</span> and <span className="text-primary">Transportation</span> Solutions</h3>
                                <div className="pe-xxl-120">
                                    <p className="mb-4">Ontruely Shipping And Logistics provides comprehensive logistics and transport solutions, specializing in air cargo and road services. We ensure timely, secure, and cost-effective deliveries across the globe.</p>
                                    <p className="mb-0 fw-medium body-color-style-2 custom-border-left pe-xxl-30">
                                        Ontruely Shipping And Logistics ensures timely, secure deliveries with expert solutions in air cargo and road transport.
                                    </p>
                                </div>
                            </div>

                            <div className="d-flex flex-wrap gap-4 align-items-md-center">
                                <div>
                                    <a href="/contact" className="btn btn-primary">Contact Us</a>
                                </div>
                                <div className="contact-about d-flex gap-10 gap-lg-3 align-items-center">
                                    <span className="contact-icon">
                                        <svg width="24" height="24"><use xlinkHref="#phone-icon"></use></svg>
                                    </span>
                                    <p className="mb-0 fs-5 fw-bold">
                                        <a href="tel:+917208988349" className="text-decoration-none link-hover-animation-1">+91 7208988349</a>
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="about-image-wrapper about-image-3 border-10">
                                <img src="/public/images/about-image-4.jpg" className="img-fluid wow fadeInUp" alt="about-image-4" data-wow-duration="1.7s" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Service Section */}
            <section className="section-service service-3 pb-60 pb-lg-100 pb-xxl-120 hover-element">
                <div className="bg-custom-light py-60 py-lg-100 py-xxl-60">
                    <div className="container">
                        <div className="row justify-content-between align-items-lg-end gx-0 gy-30 mb-40">
                            <div className="col-lg-6 col-xl-4">
                                <h6 className="subtitle mb-10 text-primary">Our Service</h6>
                                <h3 className="mb-0">Complete Logistics Solutions</h3>
                            </div>
                            <div className="col-lg-5 col-xl-5">
                                <p className="mb-0 text-lg-end"></p>
                            </div>
                        </div>

                      <div className="row g-30 wow fadeInUp">

    {/* Road Transport */}
    <div className="col-md-6 col-lg-4">
        <div className="service-3-wrapper hover-item shadow">
            <span className="freight-icon">
                <i className="fa-solid fa-truck-fast"></i>
            </span>
            <h5 className="mb-0 service-3-title">
                <a href="/services" className="text-decoration-none link-hover-animation-1">Road Transport</a>
            </h5>
            <p className="mb-0 service-3-text">Ontruely Shipping And Logistics offers efficient road transport services, ensuring reliable and timely deliveries across all regions and borders.</p>
        </div>
    </div>

    {/* Air Freight */}
    <div className="col-md-6 col-lg-4">
        <div className="service-3-wrapper hover-item shadow active">
            <span className="freight-icon">
                <i className="fa-solid fa-plane"></i>
            </span>
            <h5 className="mb-0 service-3-title">
                <a href="/services" className="text-decoration-none link-hover-animation-1">Air Freight Services</a>
            </h5>
            <p className="mb-0 service-3-text">Ontruely Shipping And Logistics provides top-notch air freight services, ensuring fast, secure, and reliable global cargo deliveries.</p>
        </div>
    </div>

    {/* Sea Freight */}
    <div className="col-md-6 col-lg-4">
        <div className="service-3-wrapper hover-item shadow">
            <span className="freight-icon">
                <i className="fa-solid fa-ship"></i>
            </span>
            <h5 className="mb-0 service-3-title">
                <a href="/services" className="text-decoration-none link-hover-animation-1">Sea Freight Services</a>
            </h5>
            <p className="mb-0 service-3-text">Ontruely Shipping And Logistics delivers efficient sea freight services, offering reliable and cost-effective global shipping solutions for all your cargo needs.</p>
        </div>
    </div>

    {/* Shipping Services */}
    <div className="col-md-6 col-lg-4">
        <div className="service-3-wrapper hover-item shadow">
            <span className="freight-icon">
                <i className="fa-solid fa-boxes-stacked"></i>
            </span>
            <h5 className="mb-0 service-3-title">
                <a href="/services" className="text-decoration-none link-hover-animation-1">Shipping Services</a>
            </h5>
            <p className="mb-0 service-3-text">Ontruely Shipping And Logistics offers versatile shipping services, ensuring prompt and secure delivery solutions for all types of cargo worldwide.</p>
        </div>
    </div>

    {/* Courier Services */}
    <div className="col-md-6 col-lg-4">
        <div className="service-3-wrapper hover-item shadow">
            <span className="freight-icon">
                <i className="fa-solid fa-truck"></i>
            </span>
            <h5 className="mb-0 service-3-title">
                <a href="/services" className="text-decoration-none link-hover-animation-1">Courier Services</a>
            </h5>
            <p className="mb-0 service-3-text">Ontruely Shipping And Logistics offers reliable courier services, ensuring swift, secure, and efficient deliveries for packages and documents worldwide.</p>
        </div>
    </div>

    {/* Warehousing */}
    <div className="col-md-6 col-lg-4">
        <div className="service-3-wrapper hover-item shadow">
            <span className="freight-icon">
                <i className="fa-solid fa-warehouse"></i>
            </span>
            <h5 className="mb-0 service-3-title">
                <a href="/services" className="text-decoration-none link-hover-animation-1">Warehousing Services</a>
            </h5>
            <p className="mb-0 service-3-text">Ontruely Shipping And Logistics provides efficient warehousing services, offering secure storage and streamlined inventory management for seamless supply chain operations.</p>
        </div>
    </div>

</div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-cta cta-2">
                <div className="cta-wrapper text-bg-dark py-60 py-lg-100 py-xxl-120" data-bs-theme="dark">
                    <div className="container">
                        <div className="row align-items-center justify-content-lg-between gy-40">
                            <div className="col-lg-7">
                                <h3 className="mb-0 cta-heading">Delivering <span className="text-primary">Excellence</span> Your Premier Transport Agency</h3>
                            </div>
                            <div className="col-lg-3">
                                <div className="d-flex justify-content-lg-end">
                                    <a href="/contact" className="btn btn-primary">Contact with us</a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="cta-image cta-image-tra">
                        <img src="/public/images/cta-image-tra.png" className="img-fluid" alt="cta-image-tra" />
                    </div>
                    <div className="cta-image cta-image-tra-2">
                        <img src="/public/images/cta-image-tra-2.png" className="img-fluid" alt="cta-image-tra-2" />
                    </div>
                </div>
            </section>

         <Footer />
        </>
    );
}

export default Home;
