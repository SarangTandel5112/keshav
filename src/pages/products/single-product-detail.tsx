import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

// Images
import defaultBg from "../../assets/image/Keshav_chemical_main.jpeg"; 

// Icons
import { FaIndustry } from "react-icons/fa";

// Data
import { getCategoryBySlug, getProductBySlug } from "../../data/products-data";

// Components
import NavbarKeshav from "../../components/navbar/navbar-keshav";
import FooterKeshav from "../../components/footer/footer-keshav";
import ScrollToTop from "../../components/scroll-to-top";
import SeoHead from "../../components/SeoHead";

import Aos from "aos";

export default function SingleProductDetail() {
    const { categorySlug, productSlug } = useParams<{
        categorySlug: string;
        productSlug: string;
    }>();

    const category = getCategoryBySlug(categorySlug || "");
    const product = getProductBySlug(productSlug || "");

    useEffect(() => {
        Aos.init();
        window.scrollTo(0, 0);
    }, []);

    if (!category || !product) {
        return (
            <>
                <NavbarKeshav />
                <div className="s-py-100 text-center">
                    <h2 className="text-3xl font-semibold">Product Not Found</h2>
                    <Link to="/products" className="btn btn-solid mt-6">
                        <span>View All Products</span>
                    </Link>
                </div>
                <FooterKeshav />
            </>
        );
    }

    const productDesc = (product.description ?? '').slice(0, 155) + (product.description && product.description.length > 155 ? '...' : '');
    const specificationRows = product.specifications
        ? [
              { label: "Color", value: product.specifications.color },
              { label: "Packing", value: product.specifications.packing },
              { label: "Shelf Life", value: product.specifications.shelfLife },
              { label: "Mixing Ratio", value: product.specifications.mixingRatio },
              { label: "Coverage", value: product.specifications.coverage },
              { label: "Application", value: product.specifications.application },
              { label: "Advantages", value: product.specifications.advantages },
              { label: "Qualities", value: product.specifications.qualities },
              { label: "Ingredients", value: product.specifications.ingredients },
              { label: "Packing Type", value: product.specifications.packingType },
              { label: "Standard", value: product.specifications.standard },
              { label: "MOQ", value: product.specifications.moq },
              { label: "Size", value: product.specifications.size },
              { label: "Origin", value: product.specifications.origin },
          ].filter((row): row is { label: string; value: string } => Boolean(row.value))
        : [];
    const specificationSnapshot = [
        {
            title: "Product Line",
            value: category.name,
            description: "Category alignment for this export-ready item.",
        },
        {
            title: "Supply Mode",
            value: "B2B Export Ready",
            description: "Prepared for buyer discussions, sourcing review, and commercial enquiries.",
        },
        {
            title: "Specification Depth",
            value: `${String(specificationRows.length).padStart(2, "0")} Documented Fields`,
            description: "Structured technical details available below for evaluation.",
        },
    ] as const;

    return (
        <>
            <SeoHead
                title={product.name}
                description={productDesc || `${product.name} – Export-grade from Keshav Chemical. ${category.tagline}.`}
                path={`/products/${categorySlug}/${productSlug}`}
            />
            {/* Navbar */}
            <NavbarKeshav />

            <main className="keshav-products-page keshav-products-single-page">

            {/* ============================================ */}
            {/* BREADCRUMB SECTION */}
            {/* ============================================ */}
            <div
                className="keshav-page-hero keshav-products-hero bg-overlay"
                style={{ backgroundImage: `url(${product.image || category?.bannerImage || category?.image || defaultBg})` }}
            >
                <div className="keshav-page-hero__content keshav-products-hero__content">
                    {/* SEO: Changed h2 to h1 — product name is the primary heading for this page */}
                    <h1 className="text-white text-8 md:text-[40px] font-normal leading-none text-center">
                        {product.name}
                    </h1>
                    <p className="text-white text-lg md:text-xl mt-3">
                        {category.tagline}
                    </p>
                    <ul className="flex items-center justify-center gap-[10px] text-base md:text-lg leading-none font-normal text-white mt-4 flex-wrap">
                        <li>
                            <Link to="/">Home</Link>
                        </li>
                        <li>/</li>
                        <li>
                            <Link to="/products">Products</Link>
                        </li>
                        <li>/</li>
                        <li>
                            <Link to={`/products/${categorySlug}`}>
                                {category.name}
                            </Link>
                        </li>
                        <li>/</li>
                        <li className="text-primary">{product.name}</li>
                    </ul>
                </div>
            </div>

            {/* ============================================ */}
            {/* PRODUCT OVERVIEW SECTION */}
            {/* ============================================ */}
            <div className="keshav-page-section keshav-products-overview dark:bg-dark-secondary">
                <div
                    className="container-fluid"
                    data-aos="fade-up"
                    data-aos-delay="100"
                >
                    <div className="keshav-split-panel keshav-products-overview__panel max-w-[1720px] mx-auto flex flex-col-reverse lg:grid lg:grid-cols-2">
                        {/* Image Column */}
                        <div className="keshav-split-panel__media keshav-products-overview__media relative">
                            <div>
                                <img
                                    className="object-cover w-full h-full"
                                    src={product.image || category?.image || defaultBg}
                                    alt={product.name}
                                    loading="lazy"
                                />
                            </div>
                        </div>

                        {/* Content Column */}
                        <div className="keshav-split-panel__content keshav-products-overview__content keshav-logo-watermark-surface flex items-center py-8 sm:py-12 px-5 sm:px-12 md:px-8 lg:pr-12 lg:pl-16 2xl:pl-[160px]">
                            <div className="lg:max-w-[600px]">
                                <p className="keshav-products-section-label">{category.name}</p>
                                <div className="keshav-icon-panel keshav-products-section-icon">
                                    <FaIndustry className="size-16 text-white" />
                                </div>
                                <h3 className="keshav-products-overview__title font-medium mt-4 md:mt-6">
                                    {product.name}
                                </h3>
                                <p className="keshav-products-overview__copy mt-4 text-base sm:text-lg">
                                    {product.description || `Premium quality ${product.name.toLowerCase()} from ${category.name}. Manufactured to meet high industry standards and buyer specifications.`}
                                </p>
                                <div className="mt-6 md:mt-8">
                                    <Link
                                        to="/contact"
                                        className="keshav-products-inline-button inline-block bg-primary text-white px-6 py-3 text-base font-medium rounded-[5px] hover:bg-opacity-90 duration-300"
                                    >
                                        Request Product Catalog
                                    </Link>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {specificationRows.length > 0 && (
                <div className="keshav-products-section keshav-products-section--specs s-py-100 dark:bg-dark-secondary">
                    <div className="container-fluid">
                        <div
                            className="max-w-[1720px] mx-auto keshav-products-spec-shell keshav-logo-watermark-surface"
                            data-aos="fade-up"
                            data-aos-delay="100"
                        >
                            <div className="keshav-products-spec-top grid gap-6 xl:grid-cols-[minmax(0,1.04fr)_minmax(22rem,0.96fr)] xl:items-stretch">
                                <div className="keshav-products-spec-intro-panel">
                                    <div className="keshav-icon-panel keshav-products-spec-intro-panel__icon">
                                        <FaIndustry className="text-2xl" />
                                    </div>
                                    <p className="keshav-products-spec-intro-panel__eyebrow">
                                        Technical Details
                                    </p>
                                    <h3 className="font-medium leading-none text-2xl md:text-3xl">
                                        Product Specifications
                                    </h3>
                                    <p className="keshav-products-spec-intro-panel__copy">
                                        Buyer-aligned product attributes prepared for export evaluation,
                                        documentation review, and sourcing discussions across international trade programs.
                                    </p>
                                </div>

                                <div className="keshav-products-spec-summary">
                                    <div className="keshav-products-spec-summary__header">
                                        <p className="keshav-products-spec-summary__eyebrow">
                                            Spec Snapshot
                                        </p>
                                        <span className="keshav-products-spec-summary__badge">
                                            {String(specificationRows.length).padStart(2, "0")} Fields
                                        </span>
                                    </div>
                                    <div className="keshav-products-spec-summary__list">
                                        {specificationSnapshot.map((item, index) => (
                                            <div
                                                key={item.title}
                                                className="keshav-products-spec-summary__item"
                                            >
                                                <span className="keshav-step-index">
                                                    {String(index + 1).padStart(2, "0")}
                                                </span>
                                                <div>
                                                    <h4>{item.title}</h4>
                                                    <strong>{item.value}</strong>
                                                    <p>{item.description}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div
                                className="keshav-products-spec-grid keshav-products-spec-grid--full"
                                data-aos="fade-up"
                                data-aos-delay="300"
                            >
                                {specificationRows.map((row, index) => (
                                    <div key={row.label} className="keshav-products-spec-card">
                                        <div className="keshav-products-spec-card__header">
                                            <span className="keshav-products-spec-index" aria-hidden="true">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <h4 className="keshav-products-spec-card__title">{row.label}</h4>
                                        </div>
                                        <p className="keshav-products-spec-card__value">{row.value}</p>
                                        <div className="keshav-products-spec-card__footer" aria-hidden="true">
                                            <span className="keshav-products-spec-card__footer-line" />
                                            <span className="keshav-products-spec-card__footer-dot" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* ============================================ */}
            {/* RELATED PRODUCTS FROM SAME CATEGORY */}
            {/* ============================================ */}
            {category.products.length > 1 && (
                <div className="keshav-products-section keshav-products-section--related s-py-100 dark:bg-dark-secondary">
                    <div className="container-fluid">
                        <div
                            className="keshav-section-intro keshav-products-section-intro mb-8 md:mb-12"
                            data-aos="fade-up"
                            data-aos-delay="100"
                        >
                            <h3 className="font-medium leading-none text-2xl md:text-3xl">
                                Related Products
                            </h3>
                            <p className="mt-3">
                                Other products from {category.name}
                            </p>
                        </div>

                        <div
                            className="max-w-[1720px] mx-auto keshav-products-grid-shell"
                            data-aos="fade-up"
                            data-aos-delay="300"
                        >
                            <div className="keshav-card-grid keshav-products-grid grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
                                {category.products
                                    .filter((p) => p.slug !== productSlug)
                                    .map((relatedProduct, index) => {
                                        const relatedProductSummary =
                                            relatedProduct.description ??
                                            `Export-ready ${relatedProduct.name.toLowerCase()} supplied with structured documentation and buyer-aligned specifications.`;

                                        return (
                                        <div
                                            key={relatedProduct.id}
                                            className="keshav-product-card keshav-products-card keshav-products-card--compact group overflow-hidden"
                                        >
                                            {/* Product Image */}
                                            {relatedProduct.image && (
                                                <div className="keshav-products-card__media aspect-square overflow-hidden">
                                                    <img
                                                        src={relatedProduct.image}
                                                        alt={relatedProduct.name}
                                                        loading="lazy"
                                                        className="w-full h-full object-cover group-hover:scale-110 duration-500"
                                                    />
                                                </div>
                                            )}
                                            <div className="keshav-products-card__content keshav-products-card__content--compact p-4">
                                                <div className="keshav-products-card__meta">
                                                    <span className="keshav-products-card__eyebrow">Export Ready</span>
                                                    <span className="keshav-products-card__index" aria-hidden="true">
                                                        {String(index + 1).padStart(2, "0")}
                                                    </span>
                                                </div>
                                                <h5 className="keshav-products-card__title font-semibold text-base md:text-lg group-hover:text-primary duration-300">
                                                    {relatedProduct.name}
                                                </h5>
                                                <p className="keshav-products-card__copy keshav-products-card__copy--compact text-sm md:text-base">
                                                    {relatedProductSummary.length > 145
                                                        ? `${relatedProductSummary.slice(0, 145)}...`
                                                        : relatedProductSummary}
                                                </p>
                                                <div className="keshav-products-card__footer keshav-products-card__footer--stacked">
                                                    <span className="keshav-products-card__footer-line" aria-hidden="true" />
                                                    <Link
                                                        to={`/products/${categorySlug}/${relatedProduct.slug}`}
                                                        className="keshav-products-card__button inline-block w-full bg-primary text-white px-4 py-2 text-sm font-medium text-center"
                                                    >
                                                        View Product
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                        );
                                    })}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* ============================================ */}
            {/* BUSINESS ENQUIRY CTA */}
            {/* ============================================ */}
            <div className="keshav-products-section s-pb-100 pt-12">
                <div className="container-fluid">
                    <div
                        className="keshav-cta-panel keshav-products-cta-panel max-w-3xl mx-auto text-center p-8 md:p-12 rounded-[10px]"
                        data-aos="fade-up"
                        data-aos-delay="100"
                    >
                        <h3 className="text-2xl md:text-3xl font-semibold">
                            Interested in {product.name}?
                        </h3>
                        <p className="text-base md:text-lg mt-4">
                            Contact our export team to discuss specifications,
                            pricing, MOQ requirements, and delivery timelines for
                            international supply.
                        </p>
                        <Link
                            to="/contact"
                            className="keshav-products-cta-panel__button keshav-products-cta-panel__button--light inline-block mt-6 bg-white text-primary px-8 py-4 text-base md:text-lg font-semibold rounded-[5px] hover:bg-opacity-90 duration-300"
                        >
                            Request Business Enquiry
                        </Link>
                    </div>
                </div>
            </div>

            </main>

            {/* Footer */}
            <FooterKeshav />

            {/* Scroll to Top */}
            <ScrollToTop />
        </>
    );
}
