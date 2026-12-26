import { useEffect } from "react";
import { Link } from "react-router-dom";

// Images
import bg from '../../assets/img/about-new-banner.jpg'
import aboutImage from '../../assets/image/Keshav_chemical_main.jpeg'

// Icons 
import { FaIndustry, FaShieldAlt, FaCheckCircle, FaAward, FaUsers } from 'react-icons/fa'

// Components
import NavbarKeshav from "../../components/navbar/navbar-keshav";
import FooterKeshav from "../../components/footer/footer-keshav";
import ScrollToTop from "../../components/scroll-to-top";

import Aos from "aos";

const aboutFeatureCards = [
    {
        title: "Quality & Compliance",
        description:
            "Manufacturing conducted in alignment with applicable industrial safety regulations, certifications, and quality requirements.",
        icon: <FaShieldAlt className="text-2xl" />,
    },
    {
        title: "Supply Continuity",
        description:
            "Product supply structured to support recurring volumes, predictable schedules, and long-term planning.",
        icon: <FaIndustry className="text-2xl" />,
    },
    {
        title: "Custom Formulations",
        description:
            "Product supply under buyer specifications and custom formulations, subject to applicable market and regulatory requirements.",
        icon: <FaAward className="text-2xl" />,
    },
    {
        title: "B2B & Dealer Focus",
        description:
            "Supply of construction chemicals and tile adhesives for B2B, contractor, and dealer distribution channels.",
        icon: <FaUsers className="text-2xl" />,
    },
] as const;

export default function AboutKeshav() {

    useEffect(()=>{
        Aos.init()
        window.scrollTo(0,0)
    },[])

  return (
    <>
        {/* Navbar */}
        <NavbarKeshav/>

        <main className="keshav-about-page">

        {/* ============================================ */}
        {/* BREADCRUMB SECTION */}
        {/* ============================================ */}
        <div className="keshav-page-hero keshav-about-hero bg-overlay" style={{backgroundImage:`url(${bg})`}}>
            <div className="keshav-page-hero__content keshav-about-hero__content">
                <h1 className="text-white text-8 md:text-[40px] font-normal leading-none text-center">About Us</h1>
                <ul className="flex items-center justify-center gap-[10px] text-base md:text-lg leading-none font-normal text-white mt-3 md:mt-4 flex-wrap">
                    <li><Link to="/">Home</Link></li>
                    <li>/</li>
                    <li className="text-primary">About Us</li>
                </ul>
            </div>
        </div>

        {/* ============================================ */}
        {/* COMPANY OVERVIEW SECTION */}
        {/* ============================================ */}
        <div className="keshav-page-section keshav-about-overview">
            <div className="container-fluid" data-aos="fade-up" data-aos-delay="100">
                <div className="keshav-split-panel keshav-about-overview__panel max-w-[1720px] mx-auto flex flex-col-reverse lg:grid lg:grid-cols-2">
                    {/* Image Column */}
                    <div className="keshav-split-panel__media keshav-about-overview__media lg:pr-10 2xl:pr-0 relative">
                        <div>
                            <img className="object-cover w-full" src={aboutImage} alt="Keshav Chemical - Construction Chemicals & Tile Fixing Solutions"/>
                        </div>
                    </div>

                    {/* Content Column */}
                    <div className="keshav-split-panel__content keshav-about-overview__content keshav-logo-watermark-surface flex items-center py-8 sm:py-12 px-5 sm:px-12 md:px-8 lg:pr-12 lg:pl-16 2xl:pl-[160px]">
                        <div className="lg:max-w-[600px]">
                            <p className="keshav-about-section-label">About Keshav Chemical</p>
                            <div className="keshav-icon-panel keshav-about-overview__icon">
                                <FaIndustry className="size-16 text-white" />
                            </div>
                            <h2 className="keshav-about-overview__title font-medium leading-none mt-4 md:mt-6 text-2xl md:text-3xl">
                                About Keshav Chemical
                            </h2>
                            <p className="keshav-about-overview__copy mt-3 text-base sm:text-lg">
                                Keshav Chemical specializes in manufacturing and supply coordination for high-quality construction chemicals and tile adhesives to B2B partners, contractors, and retail networks.
                            </p>
                            <p className="keshav-about-overview__copy mt-3 text-base sm:text-lg">
                                We specialize in structured manufacturing and product supply aligned with contractor specifications, industry quality standards, and building regulations. Our product portfolio includes polymer modified tile adhesives, joint grouts, construction admixtures, SBR latex, and specialized tile care products tailored for project and private label requirements.
                            </p>
                            <p className="keshav-about-overview__copy mt-3 text-base sm:text-lg">
                                Our operations are designed to support consistency, compliance, and long-term supply continuity for building projects. Keshav Chemical focuses on transparent trade practices, technical support, and documentation clearance.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* ============================================ */}
        {/* KESHAV CHEMICAL SECTION */}
        {/* ============================================ */}
   
        {/* ============================================ */}
        {/* WHY KESHAV GLOBAL - FEATURES SECTION */}
        {/* ============================================ */}
        <div className="keshav-about-features s-pb-100">
            <div className="container-fluid">
                <div className="keshav-about-features__shell max-w-[1720px] mx-auto">
                    <div
                        className="keshav-about-features__intro-panel keshav-logo-watermark-surface keshav-logo-watermark-surface--dark"
                        data-aos="fade-up"
                        data-aos-delay="100"
                    >
                        <div className="keshav-icon-panel keshav-about-features__icon">
                            <FaCheckCircle className="text-2xl" />
                        </div>
                        <p className="keshav-about-section-label">Why Keshav Chemical</p>
                        <h3 className="keshav-about-features__title font-medium leading-none mt-4 md:mt-6 text-2xl md:text-3xl">
                            Why Keshav Chemical
                        </h3>
                        <p className="keshav-about-features__copy mt-3">
                            Structured product supply for construction chemistry projects backed by
                            quality compliance, supply continuity, and commercial clarity.
                        </p>
                    </div>

                    <div
                        className="keshav-card-grid keshav-about-features__grid grid gap-7 md:grid-cols-2"
                        data-aos="fade-up"
                        data-aos-delay="300"
                    >
                        {aboutFeatureCards.map((feature, index) => (
                            <div
                                key={feature.title}
                                className="keshav-feature-card keshav-about-feature-card"
                            >
                                <div className="keshav-about-feature-card__header">
                                    <div className="keshav-icon-panel keshav-about-feature-card__icon">
                                        {feature.icon}
                                    </div>
                                    <span className="keshav-about-feature-card__index" aria-hidden="true">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                </div>
                                <div className="keshav-about-feature-card__body">
                                    <h5 className="keshav-about-feature-card__title font-semibold text-xl md:text-2xl">
                                        {feature.title}
                                    </h5>
                                    <p className="keshav-about-feature-card__copy mt-4">
                                        {feature.description}
                                    </p>
                                </div>
                                <div className="keshav-about-feature-card__footer" aria-hidden="true">
                                    <span className="keshav-about-feature-card__footer-line" />
                                    <span className="keshav-about-feature-card__footer-dot" />
                                </div>
                            </div>
                        ))}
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
