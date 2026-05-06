export default function Card({ user }) {
    return (
        <div className="bg-gray-800 border border-gray-700 rounded p-4 hover:shadow-lg transform hover:-translate-y-1 transition">
            <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gray-700 flex items-center justify-center overflow-hidden">
                    <img
                        src={user.picture.medium}
                        alt={`${user.name.first} ${user.name.last}`}
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="flex-1">
                    <h3 className="font-medium text-sm">
                        {user.name.first} {user.name.last}
                    </h3>
                    <p className="text-xs text-gray-300 mt-1 truncate">
                        {user.email}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                        {user.location.country}
                    </p>
                </div>
            </div>
        </div>
    );
}
