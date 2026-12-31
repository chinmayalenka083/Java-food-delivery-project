import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";
import { useAuth } from "../context/useAuth";
import AccountMenu from "./AccountMenu";

function Navbar() {
    const { totalItems } = useCart();
    const { isAuthenticated, logout, user } = useAuth();

    const [currentUser, setCurrentUser] = useState(() => {
        if (user) return user;
        try {
            return JSON.parse(localStorage.getItem("user")) || { name: "User", email: "" };
        } catch {
            return { name: "User", email: "" };
        }
    });

    useEffect(() => {
        if (user) {
            setCurrentUser(user);
        }
    }, [user]);

    const handleUpdateName = async (updatedName) => {
        const updatedUser = { ...currentUser, name: updatedName };
        setCurrentUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));
    };

    return (
        <div className="navbar">
            <h2>🍔 FoodApp</h2>

            <div className="row">
                <Link to="/">Home</Link>
                <Link to="/cart">Cart ({totalItems})</Link>
                <Link to="/orders">Orders</Link>

                {isAuthenticated ? (
                    <AccountMenu
                        user={currentUser}
                        onUpdateName={handleUpdateName}
                        onLogout={logout}
                    />
                ) : (
                    <Link to="/login">Login</Link>
                )}
            </div>
        </div>
    );
}

export default Navbar;
