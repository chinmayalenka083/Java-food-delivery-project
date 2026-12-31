import { useState, useRef, useEffect } from "react";
import "./AccountMenu.css";

export default function AccountMenu({ user, onUpdateName, onLogout }) {
    const [open, setOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [newName, setNewName] = useState(user?.name || "");
    const menuRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setOpen(false);
                setIsEditing(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Keep input synced if user prop changes
    useEffect(() => {
        setNewName(user?.name || "");
    }, [user?.name]);

    const initial = (user?.name || user?.email || "U").charAt(0).toUpperCase();

    const handleSave = async () => {
        const trimmed = newName.trim();
        if (!trimmed) return;
        await onUpdateName(trimmed);
        setIsEditing(false);
    };

    return (
        <div className="account-menu" ref={menuRef}>
            {/* Circular Avatar Trigger */}
            <button
                className="account-trigger"
                onClick={() => setOpen((prev) => !prev)}
                title={user?.name || "Account"}
            >
                <span className="account-avatar">{initial}</span>
                {/*<span className="account-trigger-name">
          {user?.name?.split(" ")[0] || "Account"}
        </span> */}
            </button>

            {/* Dropdown Panel */}
            {open && (
                <div className="account-dropdown">
                    <div className="account-info">
                        {isEditing ? (
                            <div className="edit-name-box">
                                <input
                                    type="text"
                                    value={newName}
                                    onChange={(e) => setNewName(e.target.value)}
                                    placeholder="Enter your name"
                                    autoFocus
                                />
                                <div className="edit-name-actions">
                                    <button className="btn-save" onClick={handleSave}>
                                        Save
                                    </button>
                                    <button
                                        className="btn-cancel"
                                        onClick={() => {
                                            setNewName(user?.name || "");
                                            setIsEditing(false);
                                        }}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="account-name">{user?.name || "User"}</div>
                                <div className="account-email">{user?.email}</div>
                            </>
                        )}
                    </div>

                    <div className="account-divider" />

                    {!isEditing && (
                        <button
                            className="account-item"
                            onClick={() => setIsEditing(true)}
                        >
                            Edit Name
                        </button>
                    )}

                    <button
                        className="account-item logout-item"
                        onClick={() => {
                            setOpen(false);
                            onLogout();
                        }}
                    >
                        Logout
                    </button>
                </div>
            )}
        </div>
    );
}