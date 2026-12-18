import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import "./Login.css";

function SignUp() {
    const { register, loading, error } = useAuth();
    const navigate = useNavigate();
    const [localError, setLocalError] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLocalError("");

        if (!form.name.trim()) {
            setLocalError("Please enter your name.");
            return;
        }

        if (!form.email.trim() || !form.password) {
            setLocalError("Please enter email and password.");
            return;
        }

        if (form.password.length < 8) {
            setLocalError("Password must be at least 8 characters.");
            return;
        }

        try {
            await register({
                name: form.name.trim(),
                email: form.email.trim(),
                password: form.password,
            });
            navigate("/home", { replace: true });
        } catch (err) {
            setLocalError(err.message || "Sign up failed.");
        }
    };

    return (
        <main className="auth-page">
            <section className="login-card">
                <div className="brand-badge" aria-hidden="true">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="4" y="4" width="16" height="16" rx="3" />
                        <circle cx="9.5" cy="14.5" r="2.5" />
                        <path d="M12 4v16" />
                        <path d="M4 12h8" />
                    </svg>
                </div>

                <div className="brand-block">
                    <h1>Create account</h1>
                    <p></p>
                </div>

                <form className="login-form" onSubmit={handleSubmit}>
                    <label className="field-group">
                        <span>Name</span>
                        <div className="input-wrap">
                            <svg className="input-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                <circle cx="12" cy="7" r="4" />
                            </svg>
                            <input
                                type="text"
                                placeholder="Enter your name"
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                autoComplete="name"
                            />
                        </div>
                    </label>

                    <label className="field-group">
                        <span>Email</span>
                        <div className="input-wrap">
                            <svg className="input-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="5" width="18" height="14" rx="2" />
                                <path d="m3 7 9 6 9-6" />
                            </svg>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                autoComplete="email"
                            />
                        </div>
                    </label>

                    <label className="field-group">
                        <span>Password</span>
                        <div className="input-wrap">
                            <svg className="input-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="5" y="11" width="14" height="10" rx="2" />
                                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                            </svg>
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter password"
                                value={form.password}
                                onChange={(e) => setForm({ ...form, password: e.target.value })}
                                autoComplete="new-password"
                            />
                            <button
                                type="button"
                                className="eye-button"
                                onClick={() => setShowPassword((current) => !current)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? (
                                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.77 21.77 0 0 1 5.06-5.94" />
                                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a21.8 21.8 0 0 1-2.16 3.19" />
                                        <path d="m1 1 22 22" />
                                    </svg>
                                ) : (
                                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z" />
                                        <circle cx="12" cy="12" r="3" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </label>

                    {localError || error ? (
                        <p className="error-text">{localError || error}</p>
                    ) : null}

                    <button className="submit-button" type="submit" disabled={loading}>
                        {loading ? "Please wait..." : "Sign up"}
                    </button>
                </form>

                <p className="auth-switch">
                    Already have an account?{" "}
                    <Link className="link-button" to="/login">
                        Login
                    </Link>
                </p>
            </section>
        </main>
    );
}

export default SignUp;