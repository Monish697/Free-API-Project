import { useEffect, useState } from "react";
import axios from "axios";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import UserPanel from "./components/UserPanel";
import LoadingState from "./components/LoadingState";

const authClient = axios.create({
    baseURL: "https://api.freeapi.app/api/v1/users",
});

export default function App() {
    const [view, setView] = useState("login");
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(
        () => localStorage.getItem("auth_token") || "",
    );
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [feedback, setFeedback] = useState("");

    useEffect(() => {
        if (!token) {
            setLoading(false);
            return;
        }

        authClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;

        authClient
            .get("/current-user")
            .then((res) => {
                setUser(res.data.data);
            })
            .catch(() => {
                localStorage.removeItem("auth_token");
                setToken("");
                setUser(null);
            })
            .finally(() => setLoading(false));
    }, [token]);

    const handleLogin = async (values) => {
        setActionLoading(true);
        setFeedback("");
        try {
            const res = await authClient.post("/login", values);
            const accessToken = res.data.data.accessToken;
            localStorage.setItem("auth_token", accessToken);
            authClient.defaults.headers.common["Authorization"] =
                `Bearer ${accessToken}`;
            setToken(accessToken);
            setUser(res.data.data.user);
            setFeedback(res.data.message);
            setView("login");
        } catch (error) {
            setFeedback(error.response?.data?.message || "Login failed");
        } finally {
            setActionLoading(false);
        }
    };

    const handleRegister = async (values) => {
        setActionLoading(true);
        setFeedback("");
        try {
            const res = await authClient.post("/register", values);
            setFeedback(res.data.message);
            setView("login");
        } catch (error) {
            setFeedback(error.response?.data?.message || "Registration failed");
        } finally {
            setActionLoading(false);
        }
    };

    const handleLogout = async () => {
        setActionLoading(true);
        setFeedback("");
        try {
            await authClient.post("/logout", {});
        } finally {
            localStorage.removeItem("auth_token");
            delete authClient.defaults.headers.common["Authorization"];
            setToken("");
            setUser(null);
            setView("login");
            setFeedback("");
            setActionLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-xl">
                {loading ? (
                    <LoadingState label="Checking session..." />
                ) : user ? (
                    <UserPanel
                        user={user}
                        onLogout={handleLogout}
                        loading={actionLoading}
                        message={feedback}
                    />
                ) : view === "login" ? (
                    <LoginForm
                        onSubmit={handleLogin}
                        loading={actionLoading}
                        message={feedback}
                        onGoToRegister={() => setView("register")}
                    />
                ) : (
                    <RegisterForm
                        onSubmit={handleRegister}
                        loading={actionLoading}
                        message={feedback}
                        onGoToLogin={() => setView("login")}
                    />
                )}
            </div>
        </div>
    );
}
