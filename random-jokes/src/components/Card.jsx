export default function Card({ joke }) {
    return (
        <div className="bg-gray-800 border border-gray-700 rounded p-6 hover:shadow-lg transform hover:-translate-y-1 transition">
            <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3 text-xs text-gray-400 uppercase tracking-wide">
                    <span>Joke #{joke.id}</span>
                    {joke.categories?.length > 0 && (
                        <span>{joke.categories.join(", ")}</span>
                    )}
                </div>

                <p className="text-sm leading-6 text-gray-100">
                    {joke.content}
                </p>
            </div>
        </div>
    );
}
