import { useEffect, useMemo, useRef, useState } from "react";
import { api } from "../services/api";
import { useCart } from "../context/useCart";
import "./Home.css";

const MENU_PREVIEW_COUNT = 4;

const formatPrice = (price) => {
    const num = Number(price);
    if (Number.isNaN(num)) return price;
    return Number.isInteger(num) ? num : num.toFixed(2);
};

const getVegFlag = (item) => {
    if (typeof item.veg === "boolean") return item.veg;
    if (typeof item.isVeg === "boolean") return item.isVeg;
    return null;
};

function Home() {
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [selectedCuisine, setSelectedCuisine] = useState("All");
    const [sortBy, setSortBy] = useState("default");
    const [expandedMenus, setExpandedMenus] = useState({});
    const [addedItems, setAddedItems] = useState({});
    const [failedImages, setFailedImages] = useState({});
    const [toast, setToast] = useState(null);

    const { addToCart } = useCart();
    const itemTimersRef = useRef({});
    const toastTimerRef = useRef(null);

    useEffect(() => {
        let cancelled = false;

        api.restaurant
            .getAll()
            .then((data) => {
                if (!cancelled) {
                    setRestaurants(Array.isArray(data) ? data : []);
                    setError("");
                }
            })
            .catch((err) => {
                if (!cancelled) {
                    setError(err?.message || "Could not load restaurants right now.");
                }
            })
            .finally(() => {
                if (!cancelled) {
                    setLoading(false);
                }
            });

        return () => {
            cancelled = true;
        };
    }, []);

    useEffect(() => {
        const timers = itemTimersRef.current;
        return () => {
            Object.values(timers).forEach(clearTimeout);
            if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
        };
    }, []);

    const handleRetry = () => {
        setLoading(true);
        setError("");
        api.restaurant
            .getAll()
            .then((data) => {
                setRestaurants(Array.isArray(data) ? data : []);
            })
            .catch((err) => {
                setError(err?.message || "Could not load restaurants right now.");
            })
            .finally(() => {
                setLoading(false);
            });
    };

    const handleAdd = (restaurantId, item) => {
        addToCart({ ...item, quantity: 1 });

        const key = `${restaurantId}-${item.id}`;
        setAddedItems((prev) => ({ ...prev, [key]: true }));
        if (itemTimersRef.current[key]) clearTimeout(itemTimersRef.current[key]);
        itemTimersRef.current[key] = setTimeout(() => {
            setAddedItems((prev) => ({ ...prev, [key]: false }));
        }, 1200);

        setToast(`Added "${item.name}" to cart`);
        if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
        toastTimerRef.current = setTimeout(() => setToast(null), 2200);
    };

    const toggleMenu = (restaurantId) => {
        setExpandedMenus((prev) => ({
            ...prev,
            [restaurantId]: !prev[restaurantId],
        }));
    };

    const totalDishes = useMemo(
        () => restaurants.reduce((sum, r) => sum + (r.menu?.length || 0), 0),
        [restaurants]
    );

    const cuisines = useMemo(() => {
        const found = new Set();
        restaurants.forEach((r) => {
            const tag = r.cuisine || r.category;
            if (tag && typeof tag === "string") found.add(tag.trim());
        });
        return found.size > 0 ? ["All", ...Array.from(found)] : [];
    }, [restaurants]);

    const filteredRestaurants = useMemo(() => {
        const query = search.trim().toLowerCase();

        const matched = restaurants
            .filter((r) => {
                if (selectedCuisine === "All") return true;
                const tag = (r.cuisine || r.category || "").trim();
                return tag === selectedCuisine;
            })
            .map((r) => {
                const menu = Array.isArray(r.menu) ? r.menu : [];
                if (!query) return { ...r, displayMenu: menu };

                const restaurantMatches =
                    (r.name || "").toLowerCase().includes(query) ||
                    (r.cuisine || r.category || "").toLowerCase().includes(query);

                const matchingDishes = menu.filter(
                    (item) =>
                        (item.name || "").toLowerCase().includes(query) ||
                        (item.description || "").toLowerCase().includes(query)
                );

                if (restaurantMatches) {
                    return { ...r, displayMenu: menu };
                }
                if (matchingDishes.length > 0) {
                    return { ...r, displayMenu: matchingDishes };
                }
                return null;
            })
            .filter(Boolean);

        if (sortBy === "name-asc") {
            return [...matched].sort((a, b) =>
                (a.name || "").localeCompare(b.name || "")
            );
        }
        if (sortBy === "dishes-desc") {
            return [...matched].sort(
                (a, b) => (b.menu?.length || 0) - (a.menu?.length || 0)
            );
        }
        return matched;
    }, [restaurants, search, selectedCuisine, sortBy]);

    const hasActiveFilters = search.trim() !== "" || selectedCuisine !== "All";

    return (
        <div className="home-page">
            {/* Discovery Hero Header */}
            <section className="home-hero">
                <div className="home-hero-content">
                    <span className="home-eyebrow">Freshly prepared near you</span>
                    <h1 className="home-title">Discover kitchens & daily favorites</h1>
                    <p className="home-subtitle">
                        Browse curated restaurants, explore full menus, and add meals to
                        your cart in one tap.
                    </p>
                </div>

                {!loading && !error && (
                    <div className="home-stats">
                        <div className="home-stat">
                            <span className="home-stat-value">{restaurants.length}</span>
                            <span className="home-stat-label">Kitchens</span>
                        </div>
                        <div className="home-stat">
                            <span className="home-stat-value">{totalDishes}</span>
                            <span className="home-stat-label">Dishes</span>
                        </div>
                    </div>
                )}
            </section>

            {/* Search, Sort & Optional Cuisine Filters */}
            <div className="home-controls">
                <div className="home-search-wrap">
                    <svg
                        className="home-search-icon"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input
                        type="text"
                        className="home-search-input"
                        placeholder="Search restaurants or dishes..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        aria-label="Search restaurants or dishes"
                    />
                    {search && (
                        <button
                            type="button"
                            className="home-search-clear"
                            onClick={() => setSearch("")}
                            aria-label="Clear search"
                        >
                            ×
                        </button>
                    )}
                </div>

                <select
                    className="home-sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort restaurants"
                >
                    <option value="default">Sort: Featured</option>
                    <option value="name-asc">Sort: Name (A–Z)</option>
                    <option value="dishes-desc">Sort: Most Dishes</option>
                </select>
            </div>

            {cuisines.length > 0 && (
                <div className="home-chips" role="tablist" aria-label="Cuisine filter">
                    {cuisines.map((cuisine) => (
                        <button
                            key={cuisine}
                            type="button"
                            role="tab"
                            aria-selected={selectedCuisine === cuisine}
                            className={`home-chip ${
                                selectedCuisine === cuisine ? "home-chip--active" : ""
                            }`}
                            onClick={() => setSelectedCuisine(cuisine)}
                        >
                            {cuisine}
                        </button>
                    ))}
                </div>
            )}

            {/* Section Title */}
            <div className="home-section-head">
                <h2 className="home-section-title">Restaurants</h2>
                {!loading && !error && (
                    <span className="home-result-count">
            {filteredRestaurants.length}{" "}
                        {filteredRestaurants.length === 1 ? "result" : "results"}
          </span>
                )}
            </div>

            {/* Loading Skeletons */}
            {loading && (
                <div className="home-grid">
                    {[1, 2, 3].map((n) => (
                        <div key={n} className="home-card home-card-skeleton">
                            <div className="home-skel-media" />
                            <div className="home-skel-body">
                                <div className="home-skel-line home-skel-line--lg" />
                                <div className="home-skel-line home-skel-line--md" />
                                <div className="home-skel-line home-skel-line--sm" />
                                <div className="home-skel-line home-skel-line--sm" />
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Error State */}
            {!loading && error && (
                <div className="home-state-card">
                    <div className="home-state-icon" aria-hidden="true">
                        !
                    </div>
                    <h3 className="home-state-title">Unable to load restaurants</h3>
                    <p className="home-state-text">
                        {error} Make sure your API gateway and restaurant-menu service are
                        running.
                    </p>
                    <button
                        type="button"
                        className="home-retry-btn"
                        onClick={handleRetry}
                    >
                        Try Again
                    </button>
                </div>
            )}

            {/* Empty State */}
            {!loading && !error && filteredRestaurants.length === 0 && (
                <div className="home-state-card">
                    <div className="home-state-icon" aria-hidden="true">
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                    </div>
                    <h3 className="home-state-title">
                        {hasActiveFilters
                            ? "No matches found"
                            : "No restaurants available yet"}
                    </h3>
                    <p className="home-state-text">
                        {hasActiveFilters
                            ? "Try a different keyword or clear your active filters."
                            : "Restaurants will appear here as soon as they are added to the database."}
                    </p>
                    {hasActiveFilters && (
                        <button
                            type="button"
                            className="home-retry-btn"
                            onClick={() => {
                                setSearch("");
                                setSelectedCuisine("All");
                            }}
                        >
                            Clear Filters
                        </button>
                    )}
                </div>
            )}

            {/* Restaurant Cards */}
            {!loading && !error && filteredRestaurants.length > 0 && (
                <div className="home-grid">
                    {filteredRestaurants.map((r) => {
                        const fullMenu = Array.isArray(r.displayMenu) ? r.displayMenu : [];
                        const isExpanded = Boolean(expandedMenus[r.id]) || search.trim() !== "";
                        const visibleMenu = isExpanded
                            ? fullMenu
                            : fullMenu.slice(0, MENU_PREVIEW_COUNT);
                        const hiddenCount = fullMenu.length - visibleMenu.length;
                        const showFallback = !r.image || failedImages[r.id];
                        const cuisine = r.cuisine || r.category;

                        return (
                            <article className="home-card" key={r.id}>
                                <div className="home-card-media">
                                    {showFallback ? (
                                        <div className="home-img-fallback" aria-hidden="true">
                                            <svg
                                                width="40"
                                                height="40"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.6"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                                                <path d="M7 2v20" />
                                                <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                                            </svg>
                                        </div>
                                    ) : (
                                        <img
                                            className="home-card-img"
                                            src={r.image}
                                            alt={r.name}
                                            loading="lazy"
                                            onError={() =>
                                                setFailedImages((prev) => ({ ...prev, [r.id]: true }))
                                            }
                                        />
                                    )}
                                    <div className="home-card-img-overlay" />

                                    <div className="home-media-badges">
                                        {r.rating != null && (
                                            <span className="home-badge home-badge--rating">
                        ★ {r.rating}
                      </span>
                                        )}
                                        <span className="home-badge home-badge--light">
                      {r.deliveryTime || `${r.menu?.length || 0} dishes`}
                    </span>
                                    </div>
                                </div>

                                <div className="home-card-body">
                                    <div className="home-card-header">
                                        <h3 className="home-card-title">{r.name}</h3>
                                        {cuisine && <span className="home-card-meta">{cuisine}</span>}
                                    </div>
                                    {r.description && (
                                        <p className="home-card-desc">{r.description}</p>
                                    )}

                                    <div className="home-menu-section">
                                        <div className="home-menu-header">
                                            <span className="home-menu-label">Menu</span>
                                            {fullMenu.length > 0 && (
                                                <span className="home-menu-count">
                          {fullMenu.length} items
                        </span>
                                            )}
                                        </div>

                                        {fullMenu.length === 0 ? (
                                            <p className="home-menu-empty">Menu coming soon.</p>
                                        ) : (
                                            <div className="home-menu-list">
                                                {visibleMenu.map((item) => {
                                                    const itemKey = `${r.id}-${item.id}`;
                                                    const isAdded = Boolean(addedItems[itemKey]);
                                                    const vegFlag = getVegFlag(item);

                                                    return (
                                                        <div key={item.id} className="home-dish-row">
                                                            <div className="home-dish-info">
                                                                <div className="home-dish-name-wrap">
                                                                    {vegFlag !== null && (
                                                                        <span
                                                                            className={`home-veg-dot ${
                                                                                vegFlag
                                                                                    ? "home-veg-dot--veg"
                                                                                    : "home-veg-dot--nonveg"
                                                                            }`}
                                                                            title={vegFlag ? "Vegetarian" : "Non-veg"}
                                                                        />
                                                                    )}
                                                                    <span className="home-dish-name">
                                    {item.name}
                                  </span>
                                                                </div>
                                                                {item.description && (
                                                                    <span className="home-dish-desc">
                                    {item.description}
                                  </span>
                                                                )}
                                                            </div>

                                                            <div className="home-dish-actions">
                                <span className="home-dish-price">
                                  ₹{formatPrice(item.price)}
                                </span>
                                                                <button
                                                                    type="button"
                                                                    className={`home-add-btn ${
                                                                        isAdded ? "home-add-btn--added" : ""
                                                                    }`}
                                                                    onClick={() => handleAdd(r.id, item)}
                                                                >
                                                                    {isAdded ? "✓ Added" : "+ Add"}
                                                                </button>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        )}

                                        {search.trim() === "" && fullMenu.length > MENU_PREVIEW_COUNT && (
                                            <button
                                                type="button"
                                                className="home-expand-btn"
                                                onClick={() => toggleMenu(r.id)}
                                            >
                                                {isExpanded
                                                    ? "Show less"
                                                    : `View ${hiddenCount} more ${
                                                        hiddenCount === 1 ? "dish" : "dishes"
                                                    }`}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}

            {/* Subtle Add-to-Cart Toast */}
            {toast && (
                <div className="home-toast" role="status" aria-live="polite">
          <span className="home-toast-icon" aria-hidden="true">
            ✓
          </span>
                    <span>{toast}</span>
                </div>
            )}
        </div>
    );
}

export default Home;