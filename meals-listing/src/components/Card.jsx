export default function Card({ meal }) {
    return (
        <div className="bg-gray-800 border border-gray-700 rounded p-4 hover:shadow-lg transform hover:-translate-y-1 transition">
            <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gray-700 flex items-center justify-center overflow-hidden">
                    <img
                        src={meal.strMealThumb}
                        alt={meal.strMeal}
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="flex-1">
                    <h3 className="font-medium text-sm">{meal.strMeal}</h3>
                    <p className="text-xs text-gray-300 mt-1 truncate">
                        {meal.strCategory} - {meal.strArea}
                    </p>
                    {meal.strTags && (
                        <p className="text-xs text-gray-400 mt-1 truncate">
                            {meal.strTags}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
