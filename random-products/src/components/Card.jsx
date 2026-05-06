export default function Card({ product }) {
    return (
        <div className="bg-gray-800 border border-gray-700 rounded p-6 hover:shadow-lg transform hover:-translate-y-1 transition">
            <div className="flex flex-col gap-4">
                <div className="w-full h-56 rounded-lg bg-gray-700 overflow-hidden">
                    <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h2 className="text-lg font-semibold">
                            {product.title}
                        </h2>
                        <p className="text-xs text-gray-400 mt-1 uppercase tracking-wide">
                            {product.brand} - {product.category}
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-lg font-semibold">
                            ${product.price}
                        </p>
                        <p className="text-xs text-gray-400">
                            {product.discountPercentage}% off
                        </p>
                    </div>
                </div>

                <p className="text-sm text-gray-200 leading-6">
                    {product.description}
                </p>

                <div className="grid grid-cols-3 gap-3 text-xs text-gray-300">
                    <div className="rounded border border-gray-700 px-3 py-2">
                        Rating: {product.rating}
                    </div>
                    <div className="rounded border border-gray-700 px-3 py-2">
                        Stock: {product.stock}
                    </div>
                    <div className="rounded border border-gray-700 px-3 py-2">
                        ID: {product.id}
                    </div>
                </div>
            </div>
        </div>
    );
}
