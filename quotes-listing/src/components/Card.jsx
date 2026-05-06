export default function Card({ quote }) {
    return (
        <div className="bg-gray-800 border border-gray-700 rounded p-6 hover:shadow-lg transform hover:-translate-y-1 transition">
            <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3 text-xs text-gray-400 uppercase tracking-wide">
                    <span>{quote.author}</span>
                    <span>#{quote.id}</span>
                </div>

                <p className="text-sm leading-6 text-gray-100">
                    {quote.content}
                </p>

                {quote.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {quote.tags.map((tag) => (
                            <span
                                key={tag}
                                className="rounded-full border border-gray-600 px-2 py-1 text-[11px] text-gray-300"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
