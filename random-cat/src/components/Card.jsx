export default function Card({ cat }) {
    return (
        <div className="bg-gray-800 border border-gray-700 rounded p-6 w-full max-w-2xl">
            <div className="flex flex-col items-center gap-4">
                <div className="w-48 h-48 rounded-lg bg-gray-700 overflow-hidden">
                    <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="text-center">
                    <h2 className="text-lg font-semibold">{cat.name}</h2>
                    <p className="text-sm text-gray-300 mt-1">
                        {cat.temperament}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                        Origin: {cat.origin} - {cat.country_code}
                    </p>
                </div>

                <p className="text-sm text-gray-200 mt-3 text-center">
                    {cat.description}
                </p>

                <div className="w-full grid grid-cols-2 gap-2 mt-4 text-xs text-gray-300">
                    <div className="flex flex-col">
                        <span className="text-gray-400">Life span</span>
                        <span>{cat.life_span}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-gray-400">Weight</span>
                        <span>{cat.weight?.metric ?? cat.weight}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-gray-400">Affection</span>
                        <span>{cat.affection_level}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-gray-400">Energy</span>
                        <span>{cat.energy_level}</span>
                    </div>
                </div>

                <div className="w-full flex items-center justify-center gap-4 mt-4">
                    {cat.wikipedia_url && (
                        <a
                            href={cat.wikipedia_url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs text-gray-300 hover:underline"
                        >
                            Wikipedia
                        </a>
                    )}
                    {cat.cfa_url && (
                        <a
                            href={cat.cfa_url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs text-gray-300 hover:underline"
                        >
                            CFA
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}
