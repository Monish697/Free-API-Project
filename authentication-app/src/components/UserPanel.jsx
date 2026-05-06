export default function UserPanel({ user, onLogout, loading, message }) {
    return (
        <div className="w-full rounded border border-gray-700 bg-gray-800 p-8 shadow-lg">
            <div className="flex flex-col items-center text-center gap-5">
                <div className="w-24 h-24 overflow-hidden rounded-full border border-gray-600 bg-gray-900">
                    <img
                        src={user.avatar?.url}
                        alt={user.username}
                        className="w-full h-full object-cover"
                    />
                </div>

                <div>
                    <h1 className="text-2xl font-semibold">{user.username}</h1>
                    <p className="mt-2 text-sm text-gray-300">{user.email}</p>
                    <p className="mt-1 text-xs uppercase tracking-wide text-gray-400">
                        {user.role}
                    </p>
                    {message && (
                        <p className="mt-3 text-sm text-gray-300">{message}</p>
                    )}
                </div>

                <div className="grid w-full grid-cols-1 gap-3 rounded border border-gray-700 bg-gray-900 p-4 text-sm text-gray-200 sm:grid-cols-2">
                    <div className="rounded border border-gray-700 px-3 py-2">
                        Login Type: {user.loginType}
                    </div>
                    <div className="rounded border border-gray-700 px-3 py-2">
                        Verified: {user.isEmailVerified ? "Yes" : "No"}
                    </div>
                    <div className="rounded border border-gray-700 px-3 py-2">
                        Created: {new Date(user.createdAt).toLocaleDateString()}
                    </div>
                    <div className="rounded border border-gray-700 px-3 py-2">
                        Updated: {new Date(user.updatedAt).toLocaleDateString()}
                    </div>
                </div>

                <button
                    type="button"
                    onClick={onLogout}
                    disabled={loading}
                    className="mt-2 rounded border border-gray-600 bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading ? "Logging out..." : "Logout"}
                </button>
            </div>
        </div>
    );
}
