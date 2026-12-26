import { useEffect } from "react";

import { Link } from "react-router-dom";

import {
    FaBox,
    FaCheckCircle,
    FaFileAlt,
    FaGlobeAmericas,
    FaShieldAlt,
    FaTruck,
} from "react-icons/fa";

import NavbarKeshav from "../../components/navbar/navbar-keshav";
import FooterKeshav from "../../components/footer/footer-keshav";
import ScrollToTop from "../../components/scroll-to-top";
import HeroSection from "../../components/sections/HeroSection";

import {
    businessContinuity,
    businessEnquiries,
    commercialScope,
    globalMarkets,
} from "../../data/keshav-data";
import { productsData } from "../../data/products-data";
import worldMapSvg from "../../assets/img/svg/world-map-compact.svg";

import Aos from "aos";

type BusinessContinuityItem = {
    id: number;
    title: string;
    description: string;
    icon: string;
};

type CommercialScopeItem = {
    id: number;
    title: string;
    description: string;
    icon: string;
};

type GlobalMarket = {
    id: number;
    region: string;
};

const globalMarketStats = [
    {
        id: 1,
        title: "05 Active Regions",
        description: "Comprehensive supply and distribution coverage",
        icon: <FaGlobeAmericas className="text-xl" />,
    },
    {
        id: 2,
        title: "Project-Ready Documentation",
        description: "Aligned for consistent project implementation",
        icon: <FaCheckCircle className="text-xl" />,
    },
    {
        id: 3,
        title: "Structured Dispatch Planning",
        description: "Designed for continuity, clarity, and scale",
        icon: <FaFileAlt className="text-xl" />,
    },
] as const;

export default function KeshavHomeV4() {
    useEffect(() => {
        Aos.init();
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <NavbarKeshav />
            <HeroSection />

            <section className="keshav-home-trust-strip">
                <div className="keshav-home-trust-strip__shell">
                    <div className="keshav-home-hero__metrics" data-aos="fade-up" data-aos-delay="100">
                    <div className="keshav-home-hero__metric">
                        <div className="keshav-home-hero__metric-icon">
                            <FaShieldAlt className="text-2xl" />
                        </div>
                        <div className="keshav-home-hero__metric-body">
                            <h5>Project-Ready</h5>
                            <p>Industry-standard formulations and supply readiness</p>
                        </div>
                    </div>

                    <div className="keshav-home-hero__metric">
                        <div className="keshav-home-hero__metric-icon">
                            <FaCheckCircle className="text-2xl" />
                        </div>
                        <div className="keshav-home-hero__metric-body">
                            <h5>Quality & Compliance</h5>
                            <p>Rigorous quality controls and product certification support</p>
                        </div>
                    </div>

                    <div className="keshav-home-hero__metric">
                        <div className="keshav-home-hero__metric-icon">
                            <FaGlobeAmericas className="text-2xl" />
                        </div>
                        <div className="keshav-home-hero__metric-body">
                            <h5>Distribution Network</h5>
                            <p>Reliable supply for long-term dealer & project relations</p>
                        </div>
                    </div>
                </div>
                </div>
            </section>

            <section className="keshav-home-section keshav-home-section--continuity s-py-100 bg-[#f6f5f2] dark:bg-dark-secondary">
                <div className="container-fluid">
                    <div className="max-w-[1720px] mx-auto keshav-home-section-shell">
                        <div
                            className="keshav-section-intro keshav-home-section-intro mb-10 md:mb-14"
                            data-aos="fade-up"
                            data-aos-offset="40"
                            data-aos-anchor-placement="top-bottom"
                        >
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl">Business Continuity</h2>
                            <p>
                                Structured product supply for long-term B2B partnerships,
                                with predictable schedules, technical support, and clear
                                commercial alignment.
                            </p>
                        </div>

                        <div
                            className="keshav-card-grid keshav-home-feature-grid grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                            data-aos="fade-up"
                            data-aos-delay="100"
                        >
                            {businessContinuity.map((item: BusinessContinuityItem, index) => (
                                <div
                                    key={item.id}
                                    className="keshav-feature-card keshav-home-feature-card keshav-home-feature-card--continuity"
                                >
                                    <div className="keshav-home-feature-card__header">
                                        <div className="keshav-icon-panel keshav-home-feature-card__icon">
                                            {index === 0 ? <FaTruck className="text-2xl" /> : null}
                                            {index === 1 ? <FaFileAlt className="text-2xl" /> : null}
                                            {index === 2 ? <FaShieldAlt className="text-2xl" /> : null}
                                        </div>
                                        <span className="keshav-home-feature-card__index" aria-hidden="true">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                    </div>
                                    <div className="keshav-home-feature-card__body">
                                        <h3 className="keshav-card-title text-xl md:text-2xl">
                                            {item.title}
                                        </h3>
                                        <p className="keshav-card-copy mt-4 text-base">
                                            {item.description}
                                        </p>
                                    </div>
                                    <div className="keshav-home-feature-card__footer" aria-hidden="true">
                                        <span className="keshav-home-feature-card__footer-line" />
                                        <span className="keshav-home-feature-card__footer-dot" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="keshav-home-section keshav-home-section--products s-py-100">
                <div className="container-fluid">
                    <div className="max-w-[1720px] mx-auto keshav-home-section-shell">
                        <div
                            className="keshav-home-heading-row mb-10 flex flex-wrap items-end justify-between gap-5 border-b border-[var(--keshav-border)] pb-6"
                            data-aos="fade-up"
                        >
                            <div className="max-w-2xl">
                                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[var(--keshav-ink)] tracking-[-0.03em]">
                                    Our Product Divisions
                                </h2>
                                <p className="mt-4 text-base md:text-lg text-[var(--keshav-text)] leading-8">
                                    Product supply across core construction chemical and tile fixing categories,
                                    tailored to builders, distributors, and dealer networks.
                                </p>
                            </div>
                            <Link to="/products" className="keshav-card-link inline-flex items-center gap-3">
                                <span className="text-underline-primary">View All Products</span>
                                <span aria-hidden="true">-&gt;</span>
                            </Link>
                        </div>

                        <div
                            className="keshav-card-grid keshav-home-product-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                            data-aos="fade-up"
                            data-aos-delay="120"
                        >
                            {productsData.map((category) => (
                                <Link
                                    to={`/products/${category.slug}`}
                                    className="keshav-product-card keshav-home-product-card group overflow-hidden"
                                    key={category.id}
                                >
                                    <div className="keshav-home-product-card__media overflow-hidden rounded-[1.3rem]">
                                        <img
                                            className="h-[18rem] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            src={category.image}
                                            alt={category.name}
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="keshav-home-product-card__content mt-6 flex flex-1 flex-col">
                                        <h3 className="text-xl md:text-2xl">{category.name}</h3>
                                        <p className="mt-2 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--keshav-accent)]">
                                            {category.tagline}
                                        </p>
                                        <p className="mt-4 flex-1 text-base leading-7 text-[var(--keshav-text)] line-clamp-3">
                                            {category.description}
                                        </p>
                                        <div className="mt-5 inline-flex items-center gap-3 keshav-card-link">
                                            <span className="text-underline-primary">Explore Products</span>
                                            <span aria-hidden="true">-&gt;</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="keshav-home-section keshav-home-section--scope s-py-100 bg-[#f6f5f2] dark:bg-dark-secondary">
                <div className="container-fluid">
                    <div className="max-w-[1720px] mx-auto keshav-home-section-shell">
                        <div className="keshav-home-scope-shell keshav-logo-watermark-surface">
                            <div
                                className="keshav-home-scope-top grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(20rem,0.85fr)] xl:items-stretch"
                                data-aos="fade-up"
                                data-aos-offset="40"
                                data-aos-anchor-placement="top-bottom"
                            >
                                <div className="keshav-home-scope-intro-panel">
                                    <div className="keshav-icon-panel keshav-home-scope-intro-panel__icon">
                                        <FaBox className="text-2xl" />
                                    </div>
                                    <p className="keshav-home-scope-intro-panel__eyebrow">Commercial Scope</p>
                                    <h2 className="text-2xl sm:text-3xl lg:text-4xl">Commercial Scope</h2>
                                    <p className="keshav-home-scope-intro-panel__copy">
                                        Comprehensive supply solutions for construction chemicals and tile fixing,
                                        from manufacturing and custom formulation to project delivery and technical
                                        documentation.
                                    </p>
                                </div>

                                <div className="keshav-home-scope-summary">
                                    <div className="keshav-home-scope-summary__header">
                                        <p className="keshav-home-scope-summary__eyebrow">Scope Matrix</p>
                                        <span className="keshav-home-scope-summary__badge">04 Pillars</span>
                                    </div>
                                    <div className="keshav-home-scope-summary__list">
                                        {commercialScope.map((item: CommercialScopeItem, index) => (
                                            <div key={item.id} className="keshav-home-scope-summary__item">
                                                <span className="keshav-step-index">
                                                    {String(index + 1).padStart(2, "0")}
                                                </span>
                                                <h3>{item.title}</h3>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div
                                className="keshav-card-grid keshav-home-feature-grid grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4"
                                data-aos="fade-up"
                                data-aos-offset="40"
                                data-aos-anchor-placement="top-bottom"
                            >
                                {commercialScope.map((item: CommercialScopeItem, index) => (
                                    <div key={item.id} className="keshav-feature-card keshav-home-feature-card keshav-home-feature-card--scope">
                                        <div className="keshav-home-feature-card__header">
                                            <div className="keshav-icon-panel keshav-home-feature-card__icon">
                                                {index === 0 ? <FaBox className="text-2xl" /> : null}
                                                {index === 1 ? <FaCheckCircle className="text-2xl" /> : null}
                                                {index === 2 ? <FaGlobeAmericas className="text-2xl" /> : null}
                                                {index === 3 ? <FaShieldAlt className="text-2xl" /> : null}
                                            </div>
                                            <span className="keshav-home-feature-card__index" aria-hidden="true">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                        </div>
                                        <div className="keshav-home-feature-card__body">
                                            <h3 className="keshav-card-title text-xl md:text-2xl">
                                                {item.title}
                                            </h3>
                                            <p className="keshav-card-copy mt-4 text-base">
                                                {item.description}
                                            </p>
                                        </div>
                                        <div className="keshav-home-feature-card__footer" aria-hidden="true">
                                            <span className="keshav-home-feature-card__footer-line" />
                                            <span className="keshav-home-feature-card__footer-dot" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section
                id="global-markets"
                className="keshav-home-section keshav-home-section--markets s-py-100 bg-[#fbfaf6] dark:bg-dark-secondary"
            >
                <div className="container-fluid">
                    <div className="max-w-[1720px] mx-auto keshav-home-section-shell">
                        <div className="keshav-section-intro keshav-home-section-intro mb-10 md:mb-14" data-aos="fade-up">
                                    <h2 className="text-2xl sm:text-3xl lg:text-4xl">Markets & Network</h2>
                            <p>
                                Serving builders and dealer networks across key regions with a clear
                                distribution structure and long-term supply continuity.
                            </p>
                        </div>

                        <div
                            className="keshav-home-market-shell"
                            data-aos="fade-up"
                            data-aos-offset="40"
                            data-aos-anchor-placement="top-bottom"
                        >
                            <div className="keshav-home-market-top">
                                <div className="keshav-home-market-board__header">
                                    <span className="keshav-home-market-board__eyebrow">Distribution Network</span>
                                    <h3 className="keshav-home-market-board__title">
                                        Structured reach across key regional supply networks
                                    </h3>
                                    <p className="keshav-home-market-board__copy">
                                        Partner-focused logistics planning, technical documentation,
                                        and recurring supply coordination designed for long-term
                                        dealer and contractor support.
                                    </p>
                                </div>

                                <div className="keshav-home-market-board__stats">
                                    {globalMarketStats.map((item) => (
                                        <div
                                            key={item.id}
                                            className="keshav-home-market-board__stat"
                                        >
                                            <div className="keshav-home-market-board__stat-icon">
                                                {item.icon}
                                            </div>
                                            <div>
                                                <h4>{item.title}</h4>
                                                <p>{item.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="keshav-home-market-layout">
                                <div className="keshav-home-market-board">
                                    <div className="keshav-home-market-board__mapstage">
                                        <div className="keshav-home-market-board__map-shell">
                                            <div className="keshav-home-market-board__map-copy">
                                                <span className="keshav-home-market-board__map-copy-eyebrow">
                                                    Coverage Map
                                                </span>
                                                <h4>Active supply regions</h4>
                                                <p>
                                                    Simple visual coverage for the key markets we
                                                    serve through structured B2B logistics planning.
                                                </p>
                                            </div>

                                            <img
                                                src={worldMapSvg}
                                                alt="Map showing Keshav Chemical distribution network"
                                                className="keshav-home-market-board__map-image"
                                                loading="lazy"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="keshav-home-market-panel">
                                    <div className="keshav-home-market-panel__header">
                                        <p className="keshav-home-market-panel__eyebrow">Active Regions</p>
                                        <h4>Dealer networks and supply regions in our current network</h4>
                                        <span className="keshav-home-market-panel__badge">
                                            {String(globalMarkets.length).padStart(2, "0")} Regions
                                        </span>
                                    </div>

                                    <div className="keshav-home-market-panel__list">
                                        {globalMarkets.map((market: GlobalMarket, index) => (
                                            <div
                                                key={market.id}
                                                className="keshav-home-market-panel__item"
                                            >
                                                <span className="keshav-step-index">
                                                    {String(index + 1).padStart(2, "0")}
                                                </span>
                                                <div className="keshav-home-market-panel__copy">
                                                    <span className="keshav-home-market-panel__item-eyebrow">
                                                        Supply Region
                                                    </span>
                                                    <h5>{market.region}</h5>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="keshav-home-section keshav-home-section--cta s-py-100">
                <div className="container-fluid">
                    <div className="max-w-[1720px] mx-auto keshav-home-section-shell">
                        <div className="keshav-cta-panel keshav-home-cta-panel text-center" data-aos="fade-up">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight">
                                {businessEnquiries.heading}
                            </h2>

                            <div className="mt-8 md:mt-10">
                                <a
                                    href={`mailto:${businessEnquiries.email}`}
                                    className="text-2xl font-semibold md:text-4xl"
                                >
                                    {businessEnquiries.email}
                                </a>
                            </div>

                            <p className="mt-5 text-lg md:text-xl">{businessEnquiries.response}</p>

                            <div className="mt-8 flex justify-center">
                                <Link
                                    to="/contact"
                                    className="keshav-products-cta-panel__button inline-flex bg-primary text-white px-8 py-4 text-base md:text-lg font-medium"
                                >
                                    {businessEnquiries.ctaText}
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <FooterKeshav />
            <ScrollToTop />
        </>
    );
}
