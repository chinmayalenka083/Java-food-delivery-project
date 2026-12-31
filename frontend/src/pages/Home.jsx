import React, { useState } from "react";
import "./Home.css";

const HERO_IMAGE =
    "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=80";

const NAV_LINKS = [
    "Home",
    "Explore Menu",
    "Meal Plans",
    "Offers",
    "How It Works",
];

const ORDER_MODES = [
    {
        id: "ondemand",
        title: "Order On-Demand",
        description:
            "Craving your favorite restaurant? Order biryani, thalis, and curries delivered in 25 mins.",
        cta: "Explore Menu",
        featured: false,
        icon: "scooter",
    },
    {
        id: "subscriptions",
        title: "Weekly & Monthly Subscriptions",
        description:
            "Daily home-style lunch & dinner plans from ₹79/meal. Skip days or pause anytime.",
        cta: "View Subscriptions",
        featured: true,
        badge: "★ STUDENT FAVORITE",
        icon: "calendar",
    },
    {
        id: "catering",
        title: "Campus & Bulk Catering",
        description:
            "Hostel events, campus fests, or daily office meals. Discounted group pricing.",
        cta: "Inquire Now",
        featured: false,
        icon: "catering",
    },
];

const WHY_FEATURES = [
    {
        title: "Home-Style Taste",
        subtitle: "Low oil, daily changing menu",
        icon: "bowl",
    },
    {
        title: "Student-Friendly",
        subtitle: "Flat pricing, no hidden fees",
        icon: "wallet",
    },
    {
        title: "Super Fast Delivery",
        subtitle: "Track your delivery partner live",
        icon: "timer",
    },
    {
        title: "Total Flexibility",
        subtitle: "Pause, skip, or resume with 1 tap",
        icon: "refresh",
    },
];

export default function Home() {
    const [activeNav, setActiveNav] = useState("Home");
    const [location, setLocation] = useState("Indiranagar, Bengaluru");
    const [searchQuery, setSearchQuery] = useState("");
    const [address, setAddress] = useState("");
    const [cartCount] = useState(0);
    const [toastMessage, setToastMessage] = useState("");

    const showToast = (msg) => {
        setToastMessage(msg);
        setTimeout(() => {
            setToastMessage("");
        }, 3000);
    };

    const handleAddressSubmit = (e) => {
        e.preventDefault();
        if (!address.trim()) {
            showToast("Please enter your delivery address to find food & plans.");
            return;
        }
        showToast(`Finding kitchens & meal plans near "${address}"`);
    };

    const renderModeIcon = (type) => {
        switch (type) {
            case "scooter":
                return (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <circle cx="6.5" cy="17.5" r="2.5" />
                        <circle cx="17.5" cy="17.5" r="2.5" />
                        <path d="M9 17.5h6M14 6h3l2 6.5M5 12h7l2 5.5M12 12l2-4h-3" />
                    </svg>
                );
            case "calendar":
                return (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <rect x="3" y="5" width="18" height="16" rx="2.5" />
                        <path d="M8 3v4M16 3v4M3 10h18" />
                        <circle cx="8" cy="14" r="1" fill="currentColor" />
                        <circle cx="12" cy="14" r="1" fill="currentColor" />
                        <circle cx="16" cy="14" r="1" fill="currentColor" />
                    </svg>
                );
            case "catering":
                return (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M4 13a8 8 0 0 1 16 0" />
                        <path d="M2 13h20M12 5V3" />
                        <circle cx="8" cy="17.5" r="1.5" />
                        <circle cx="12" cy="17.5" r="1.5" />
                        <circle cx="16" cy="17.5" r="1.5" />
                    </svg>
                );
            default:
                return null;
        }
    };

    const renderWhyIcon = (type) => {
        switch (type) {
            case "bowl":
                return (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M4 12h16a8 8 0 0 1-16 0Z" />
                        <path d="M9 8c0-1.2 1-1.8 1-3M12 8c0-1.2 1-1.8 1-3M15 8c0-1.2 1-1.8 1-3" />
                    </svg>
                );
            case "wallet":
                return (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <rect x="3" y="6" width="18" height="12" rx="2" />
                        <circle cx="12" cy="12" r="2.5" />
                        <path d="M7 9v6M17 9v6" />
                    </svg>
                );
            case "timer":
                return (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <circle cx="12" cy="13" r="8" />
                        <path d="M12 9v4l2.5 2M9 2h6" />
                    </svg>
                );
            case "refresh":
                return (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M21 12a9 9 0 0 0-15.5-6.3L3 8" />
                        <path d="M3 3v5h5" />
                        <path d="M3 12a9 9 0 0 0 15.5 6.3L21 16" />
                        <path d="M21 21v-5h-5" />
                    </svg>
                );
            default:
                return null;
        }
    };

    return (
        <div className="home-page">
            {/* Top Header */}
            <header className="home-header">
                <div className="home-header-top">
                    <div className="home-header-left">
                        <a href="#home" className="home-brand">
              <span className="home-brand-icon" aria-hidden="true">
                <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 13h18l-2 10H7L5 13Z" />
                  <path d="M3 13h22M10 9c0-1.5 1-2 1-3.5M14 9c0-1.5 1-2 1-3.5M18 9c0-1.5 1-2 1-3.5" />
                </svg>
              </span>
                            <span className="home-brand-name">FoodBox</span>
                        </a>

                        <div className="home-location-pill">
                            <svg className="home-pin-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 21s-6-5.7-6-10a6 6 0 1 1 12 0c0 4.3-6 10-6 10Z" />
                                <circle cx="12" cy="11" r="2" />
                            </svg>
                            <select
                                className="home-location-select"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                aria-label="Select delivery location"
                            >
                                <option value="Indiranagar, Bengaluru">Indiranagar, Bengaluru</option>
                                <option value="Koramangala, Bengaluru">Koramangala, Bengaluru</option>
                                <option value="HSR Layout, Bengaluru">HSR Layout, Bengaluru</option>
                                <option value="Whitefield, Bengaluru">Whitefield, Bengaluru</option>
                            </select>
                        </div>

                        <div className="home-top-search">
                            <svg className="home-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="7" />
                                <path d="m20 20-3.5-3.5" />
                            </svg>
                            <input
                                type="text"
                                className="home-top-search-input"
                                placeholder="Search for dishes, cuisines, or restaurants..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="home-header-right">
                        <button
                            type="button"
                            className="home-text-link"
                            onClick={() => showToast("Partner onboarding coming soon!")}
                        >
                            Become a Partner
                        </button>
                        <button
                            type="button"
                            className="home-btn-outline"
                            onClick={() => showToast("Opening Login...")}
                        >
                            Login
                        </button>
                        <button
                            type="button"
                            className="home-btn-primary"
                            onClick={() => showToast("Opening Sign Up...")}
                        >
                            Sign Up
                        </button>
                        <button
                            type="button"
                            className="home-cart-btn"
                            aria-label="View Cart"
                            onClick={() => showToast("Your cart is currently empty.")}
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="9" cy="20" r="1.5" />
                                <circle cx="17" cy="20" r="1.5" />
                                <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.8L21 8H6" />
                            </svg>
                            <span className="home-cart-badge">{cartCount}</span>
                        </button>
                    </div>
                </div>

                <nav className="home-subnav" aria-label="Main navigation">
                    {NAV_LINKS.map((item) => (
                        <button
                            key={item}
                            type="button"
                            className={`home-subnav-link ${
                                activeNav === item ? "home-subnav-link--active" : ""
                            }`}
                            onClick={() => setActiveNav(item)}
                        >
                            {item}
                        </button>
                    ))}
                </nav>
            </header>

            {/* Split Hero Section */}
            <section className="home-hero">
                <div className="home-hero-left">
                    <div className="home-eyebrow">
                        <span aria-hidden="true">🎓</span> STUDENT &amp; WORKING PROFESSIONAL SPECIAL • FLAT 15% OFF
                    </div>

                    <h1 className="home-title">
                        Fresh Home-Style Meals &amp; Subscriptions Delivered Daily
                    </h1>

                    <p className="home-subtitle">
                        Delicious on-demand food delivery or flexible monthly meal plans
                        starting at just ₹79/meal. Home-cooked flavor, zero delivery fees on
                        subscriptions.
                    </p>

                    <form className="home-address-form" onSubmit={handleAddressSubmit}>
                        <div className="home-address-input-wrap">
                            <svg className="home-address-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 21s-6-5.7-6-10a6 6 0 1 1 12 0c0 4.3-6 10-6 10Z" />
                                <circle cx="12" cy="11" r="2" />
                            </svg>
                            <input
                                type="text"
                                className="home-address-input"
                                placeholder="Enter your delivery address (hostel, PG, office, or home...)"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                            />
                        </div>
                        <button type="submit" className="home-address-btn">
                            Find Food &amp; Plans <span aria-hidden="true">→</span>
                        </button>
                    </form>

                    <div className="home-trust-row">
            <span className="home-trust-item">
              <span className="home-check">✓</span> 300+ Verified Kitchens
            </span>
                        <span className="home-trust-dot">•</span>
                        <span className="home-trust-item">
              <span className="home-check">✓</span> Pause/Skip Anytime
            </span>
                        <span className="home-trust-dot">•</span>
                        <span className="home-trust-item">
              <span className="home-check">✓</span> Delivered in 20–30 mins
            </span>
                    </div>
                </div>

                <div className="home-hero-right">
                    <img
                        src={HERO_IMAGE}
                        alt="Fresh Indian thali, biryani, curries, and mango lassi"
                        className="home-hero-img"
                    />
                </div>
            </section>

            {/* Order Mode Cards */}
            <section className="home-modes-section">
                <h2 className="home-section-title">How would you like to order today?</h2>

                <div className="home-modes-grid">
                    {ORDER_MODES.map((mode) => (
                        <article
                            key={mode.id}
                            className={`home-mode-card ${
                                mode.featured ? "home-mode-card--featured" : ""
                            }`}
                        >
                            {mode.badge && (
                                <span className="home-mode-badge">{mode.badge}</span>
                            )}

                            <div className="home-mode-icon" aria-hidden="true">
                                {renderModeIcon(mode.icon)}
                            </div>

                            <div className="home-mode-content">
                                <h3 className="home-mode-title">{mode.title}</h3>
                                <p className="home-mode-desc">{mode.description}</p>

                                {mode.featured ? (
                                    <button
                                        type="button"
                                        className="home-mode-btn-solid"
                                        onClick={() => showToast(`Selected: ${mode.title}`)}
                                    >
                                        {mode.cta} <span aria-hidden="true">→</span>
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        className="home-mode-btn-link"
                                        onClick={() => showToast(`Selected: ${mode.title}`)}
                                    >
                                        {mode.cta} <span aria-hidden="true">→</span>
                                    </button>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* Why FoodBox Footer Strip */}
            <section className="home-why-strip">
                <h2 className="home-why-title">Why FoodBox?</h2>
                <div className="home-why-grid">
                    {WHY_FEATURES.map((feat) => (
                        <div key={feat.title} className="home-why-item">
              <span className="home-why-icon" aria-hidden="true">
                {renderWhyIcon(feat.icon)}
              </span>
                            <div>
                                <div className="home-why-item-title">{feat.title}</div>
                                <div className="home-why-item-sub">{feat.subtitle}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Toast Notification */}
            {toastMessage && (
                <div className="home-toast" role="status" aria-live="polite">
          <span className="home-toast-icon" aria-hidden="true">
            ✓
          </span>
                    <span>{toastMessage}</span>
                </div>
            )}
        </div>
    );
}