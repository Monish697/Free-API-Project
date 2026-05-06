import { useState } from "react";

export default function LoginForm({
    onSubmit,
    loading,
    onGoToRegister,
    message,
}) {
    const [formData, setFormData] = useState({ username: "", password: "" });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((current) => ({ ...current, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        await onSubmit(formData);
    };

    return (
        <div className="w-full rounded border border-gray-700 bg-gray-800 p-8 shadow-lg">
            <div className="text-center mb-8">
                <h1 className="text-2xl font-semibold">Login</h1>
                <p className="text-sm text-gray-400 mt-2">
                    Sign in to view your account
                </p>
                {message && (
                    <p className="mt-3 text-sm text-gray-300">{message}</p>
                )}
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
                <input
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Username"
                    className="w-full rounded border border-gray-700 bg-gray-900 px-4 py-3 text-sm outline-none transition placeholder:text-gray-500 focus:border-gray-500"
                />
                <input
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    type="password"
                    placeholder="Password"
                    className="w-full rounded border border-gray-700 bg-gray-900 px-4 py-3 text-sm outline-none transition placeholder:text-gray-500 focus:border-gray-500"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded border border-gray-600 bg-white px-4 py-3 text-sm font-medium text-black transition hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>

            <div className="mt-6 flex justify-center">
                <button
                    type="button"
                    onClick={onGoToRegister}
                    className="text-sm text-gray-300 transition hover:text-white hover:underline"
                >
                    Go to register page
                </button>
            </div>
        </div>
    );
}
