import { useEffect } from "react";
import { Link } from "react-router-dom";

// Images
import productsBg from "../../assets/image/Keshav_chemical_main.jpeg"; 

// Data
import { productsData } from "../../data/products-data";

// Components
import NavbarKeshav from "../../components/navbar/navbar-keshav";
import FooterKeshav from "../../components/footer/footer-keshav";
import ScrollToTop from "../../components/scroll-to-top";

import Aos from "aos";

export default function ProductsMain() {

    useEffect(()=>{
        Aos.init()
        window.scrollTo(0,0)
    },[])

  return (
    <>
        {/* Navbar */}
        <NavbarKeshav/>

        <main className="keshav-products-page">

        {/* ============================================ */}
        {/* BREADCRUMB SECTION */}
        {/* ============================================ */}
        <div className="keshav-page-hero keshav-products-hero bg-overlay" style={{backgroundImage:`url(${productsBg})`}}>
            <div className="keshav-page-hero__content keshav-products-hero__content">
                <h1 className="text-white text-8 md:text-[40px] font-normal leading-none text-center">Products</h1>
                <ul className="flex items-center justify-center gap-[10px] text-base md:text-lg leading-none font-normal text-white mt-3 md:mt-4 flex-wrap">
                    <li><Link to="/">Home</Link></li>
                    <li>/</li>
                    <li className="text-primary">Products</li>
                </ul>
            </div>
        </div>

        {/* ============================================ */}
        {/* PRODUCT CATEGORIES GRID */}
        {/* ============================================ */}
        <div className="keshav-products-section s-py-100">
            <div className="container-fluid">
                {/* Section Header */}
                <div className="keshav-section-intro keshav-products-section-intro mb-8 md:mb-12" data-aos="fade-up" data-aos-delay="100">
                    <h2 className="font-medium leading-none text-2xl md:text-3xl lg:text-4xl">
                        Export-Grade Construction Chemicals & Adhesives for Global Markets
                    </h2>
                    <p className="mt-4 text-base md:text-lg">
                        Export-focused manufacturing partner supplying high-performance construction chemicals, tile adhesives, and grouts to international B2B buyers and projects, with compliance-ready documentation and logistics support.
                    </p>
                </div>

                {/* Product Categories Grid */}
                <div className="max-w-[1720px] mx-auto keshav-products-grid-shell" data-aos="fade-up" data-aos-delay="300">
                    <div className="keshav-card-grid keshav-products-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {productsData.map((category) => {
                            return(
                                <Link
                                    to={`/products/${category.slug}`}
                                    className="keshav-product-card keshav-products-card keshav-products-card--catalog group relative overflow-hidden duration-300"
                                    key={category.id}
                                >
                                    {/* Image Container */}
                                    <div className="keshav-products-card__media relative overflow-hidden h-64 sm:h-72 lg:h-80">
                                        <img
                                            className="w-full h-full object-cover transform duration-500 group-hover:scale-110 block"
                                            src={category.image}
                                            alt={category.name}
                                        />
                                    </div>

                                    {/* Content */}
                                    <div className="keshav-products-card__content p-6 sm:p-8">
                                        <h3 className="keshav-products-card__title text-xl md:text-2xl font-semibold leading-tight group-hover:text-primary duration-300">
                                            {category.name}
                                        </h3>
                                        <p className="keshav-products-card__tagline text-sm md:text-base text-title/70 dark:text-white/70 mt-2">
                                            {category.tagline}
                                        </p>
                                        <p className="keshav-products-card__copy text-sm md:text-base mt-3 line-clamp-3">
                                            {category.description}
                                        </p>

                                        {/* View Details Link */}
                                        <div className="keshav-products-card__link mt-5 flex items-center gap-2 text-primary font-medium">
                                            <span className="text-underline-primary">Explore Export Range →</span>
                                        </div>
                                    </div>
                                </Link>
                            )
                        })}
                    </div>
                </div>

                {/* Bottom CTA Section */}
                <div className="max-w-3xl mx-auto mt-12 md:mt-16 text-center" data-aos="fade-up" data-aos-delay="500">
                    <div className="keshav-cta-panel keshav-products-cta-panel">
                        <h4 className="text-xl md:text-2xl font-semibold">
                            Need Custom Product Specifications?
                        </h4>
                        <p className="mt-3 text-base md:text-lg">
                            We support custom product development and bulk supply for international buyers. Contact our export team to discuss your requirements.
                        </p>
                        <Link
                            to="/contact"
                            className="keshav-products-cta-panel__button inline-block mt-6 bg-primary text-white px-8 py-4 text-base md:text-lg font-medium rounded-[5px] hover:bg-opacity-90 duration-300"
                        >
                            Request Business Enquiry
                        </Link>
                    </div>
                </div>
            </div>
        </div>

        </main>

        {/* Footer */}
        <FooterKeshav/>

        {/* Scroll to Top */}
        <ScrollToTop/>
    </>
  )
}
