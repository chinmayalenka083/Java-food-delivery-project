export const API_BASE_URL = "http://192.168.1.15:8080";

export async function loginUser(email: string, password: string) {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Invalid email or password");
    }
    return res.json();
}

export async function registerUser(name: string, email: string, password: string) {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
    });

    if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Sign up failed");
    }
    return res.json();
}