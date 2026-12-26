import { useEffect, useState } from "react";



import { Link, NavLink, useLocation } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

import ThemeSwitcher from "../theme-switcher";

import { productsData } from "../../data/products-data";

type NavItem = {
    label: string;
    href: string;
};

const NAV_ITEMS: NavItem[] = [
    { label: "Products", href: "/products" },
    { label: "Quality & Compliance", href: "/quality-compliance" },
    {
        label: "Private Label & Custom Sourcing",
        href: "/private-label-custom-sourcing",
    },
    { label: "About Us", href: "/about-us" },
    { label: "Contact", href: "/contact" },
];

function isActiveRoute(pathname: string, href: string): boolean {
    if (href === "/") {
        return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
}

export default function NavbarKeshav() {
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const isHomePage = location.pathname === "/";


    useEffect(() => {
        function handleScroll() {
            setIsScrolled(window.scrollY > 40);
        }

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location.pathname]);

    return (
        <nav
            aria-label="Main navigation"
            className={[
                "keshav-site-header",
                isScrolled ? "is-sticky" : "",
                isMobileMenuOpen ? "is-mobile-open" : "",
            ].join(" ")}
        >
            <div className="keshav-site-header__shell">
                <div
                    className={[
                        "keshav-site-header__panel",
                        isHomePage && !isScrolled
                            ? "keshav-site-header__panel--home"
                            : "keshav-site-header__panel--inner",
                    ].join(" ")}
                >
                    <Link to="/" className="keshav-site-brand flex items-center no-underline" aria-label="Keshav Chemical">
                        <span className="text-xl sm:text-2xl font-bold tracking-wider uppercase text-current">
                            Keshav Chemical
                        </span>
                    </Link>

                    <div className="keshav-site-header__menu">
                        {NAV_ITEMS.map((item) => {
                            if (item.href === "/products") {
                                const isActive = isActiveRoute(
                                    location.pathname,
                                    item.href,
                                );

                                return (
                                    <div
                                        key={item.href}
                                        className="group relative"
                                    >
                                        <NavLink
                                            to={item.href}
                                            className={[
                                                "keshav-nav-link inline-flex items-center",
                                                isActive ? "active" : "",
                                            ].join(" ")}
                                            title={item.label}
                                            aria-label={item.label}
                                        >
                                            <span>{item.label}</span>
                                        </NavLink>

                                        <div className="keshav-nav-dropdown invisible absolute left-1/2 top-full z-50 mt-4 w-[20rem] -translate-x-1/2 translate-y-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                                            <div className="keshav-nav-dropdown__list grid gap-1">
                                                {productsData.map((category) => (
                                                    <NavLink
                                                        key={category.id}
                                                        to={`/products/${category.slug}`}
                                                        className={({ isActive }) =>
                                                            [
                                                                "keshav-nav-dropdown__item",
                                                                isActive
                                                                    ? "active"
                                                                    : "",
                                                            ].join(" ")
                                                        }
                                                    >
                                                        <span className="block">
                                                            {category.name}
                                                        </span>
                                                        <span className="keshav-nav-dropdown__tagline mt-1 block text-xs">
                                                            {category.tagline}
                                                        </span>
                                                    </NavLink>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                );
                            }

                            return (
                                <NavLink
                                    key={item.href}
                                    to={item.href}
                                    className={({ isActive }) =>
                                        [
                                            "keshav-nav-link",
                                            isActive ? "active" : "",
                                        ].join(" ")
                                    }
                                    title={item.label}
                                    aria-label={item.label}
                                >
                                    {item.label}
                                </NavLink>
                            );
                        })}
                    </div>

                    <div className="keshav-site-header__actions">
                        <ThemeSwitcher />

                        <Link to="/contact" className="keshav-header-rfq rfq-button">
                            <span className="keshav-header-rfq__label">
                                <span className="keshav-rfq-label keshav-rfq-label--full">Request RFQ</span>
                                <span className="keshav-rfq-label keshav-rfq-label--short">RFQ</span>
                            </span>
                            <span className="keshav-header-rfq__icon" aria-hidden="true">
                                <FiArrowUpRight />
                            </span>
                        </Link>

                        <button
                            type="button"
                            className={[
                                "keshav-nav-toggle lg:hidden",
                                isMobileMenuOpen ? "is-active" : "",
                            ].join(" ")}
                            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={isMobileMenuOpen}
                            aria-controls="keshav-mobile-nav"
                            onClick={() =>
                                setIsMobileMenuOpen((open) => !open)
                            }
                        >
                            <span className="keshav-nav-toggle__bars">
                                <span />
                                <span />
                                <span />
                            </span>
                        </button>
                    </div>
                </div>

                {isMobileMenuOpen ? (
                    <div
                        id="keshav-mobile-nav"
                        className={[
                            "keshav-site-header__mobile",
                            isHomePage && !isScrolled
                                ? "keshav-site-header__mobile--home"
                                : "keshav-site-header__mobile--inner",
                        ].join(" ")}
                    >
                        {NAV_ITEMS.map((item) => {
                            const isActive = isActiveRoute(
                                location.pathname,
                                item.href,
                            );

                            return (
                                <div key={item.href}>
                                    <NavLink
                                        to={item.href}
                                        className={[
                                            "keshav-mobile-link",
                                            isActive ? "active" : "",
                                        ].join(" ")}
                                    >
                                        <span>{item.label}</span>
                                        <span>{isActive ? "01" : "->"}</span>
                                    </NavLink>

                                    {item.href === "/products" ? (
                                        <div className="keshav-mobile-submenu mt-2 grid gap-1.5">
                                            {productsData.map((category) => (
                                                <NavLink
                                                    key={category.id}
                                                    to={`/products/${category.slug}`}
                                                    className={[
                                                        "rounded-[0.75rem] px-3 py-2 text-sm transition-colors",
                                                        isHomePage && !isScrolled
                                                            ? "text-white/80 hover:bg-white/10 hover:text-white"
                                                            : "text-[var(--keshav-text)] hover:bg-[var(--keshav-surface-soft)] hover:text-[var(--keshav-accent)] dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white",
                                                    ].join(" ")}
                                                >
                                                    {category.name}
                                                </NavLink>
                                            ))}
                                        </div>
                                    ) : null}
                                </div>
                            );
                        })}

                        <Link to="/contact" className="keshav-header-rfq keshav-header-rfq--mobile rfq-button">
                            <span className="keshav-header-rfq__label">
                                <span className="keshav-rfq-label keshav-rfq-label--full">Request RFQ</span>
                                <span className="keshav-rfq-label keshav-rfq-label--short">RFQ</span>
                            </span>
                            <span className="keshav-header-rfq__icon" aria-hidden="true">
                                <FiArrowUpRight />
                            </span>
                        </Link>
                    </div>
                ) : null}
            </div>
        </nav>
    );
}
