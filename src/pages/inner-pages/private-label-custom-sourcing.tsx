import { useEffect } from "react";
import { Link } from "react-router-dom";

// Images
import bg from '../../assets/img/private-label-new-banner.jpg'

// Icons
import { FaTag, FaCog, FaFileContract, FaShippingFast } from 'react-icons/fa'

// Components 
import NavbarKeshav from "../../components/navbar/navbar-keshav";
import FooterKeshav from "../../components/footer/footer-keshav";
import ScrollToTop from "../../components/scroll-to-top";

import Aos from "aos";

const privateLabelCapabilities = [
    {
        title: "Private Label Supply",
        description:
            "Export supply under buyer branding and packaging specifications. Products delivered with buyer-defined labels, formulations, and compliance documentation.",
        icon: <FaTag className="text-2xl" />,
    },
    {
        title: "Custom Formulation",
        description:
            "Product development aligned with contractor specifications, performance criteria, and project requirements. Support for custom mixes, grades, and functional chemistry properties.",
        icon: <FaCog className="text-2xl" />,
    },
    {
        title: "Contract Sourcing",
        description:
            "Long-term supply agreements structured for recurring volumes and predictable delivery schedules. Commercial terms defined for bulk orders and multi-year contracts.",
        icon: <FaFileContract className="text-2xl" />,
    },
    {
        title: "Bulk Project Supply",
        description:
            "Bulk construction chemicals and tile adhesive products for project sites and distributors. Order coordination, quality certificates, and logistics support included.",
        icon: <FaShippingFast className="text-2xl" />,
    },
] as const;

const privateLabelProcessSteps = [
    {
        title: "Initial Enquiry & Requirements",
        description:
            "Buyers submit product requirements, specifications, volume needs, and destination market details via business enquiry form.",
    },
    {
        title: "Quotation & Feasibility Review",
        description:
            "Commercial quotation provided with product specifications, compliance requirements, delivery timelines, and export terms.",
    },
    {
        title: "Sample Development & Approval",
        description:
            "Product samples developed and shipped for buyer evaluation. Adjustments made based on buyer feedback before commercial production.",
    },
    {
        title: "Contract & Production",
        description:
            "Supply agreement finalized with commercial terms, payment structure, and delivery schedules. Production initiated under defined quality protocols.",
    },
    {
        title: "Export & Documentation",
        description:
            "Products packaged with buyer branding, export documentation prepared, and shipment arranged with customs clearance support.",
    },
] as const;

export default function PrivateLabelCustomSourcing() {

    useEffect(()=>{
        Aos.init()
        window.scrollTo(0,0)
    },[])

  return (
    <>
        {/* Navbar */}
        <NavbarKeshav/>

        {/* ============================================ */}
        {/* BREADCRUMB SECTION */}
        {/* ============================================ */}
        <div className="keshav-page-hero bg-overlay" style={{backgroundImage:`url(${bg})`}}>
            <div className="keshav-page-hero__content">
                <h1 className="text-white text-8 md:text-[40px] font-normal leading-none text-center">Private Label & Custom Sourcing</h1>
                <ul className="flex items-center justify-center gap-[10px] text-base md:text-lg leading-none font-normal text-white mt-3 md:mt-4 flex-wrap">
                    <li><Link to="/">Home</Link></li>
                    <li>/</li>
                    <li className="text-primary">Private Label & Custom Sourcing</li>
                </ul>
            </div>
        </div>

        {/* ============================================ */}
        {/* MAIN CONTENT SECTION */}
        {/* ============================================ */}
        <div className="keshav-page-section">
            <div className="container-fluid" data-aos="fade-up" data-aos-delay="100">
                <div className="max-w-[1720px] mx-auto">

                    {/* Content Section */}
                    <div className="keshav-private-intro-shell keshav-logo-watermark-surface mb-12 md:mb-16">
                        <div className="keshav-private-intro-top grid gap-6 xl:grid-cols-[minmax(0,1.12fr)_minmax(22rem,0.88fr)] xl:items-stretch">
                            <div className="keshav-private-intro-panel">
                                <div className="keshav-icon-panel keshav-private-intro-panel__icon">
                                    <FaTag className="text-2xl" />
                                </div>
                                <p className="keshav-private-intro-panel__eyebrow">Private Label Supply</p>
                                <h2 className="font-medium leading-none text-2xl md:text-3xl lg:text-4xl">
                                    Private Label Chemical Supply & Custom Product Sourcing
                                </h2>
                                <p className="keshav-private-intro-panel__copy mt-4 text-base md:text-lg">
                                    Keshav Chemical supports private label development and custom product formulation for construction B2B partners, dealers, and builders. Our manufacturing operations are structured to meet partner specifications, building quality standards, and market regulations.
                                </p>
                            </div>

                            <div className="keshav-private-intro-summary">
                                <div className="keshav-private-intro-summary__header">
                                    <p className="keshav-private-intro-summary__eyebrow">Capability Matrix</p>
                                    <span className="keshav-private-intro-summary__badge">04 Modules</span>
                                </div>
                                <div className="keshav-private-intro-summary__list">
                                    {privateLabelCapabilities.map((capability, index) => (
                                        <div key={capability.title} className="keshav-private-intro-summary__item">
                                            <span className="keshav-step-index">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <div>
                                                <h3>{capability.title}</h3>
                                                <p>{capability.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>

        {/* ============================================ */}
        {/* SERVICES GRID SECTION */}
        {/* ============================================ */}
        <div className="s-pb-100 dark:bg-dark-secondary">
            <div className="container-fluid">
                <div className="keshav-private-capabilities-shell keshav-logo-watermark-surface max-w-[1720px] mx-auto">

                    {/* Section Header */}
                    <div className="keshav-section-intro mb-8 md:mb-12" data-aos="fade-up" data-aos-delay="100">
                        <h3 className="font-medium leading-none text-2xl md:text-3xl">
                            Our Private Label & Sourcing Capabilities
                        </h3>
                        <p className="mt-3 text-base md:text-lg">
                            Export-focused supply structured for buyer branding, custom formulations, and bulk requirements.
                        </p>
                    </div>

                    {/* Services Grid - 4 Cards */}
                    <div
                        className="keshav-card-grid keshav-home-feature-grid grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
                        data-aos="fade-up"
                        data-aos-delay="300"
                    >
                        {privateLabelCapabilities.map((capability, index) => (
                            <div
                                key={capability.title}
                                className="keshav-feature-card keshav-home-feature-card keshav-home-feature-card--continuity"
                            >
                                <div className="keshav-home-feature-card__header">
                                    <div className="keshav-icon-panel keshav-home-feature-card__icon">
                                        {capability.icon}
                                    </div>
                                    <span className="keshav-home-feature-card__index" aria-hidden="true">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                </div>
                                <div className="keshav-home-feature-card__body">
                                    <h4 className="keshav-card-title text-xl md:text-2xl font-semibold">
                                        {capability.title}
                                    </h4>
                                    <p className="keshav-card-copy mt-4 text-sm md:text-base">
                                        {capability.description}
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

        {/* ============================================ */}
        {/* PROCESS SECTION */}
        {/* ============================================ */}
        <div className="s-py-100">
            <div className="container-fluid">
                <div className="max-w-[1720px] mx-auto">

                    {/* Section Header */}
                    <div className="keshav-section-intro mb-8 md:mb-12" data-aos="fade-up" data-aos-delay="100">
                        <h3 className="font-medium leading-none text-2xl md:text-3xl">
                            How Private Label Sourcing Works
                        </h3>
                        <p className="mt-3 text-base md:text-lg">
                            Structured process for custom product development and export supply.
                        </p>
                    </div>

                    {/* Process Steps - 5 Steps */}
                    <div
                        className="keshav-private-timeline max-w-[1320px] mx-auto"
                        data-aos="fade-up"
                        data-aos-delay="300"
                    >
                        {privateLabelProcessSteps.map((step, index) => (
                            <div
                                key={step.title}
                                className={`keshav-private-timeline__item ${
                                    index % 2 === 0
                                        ? "keshav-private-timeline__item--left"
                                        : "keshav-private-timeline__item--right"
                                }`}
                            >
                                <div className="keshav-private-timeline__marker">
                                    <div className="keshav-step-index">
                                        {String(index + 1).padStart(2, "0")}
                                    </div>
                                </div>
                                <div className="keshav-process-card keshav-private-process-card keshav-private-timeline__card">
                                    <div className="keshav-private-process-card__header">
                                        <span className="keshav-private-process-card__eyebrow">Step</span>
                                    </div>
                                    <div className="keshav-private-process-card__body">
                                        <h4 className="keshav-private-process-card__title text-xl md:text-2xl font-semibold">
                                            {step.title}
                                        </h4>
                                        <p className="keshav-private-process-card__copy text-base md:text-lg">
                                            {step.description}
                                        </p>
                                    </div>
                                    <div className="keshav-private-process-card__footer" aria-hidden="true">
                                        <span className="keshav-private-process-card__footer-line" />
                                        <span className="keshav-private-process-card__footer-dot" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </div>

        {/* ============================================ */}
        {/* ENQUIRY CTA SECTION */}
        {/* ============================================ */}
        <div className="s-py-100">
            <div className="container-fluid">
                <div className="max-w-3xl mx-auto text-center" data-aos="fade-up" data-aos-delay="100">
                    <div className="keshav-cta-panel">
                        <h4 className="text-xl md:text-2xl lg:text-3xl font-semibold">
                            Request Private Label Sourcing Enquiry
                        </h4>
                        <p className="mt-4 text-base md:text-lg">
                            For private label development, custom formulations, and bulk export supply—contact our export team to discuss your requirements.
                        </p>
                        <Link
                            to="/contact"
                            className="inline-block mt-6 bg-primary text-white px-8 py-4 text-base md:text-lg font-medium rounded-[5px] hover:bg-opacity-90 duration-300"
                        >
                            Send Enquiry
                        </Link>
                    </div>
                </div>
            </div>
        </div>

        {/* Footer */}
        <FooterKeshav/>

        {/* Scroll to Top */}
        <ScrollToTop/>
    </>
  )
}
